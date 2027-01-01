# InvestEase

InvestEase is a paper trading project built with React, Express and MongoDB. Sign up, search the watchlist and place simulated buy and sell orders. The dashboard shows your order history, holdings, average costs and profit or loss.

Prices come from the sample watchlist and submitted orders. No money moves and no trades go to a broker. The Funds and Apps pages are the original static screens. Orders update holdings and open CNC positions without checking a cash balance.

Drag the divider beside the watchlist to change its width, or drag it vertically on narrow screens. Double-click the divider to reset it. You can also focus it with Tab and use the arrow keys or press Enter to reset. Choose **Larger rows** next to the search box to enlarge stock names, prices and row spacing.

## Run locally

Use Node.js 22 and npm. Order processing uses MongoDB transactions, so use a MongoDB Atlas cluster or a local replica set.

From the repository root in PowerShell, install all three packages.

~~~powershell
foreach ($project in 'backend', 'frontend', 'dashboard') {
    Push-Location $project
    npm ci
    Pop-Location
}
~~~

For a new checkout, copy the environment template if needed and generate a random signing key.

~~~powershell
if (!(Test-Path backend/.env)) { Copy-Item backend/.env.example backend/.env }
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
~~~

In `backend/.env`, set `MONGO_URL` to the database connection string and `TOKEN_KEY` to the generated key. Keep this file private. Leave the port at 3002 so both React apps can reach the API.

Start each service in a separate PowerShell terminal from the repository root.

| Service | Command | Local URL |
| --- | --- | --- |
| API | `Set-Location backend; npm start` | http://localhost:3002 |
| Website | `Set-Location frontend; npm start` | http://localhost:3000 |
| Dashboard | `Set-Location dashboard; $env:PORT = '3001'; npm start` | http://localhost:3001 |

Open [the signup page](http://localhost:3000/signup) or [log in](http://localhost:3000/login). Use localhost consistently so the browser sends the session cookie to the API.

## Checks

Run these commands in the corresponding project directories.

- **backend** — `npm test` starts an isolated replica set using the local `mongod` executable on PATH. It verifies authentication, position ownership, net change, repeated sales and rejected trades. The test uses a temporary directory and does not connect to the configured database.
- **frontend** and **dashboard** — `npm test -- --watchAll=false --runInBand` runs the React tests. Use `npm run build` for a production build.
