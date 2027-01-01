import React from "react";
import { useAccountData } from "./useAccountData";

// import { positions } from "../data/data";

const Positions = () => {
  const { data: positions, error } = useAccountData("/allPositions");
  if (error) return <p role="alert">Unable to load positions.</p>;
  if (!positions) return <p>Loading positions...</p>;
  if (!positions.length) return <p>No open positions.</p>;

  return (
    <>
      <h3 className="title">Positions ({positions.length})</h3>

      <div className="order-table">
        <table>
          <thead>
          <tr>
            <th>Product</th>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg.</th>
            <th>LTP</th>
            <th>P&L</th>
            <th>Net chg.</th>
          </tr>
          </thead>
          <tbody>
          {positions.map((stock) => {
            const curValue = stock.price * stock.qty;
            const isProfit = curValue - stock.avg * stock.qty >= 0.0;
            const profClass = isProfit ? "profit" : "loss";
            const change = stock.avg ? (stock.price - stock.avg) * 100 / stock.avg : null;

            return (
              <tr key={stock._id}>
                <td>{stock.product}</td>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.avg.toFixed(2)}</td>
                <td>{stock.price.toFixed(2)}</td>
                <td className={profClass}>
                  {(curValue - stock.avg * stock.qty).toFixed(2)}
                </td>
                <td className={profClass}>{change === null ? "—" : change.toFixed(2) + "%"}</td>
              </tr>
            );
          })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Positions;
