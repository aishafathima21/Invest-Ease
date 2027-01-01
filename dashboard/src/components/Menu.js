import { loginUrl } from "../urls";
import React from "react";
import { NavLink } from "react-router-dom";
import { api } from "./useAccountData";

const pages = ["Dashboard", "Orders", "Holdings", "Positions", "Funds", "Apps"];

export default function Menu({ username }) {
  async function logout() {
    try {
      await api.post("/logout");
      window.location.replace(loginUrl);
    } catch {
      alert("Unable to log out. Please try again.");
    }
  }

  return (
    <div className="menu-container">
      <img src={process.env.PUBLIC_URL + "/logo.png"} width="40" alt="InvestEase" />
      <nav className="menus" aria-label="Trading">
        <ul>
          {pages.map(page => (
            <li key={page}>
              <NavLink to={page === "Dashboard" ? "/" : "/" + page.toLowerCase()}
                className={({ isActive }) => isActive ? "menu selected" : "menu"}>
                {page}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="profile">
          <div className="avatar">{username.charAt(0).toUpperCase()}</div>
          <span className="username">{username}</span>
          <button onClick={logout}>Logout</button>
        </div>
      </nav>
    </div>
  );
}
