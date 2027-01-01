import { apiBase } from "../urls";
import React, { useState } from "react";
import axios from "axios";
import "./BuyActionWindow.css";

export default function BuyActionWindow({ stock, mode, onClose, onSuccess }) {
  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState(stock.price);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const action = mode === "BUY" ? "Buy" : "Sell";

  async function submit(event) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError("");
    try {
      await axios.post(apiBase + "/newOrder", {
        name: stock.name, qty: Number(qty), price: Number(price), mode
      }, { withCredentials: true });
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || "Order failed. Please try again.");
      setPending(false);
    }
  }

  return (
    <div className="order-overlay">
      <form className="order-ticket" role="dialog" aria-modal="true" aria-labelledby="order-title" onSubmit={submit}>
        <h3 id="order-title">{action} {stock.name}</h3>
        <p>Simulated order · Full cash value</p>
        <label>Quantity
          <input type="number" min="1" step="1" required value={qty}
            onChange={e => setQty(e.target.value)} />
        </label>
        <label>Price (₹)
          <input type="number" min="0.01" step="0.01" required value={price}
            onChange={e => setPrice(e.target.value)} />
        </label>
        <p aria-live="polite">{mode === "BUY" ? "Margin required" : "Sale proceeds"} ₹{(Number(qty) * Number(price)).toFixed(2)}</p>
        {error && <p role="alert" className="loss">{error}</p>}
        <button type="submit" className={mode.toLowerCase()} disabled={pending}>
          {pending ? "Submitting..." : action}
        </button>
        <button type="button" disabled={pending} onClick={onClose}>Cancel</button>
      </form>
    </div>
  );
}
