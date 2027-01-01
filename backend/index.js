require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;
const { verifyUser } = require("./middlewares/AuthMiddleware");
const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const authRoute = require("./routes/AuthRoute");


const app = express(); //aplication create

const production = process.env.NODE_ENV === "production";
if (!production) {
    app.use(cors({
        origin: [
            "http://localhost:3000",
            "http://localhost:3001"
        ],
        credentials: true
    }));
}

app.get("/healthz", (req, res) => {
    const ready = mongoose.connection.readyState === 1;
    res.status(ready ? 200 : 503).json({ ready });
});

app.use(bodyParser.json());
app.use(cookieParser());
app.use("/", authRoute);
// app.get("/addHoldings", async (req, res) => {
//     let tempHoldings = [
//         {
//             name: "BHARTIARTL",
//             qty: 2,
//             avg: 538.05,
//             price: 541.15,
//             net: "+0.58%",
//             day: "+2.99%",
//         },
//         {
//             name: "HDFCBANK",
//             qty: 2,
//             avg: 1383.4,
//             price: 1522.35,
//             net: "+10.04%",
//             day: "+0.11%",
//         },
//         {
//             name: "HINDUNILVR",
//             qty: 1,
//             avg: 2335.85,
//             price: 2417.4,
//             net: "+3.49%",
//             day: "+0.21%",
//         },
//         {
//             name: "INFY",
//             qty: 1,
//             avg: 1350.5,
//             price: 1555.45,
//             net: "+15.18%",
//             day: "-1.60%",
//             isLoss: true,
//         },
//         {
//             name: "ITC",
//             qty: 5,
//             avg: 202.0,
//             price: 207.9,
//             net: "+2.92%",
//             day: "+0.80%",
//         },
//         {
//             name: "KPITTECH",
//             qty: 5,
//             avg: 250.3,
//             price: 266.45,
//             net: "+6.45%",
//             day: "+3.54%",
//         },
//         {
//             name: "M&M",
//             qty: 2,
//             avg: 809.9,
//             price: 779.8,
//             net: "-3.72%",
//             day: "-0.01%",
//             isLoss: true,
//         },
//         {
//             name: "RELIANCE",
//             qty: 1,
//             avg: 2193.7,
//             price: 2112.4,
//             net: "-3.71%",
//             day: "+1.44%",
//         },
//         {
//             name: "SBIN",
//             qty: 4,
//             avg: 324.35,
//             price: 430.2,
//             net: "+32.63%",
//             day: "-0.34%",
//             isLoss: true,
//         },
//         {
//             name: "SGBMAY29",
//             qty: 2,
//             avg: 4727.0,
//             price: 4719.0,
//             net: "-0.17%",
//             day: "+0.15%",
//         },
//         {
//             name: "TATAPOWER",
//             qty: 5,
//             avg: 104.2,
//             price: 124.15,
//             net: "+19.15%",
//             day: "-0.24%",
//             isLoss: true,
//         },
//         {
//             name: "TCS",
//             qty: 1,
//             avg: 3041.7,
//             price: 3194.8,
//             net: "+5.03%",
//             day: "-0.25%",
//             isLoss: true,
//         },
//         {
//             name: "WIPRO",
//             qty: 4,
//             avg: 489.3,
//             price: 577.75,
//             net: "+18.08%",
//             day: "+0.32%",
//         },
//     ];

//     tempHoldings.forEach((item) => {
//         let newHolding = new HoldingsModel({
//             name: item.name,
//             qty: item.qty,
//             avg: item.avg,
//             price: item.price,
//             net: item.net,
//             day: item.day
//         });
//         newHolding.save();
//     });
//     res.send("Done");
// })

// app.get("/addPositions", async (req, res) => {
//     let tempPositions = [
//         {
//             product: "CNC",
//             name: "EVEREADY",
//             qty: 2,
//             avg: 316.27,
//             price: 312.35,
//             net: "+0.58%",
//             day: "-1.24%",
//             isLoss: true,
//         },
//         {
//             product: "CNC",
//             name: "JUBLFOOD",
//             qty: 1,
//             avg: 3124.75,
//             price: 3082.65,
//             net: "+10.04%",
//             day: "-1.35%",
//             isLoss: true,
//         },
//     ];
//     tempPositions.forEach((item) => {
//         let newPosistion = new PositionsModel({
//             product: item.product,
//             name: item.name,
//             qty: item.qty,
//             avg: item.avg,
//             price: item.price,
//             net: item.net,
//             day: item.day,
//             isLoss: item.isLoss,
//         });
//         newPosistion.save();
//     });
//     res.send("saved");
// })

function rejectTrade(message) {
    const error = new Error(message);
    error.status = 400;
    throw error;
}

