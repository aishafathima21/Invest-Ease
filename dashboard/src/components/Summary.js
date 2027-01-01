import React from "react";
import { useAccountData, totals } from "./useAccountData";

// Fetch username
const Summary = ({ username }) => {
  // Fetch holdings
  const holdings = useAccountData("/allHoldings");
  if (holdings.error) return <p role="alert">Unable to load account summary.</p>;
  if (!holdings.data) return <p>Loading account...</p>;

  const allHoldings = holdings.data;
  // Calculate investment and current value
  const { cost: totalInvestment, value: currentValue, profit: profitLoss, percent: profitPercentage } = totals(allHoldings);

  return (
    <>
      <div className="username">
        <h6>Hi, {username || "User"}!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>--</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>--</span>
            </p>
            <p>
              Opening balance <span>--</span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings ({allHoldings.length})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={profitLoss >= 0 ? "profit" : "loss"}>
              {profitLoss.toFixed(2)}{" "}
              <small>
                {profitPercentage >= 0 ? "+" : ""}
                {profitPercentage.toFixed(2)}%
              </small>
            </h3>
            <p>P&L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value{" "}
              <span>{currentValue.toFixed(2)}</span>
            </p>
            <p>
              Investment{" "}
              <span>{totalInvestment.toFixed(2)}</span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;
