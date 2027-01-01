const { test } = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { once } = require("node:events");
const { mkdtemp, rm } = require("node:fs/promises");
const { tmpdir } = require("node:os");
const { join } = require("node:path");
const { createServer } = require("node:net");
const mongoose = require("mongoose");

// Use a new local replica set so transactions work without touching the app database.
async function startDatabase(t) {
    const directory = await mkdtemp(join(tmpdir(), "investease-test-"));
    const probe = createServer().listen(0, "127.0.0.1");
    await once(probe, "listening");
    const { port } = probe.address();
    probe.close();
    await once(probe, "close");
    const mongo = spawn("mongod", [
        "--dbpath", directory, "--bind_ip", "127.0.0.1", "--port", String(port),
        "--replSet", "testRS", "--oplogSize", "50", "--logpath", join(directory, "mongo.log")
    ], { windowsHide: true, stdio: "ignore" });
    t.after(async () => {
        await mongoose.disconnect();
        if (mongo.pid && mongo.exitCode === null && mongo.signalCode === null) {
            const stopped = once(mongo, "exit");
            mongo.kill();
            await stopped;
        }
        await rm(directory, { recursive: true, force: true, maxRetries: 3 });
    });
    await once(mongo, "spawn");
    const host = "127.0.0.1:" + port;
    const url = "mongodb://" + host + "/invest_test";
    const setup = new mongoose.mongo.MongoClient(url + "?directConnection=true", {
        serverSelectionTimeoutMS: 15000
    });
    try {
        await setup.db("admin").command({
            replSetInitiate: { _id: "testRS", members: [{ _id: 0, host }] }
        });
    } finally {
        await setup.close();
    }
    await mongoose.connect(url + "?replicaSet=testRS");
}

test("authentication, trading and account isolation", async (t) => {
    await startDatabase(t);
    process.env.TOKEN_KEY = require("node:crypto").randomBytes(32).toString("hex");
    const app = require("../index");
    const { PositionsModel } = require("../model/PositionsModel");
    const { UserModel } = require("../model/UserModel");
    const server = app.listen(0, "127.0.0.1");
    await once(server, "listening");
    t.after(() => server.close());
    const base = "http://127.0.0.1:" + server.address().port;
    const production = process.env.NODE_ENV === "production";

    await t.test("health and browser routing", async () => {
        const health = await fetch(base + "/healthz");
        assert.equal(health.status, 200);
        assert.deepEqual(await health.json(), { ready: true });
        const verify = await fetch(base + "/verify", { headers: { Origin: "http://localhost:3001" } });
        assert.equal(verify.status, 401);
        assert.equal(verify.headers.get("access-control-allow-origin"), production ? null : "http://localhost:3001");
        assert.match(verify.headers.get("content-type"), /application\/json/);
    });

    if (production) {
        await t.test("serves both builds, deep links, and static assets", async () => {
            const navigate = path => fetch(base + path, { headers: { Accept: "text/html" } });
            for (const [prefix, pages] of [
                ["", ["/", "/login", "/signup", "/support"]],
                ["/dashboard", ["/", "/orders", "/holdings", "/positions", "/funds", "/apps"]]
            ]) {
                const home = await navigate(prefix + "/");
                assert.equal(home.status, 200);
                const html = await home.text();
                for (const page of pages) {
                    const response = await navigate(prefix + page);
                    assert.equal(response.status, 200);
                    assert.equal(await response.text(), html, prefix + page);
                }
                const bundle = html.match(/src="([^"]*\/static\/js\/main\.[^"]+\.js)"/);
                assert.ok(bundle && bundle[1].startsWith(prefix + "/static/js/"));
                const script = await fetch(base + bundle[1]);
                assert.equal(script.status, 200);
                assert.match(script.headers.get("content-type"), /javascript/);
                assert.doesNotMatch(await script.text(), /http:\/\/localhost:300[012]\b/);
                assert.equal((await navigate(prefix + "/static/missing.js")).status, 404);
            }
        });
    }

    function client() {
        let cookie = "";
        return async (path, body, status = 200) => {
            const response = await fetch(base + path, {
                method: body ? "POST" : "GET",
                headers: { "Content-Type": "application/json", cookie },
                body: JSON.stringify(body)
            });
            const setCookie = response.headers.get("set-cookie");
            if (setCookie) {
                assert.match(setCookie, /HttpOnly/);
                assert.match(setCookie, /SameSite=Lax/);
                assert.equal(setCookie.includes("Secure"), production);
                cookie = setCookie.split(";")[0];
            }
            const data = await response.json();
            assert.equal(response.status, status, path + " " + (data.message || ""));
            return data;
        };
    }

    const first = client();
    const second = client();
    const account = { username: "Alex", email: "alex@example.com", password: "demo-password" };
    await first("/allHoldings", undefined, 401);
    await first("/signup", account, 201);
    await second("/signup", account, 409);
    assert.equal((await first("/verify")).username, account.username);
    await first("/logout", {});
    await first("/verify", undefined, 401);
    await first("/login", { ...account, password: "wrong" }, 401);
    await first("/login", account);

    const user = await UserModel.findOne({ email: account.email });
    await PositionsModel.create({ userId: user._id, name: "OWN", price: 100, avg: 90, qty: 1 });
    await PositionsModel.collection.insertOne({ name: "UNASSIGNED" });
    assert.deepEqual((await first("/allPositions")).map(p => p.name), ["OWN"]);
    assert.equal((await fetch(base + "/funds")).status, 404);
    const buy = { name: "TEST", qty: 2, price: 100, mode: "BUY" };
    await first("/newOrder", { ...buy, qty: 0 }, 400);
    await first("/newOrder", { ...buy, price: 0 }, 400);
    await first("/newOrder", buy);
    await first("/newOrder", { ...buy, price: 120 });
    const [holding] = await first("/allHoldings");
    assert.equal(holding.qty, 4);
    assert.equal(holding.avg, 110);
    assert.equal(holding.net, "9.09%");
    assert.equal((await first("/allPositions")).find(p => p.name === "TEST").qty, 4);

    await second("/signup", { ...account, email: "sam@example.com" }, 201);
    for (const path of ["/allOrders", "/allHoldings", "/allPositions"]) {
        assert.deepEqual(await second(path), []);
    }
    const sell = { ...buy, mode: "SELL" };
    await second("/newOrder", sell, 400);
    await first("/newOrder", { ...sell, qty: 5 }, 400);
    await first("/newOrder", sell);
    assert.equal((await first("/allHoldings"))[0].qty, 2);
    await first("/newOrder", sell);
    assert.deepEqual(await first("/allHoldings"), []);
    assert.deepEqual((await first("/allPositions")).map(p => p.name), ["OWN"]);
    assert.deepEqual((await first("/allOrders")).map(order => order.mode),
        ["SELL", "SELL", "BUY", "BUY"]);
});
