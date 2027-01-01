# InvestEase

### Full-Stack Stock Trading Platform

![MongoDB](https://img.shields.io/badge/MongoDB-116149?style=flat-square&logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-24292F?style=flat-square&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-123449?style=flat-square&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-356B35?style=flat-square&logo=nodedotjs&logoColor=white)

[Overview](#project-overview) · [Features](#key-features) · [Tech stack](#technology-stack) · [Setup](#installation-and-setup) · [Application URLs](#application-urls) · [Roadmap](#future-enhancements)

## Project Overview

InvestEase is a full-stack stock trading platform built using the MERN stack (MongoDB, Express.js, React.js, and Node.js). It provides an intuitive and responsive trading experience, enabling users to explore stocks, place buy and sell orders, monitor holdings and positions, and track trading activity through an interactive dashboard.

The application features secure user authentication, RESTful APIs, dynamic data visualization, and a user-friendly trading interface inspired by Zerodha.

> [!NOTE]
> InvestEase is an independent educational project. It uses [sample stock data](dashboard/src/data/data.js) and simulates order execution at the price entered by the user. No orders reach a broker and no money changes hands. **Funds** and **Apps** are static screens.

## Key Features

- 🔑 **Account access**  
  Register, sign in, and view your own trading activity through protected routes.

- 📋 **Interactive watchlist**  
  Search by stock symbol, filter the chart, resize the watchlist, and switch to larger rows.

- 🛒 **Order entry**  
  Enter a quantity and price, review the order value, and place a buy or sell order.

- 💼 **Holdings and positions**  
  Track share quantities, average purchase cost, current value, and unrealized profit or loss.

- 🕒 **Order history**  
  Review completed trades with the most recent order first.

- 📈 **Charts and help**  
  Explore stock prices through interactive charts and search support topics.

**Watchlist controls** — Drag the divider sideways on desktop or vertically on narrow screens. Double-click to reset it. For keyboard control, focus the divider with <kbd>Tab</kbd>, resize with the arrow keys, and press <kbd>Enter</kbd> to reset. Select **Larger rows** to increase text size and spacing.

## Technology Stack

- 💻 **Frontend**  
  React.js, JavaScript, HTML5, CSS3, Bootstrap, Material UI

- 🔗 **Routing and API requests**  
  React Router, Axios

- ⚙️ **Backend**  
  Node.js, Express.js, REST APIs

- 🗄️ **Database**  
  MongoDB, Mongoose

- 🔐 **Authentication**  
  JSON Web Tokens, bcryptjs, HTTP-only cookies

- 📊 **Data visualization**  
  Chart.js, react-chartjs-2

- 🧪 **Testing**  
  Node.js test runner, Jest, React Testing Library

- 🌿 **Version control**  
  Git, GitHub

The API uses bcrypt to hash passwords and verifies the signed session token on protected requests. Each accepted order updates the order history, holding, and open delivery position in one MongoDB transaction. If a write fails, the entire transaction rolls back.

## Project Structure

```text
Invest-Ease/
├── backend/                  # Express API and database access
│   ├── controllers/
│   ├── middlewares/
│   ├── model/
│   ├── routes/
│   ├── schemas/
│   ├── test/
│   ├── util/
│   ├── .env.example
│   └── index.js
├── dashboard/                # Authenticated trading interface
│   ├── public/
│   └── src/
│       ├── components/
│       ├── data/
│       └── index.js
├── frontend/                 # Public website, signup, and login
│   ├── public/
│   └── src/
│       ├── landing_page/
│       └── index.js
├── .gitignore
└── README.md
```

## Installation and Setup

Use **Node.js 22**, **npm**, **Git**, and either a **MongoDB Atlas cluster** or a **local MongoDB replica set**. Order processing relies on transactions, which require a replica set or a sharded cluster.

The following commands use PowerShell.

### 1. Clone the repository

```powershell
git clone https://github.com/aishafathima21/Invest-Ease.git
Set-Location Invest-Ease
```

### 2. Install dependencies

Run these commands from the repository root to install the versions recorded in each lockfile.

```powershell
npm.cmd --prefix backend ci
npm.cmd --prefix frontend ci
npm.cmd --prefix dashboard ci
```

### 3. Environment Variables

Create `backend/.env` from [the environment template](backend/.env.example) and generate a random signing key.

```powershell
if (!(Test-Path backend/.env)) {
    Copy-Item backend/.env.example backend/.env
}
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Set the following values in `backend/.env`. Keep this file private. Git ignores it by default.

| Variable | Value |
| --- | --- |
| `MONGO_URL` | MongoDB connection string including the database name |
| `TOKEN_KEY` | The signing key generated above |
| `PORT` | `3002`, the API port used by both React applications |

### 4. Run the application

Open three PowerShell terminals in the repository root. Keep each service running in its own terminal.

**Terminal 1 · Backend**

```powershell
npm.cmd --prefix backend start
```

**Terminal 2 · Frontend**

```powershell
npm.cmd --prefix frontend start
```

**Terminal 3 · Dashboard**

```powershell
$env:PORT = '3001'
npm.cmd --prefix dashboard start
```

## Application URLs

| Service | Local address |
| --- | --- |
| Frontend | [http://localhost:3000](http://localhost:3000) |
| Dashboard | [http://localhost:3001](http://localhost:3001) |
| Backend API | [http://localhost:3002/verify](http://localhost:3002/verify) |

Wait for `DB connected` in the backend terminal, then [create an account](http://localhost:3000/signup) or [log in](http://localhost:3000/login). Successful authentication opens the dashboard. The session check at `/verify` returns `401` before login. Use `localhost` consistently so the browser sends the session cookie.

<details>
<summary><strong>Run tests and production builds</strong></summary>

Run these commands from the repository root. The [backend integration test](backend/test/trading.test.js) starts a temporary replica set and requires the local `mongod` executable on your `PATH`, even if the application uses Atlas.

```powershell
npm.cmd --prefix backend test
npm.cmd --prefix dashboard test -- --runInBand --watchAll=false
npm.cmd --prefix frontend test -- --runInBand --watchAll=false

npm.cmd --prefix frontend run build
$env:PUBLIC_URL = '/dashboard'
npm.cmd --prefix dashboard run build
Remove-Item Env:PUBLIC_URL

$env:NODE_ENV = 'production'
npm.cmd --prefix backend test
Remove-Item Env:NODE_ENV
```

The builds write to `frontend/build/` and `dashboard/build/`. The production test also checks page refreshes, asset paths, and session cookie settings. Set `PUBLIC_URL` only for the dashboard build.

</details>

## Deploy on Render

The [Render Blueprint](render.yaml) runs one free Node web service. Express serves the website at `/`, the trading dashboard at `/dashboard/`, and the API on the same HTTPS origin. Local development still uses three ports.

1. In [MongoDB Atlas](https://cloud.mongodb.com/), create a dedicated database user with read and write access to a separate demo database. Copy the driver connection string with that database name.
2. Once the deployment files are on GitHub, open [Render](https://dashboard.render.com/), choose **New → Blueprint**, and connect the repository's `main` branch.
3. Review the free service and provide the private connection string as `MONGO_URL`. Render generates `TOKEN_KEY` and supplies the listening port. Keep credentials out of Git.
4. Copy all ranges under **Connect → Outbound** on the service and add them to the [Atlas IP access list](https://www.mongodb.com/docs/atlas/security/ip-access-list/). If the first deploy timed out, redeploy after access becomes active.
5. Check that `/healthz` returns `{"ready":true}`. Register a demo user, open a simulated order, refresh `/dashboard/holdings`, and verify logout.

The [free service](https://render.com/docs/free) can take time to wake after inactivity. Keep the public demo separate from personal data.

## Future Enhancements

- Integrate live stock market data.
- Add technical indicators and historical price charts.
- Implement funds management and transaction history.
- Support price alerts and notifications.
- Let users save personalized watchlists.

## Author

**Aisha Fathima** · [@aishafathima21](https://github.com/aishafathima21)