function toPaise(value) {
    const number = typeof value === "string" ? Number(value) : value;
    const paise = Math.round(number * 100);
    if (!Number.isFinite(number) || !Number.isSafeInteger(paise) ||
        paise <= 0 || paise / 100 !== number) {
        rejectTrade("Enter a positive amount with up to two decimal places");
    }
    return paise;
}

function netChange({ price, avg }) {
    return avg > 0 ? ((price - avg) * 100 / avg).toFixed(2) + "%" : "—";
}

//api endpoints  
app.get("/allHoldings", verifyUser, async (req, res) => {
    const holdings = await HoldingsModel.find({ userId: req.user._id }).lean();
    // Older holdings can have stale percentages saved by the original order handler.
    res.json(holdings.map(item => ({ ...item, net: netChange(item) })));
});

app.get("/allPositions", verifyUser, async (req, res) => {
    res.json(await PositionsModel.find({ userId: req.user._id }));
});

app.get("/allOrders", verifyUser, async (req, res) => {
    res.json(await OrdersModel.find({ userId: req.user._id }).sort({ _id: -1 }));
});

app.post("/newOrder", verifyUser, async (req, res) => {
    const { name, mode, qty: quantity, price } = req.body || {};
    const qty = typeof quantity === "string" ? Number(quantity) : quantity;
    // Validate order details
    if (typeof name !== "string" || !name.trim() || !Number.isSafeInteger(qty) ||
        qty <= 0 || !["BUY", "SELL"].includes(mode)) {
        rejectTrade("Invalid order details");
    }
    const amount = qty * toPaise(price);
    if (!Number.isSafeInteger(amount)) rejectTrade("Order value is too large");
    const filter = { userId: req.user._id, name: name.trim().toUpperCase() };
    const executionPrice = Number(price);
    const buy = mode === "BUY";

    await mongoose.connection.transaction(async session => {
        const holding = await HoldingsModel.findOne(filter).session(session);
        // SELL LOGIC
        if (!buy && (!holding || holding.qty < qty)) rejectTrade("Insufficient holdings");

        const position = { ...filter, product: "CNC" };
        if (!buy && holding.qty === qty) {
            await holding.deleteOne({ session });
            await PositionsModel.deleteOne(position, { session });
        } else {
            const item = holding || new HoldingsModel({ ...filter, avg: 0, qty: 0 });
            // BUY LOGIC
            // Recalculate average cost only on purchases.
            if (buy) {
                item.avg = (item.qty * item.avg + qty * executionPrice) / (item.qty + qty);
            }
            item.qty += buy ? qty : -qty;
            item.price = executionPrice;
            item.net = netChange(item);
            await item.save({ session });

            // Keep the open delivery position in sync without altering other products.
            await PositionsModel.updateOne(position, { $set: {
                qty: item.qty, avg: item.avg, price: item.price,
                net: item.net, isLoss: item.price < item.avg
            } }, { upsert: true, session });
        }

        // SAVE ORDER
        await new OrdersModel({ ...filter, qty, price: executionPrice, mode }).save({ session });
    });
    res.json({ success: true, message: mode + " order successful" });
});

// Serve both React apps on the same origin as the API in production.
if (production) {
    const path = require("node:path");
    const fs = require("node:fs");
    const dashboard = path.resolve(__dirname, "../dashboard/build");
    const website = path.resolve(__dirname, "../frontend/build");

    function serveReactApp(prefix, root) {
        if (!fs.existsSync(path.join(root, "index.html"))) {
            throw new Error("Missing React build at " + root + ". Build both apps before starting the server.");
        }
        app.use(prefix, express.static(root), (req, res) => {
            // Only browser navigation should fall back to the React router.
            if (req.method !== "GET" || path.extname(req.path) || !req.get("Accept")?.includes("text/html")) {
                return res.sendStatus(404);
            }
            res.sendFile("index.html", { root });
        });
    }

    serveReactApp("/dashboard", dashboard);
    serveReactApp("/", website);
}

app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    const status = error.status === 400 ? 400 : 500;
    res.status(status).json({
        success: false,
        message: status === 400 ? error.message : "Unable to process request"
    });
});

//application trigger
if (require.main === module) {
    if (!uri || !process.env.TOKEN_KEY) throw new Error("Set MONGO_URL and TOKEN_KEY in the environment or backend/.env");
    mongoose.connect(uri)
        .then(() => {
            console.log("DB connected");
            app.listen(PORT, () => console.log("App started on port " + PORT));
        })
        .catch(error => {
            console.error("Database connection failed", error.name);
            process.exitCode = 1;
        });
}

module.exports = app;
