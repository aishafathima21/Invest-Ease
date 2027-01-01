import React from "react";
import { VerticalGraph } from "./VerticalGraph";
import { totals, useAccountData } from "./useAccountData";

//  import { holdings } from "../data/data";

const Holdings = () => {
  const { data: allHoldings, error } = useAccountData("/allHoldings"); //ek hi baar run hona
  if (error) return <p role="alert">Unable to load holdings.</p>;
  if (!allHoldings) return <p>Loading holdings...</p>;
  if (!allHoldings.length) return <p>No holdings yet. Choose Buy in the watchlist to get started.</p>;
  // Calculate total investment and current value
  const { cost: totalInvestment, value: currentValue, profit: profitLoss, percent: profitPercentage } = totals(allHoldings);

  // const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];
  const labels = allHoldings.map((subArray) => subArray["name"]);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  // export const data = {
  //   labels,
  //   datasets: [
  // {
  //   label: 'Dataset 1',
  //   data: labels.map(() => faker.datatype.number({ min: 0, max: 1000 })),
  //   backgroundColor: 'rgba(255, 99, 132, 0.5)',
  // },
  //     {
  //       label: 'Dataset 2',
  //       data: labels.map(() => faker.datatype.number({ min: 0, max: 1000 })),
  //       backgroundColor: 'rgba(53, 162, 235, 0.5)',
  //     },
  //   ],
  // };

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <thead>
          <tr>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg. cost</th>
            <th>LTP</th>
            <th>Cur. val</th>
            <th>P&L</th>
            <th>Net chg.</th>
            <th>Day chg.</th>
          </tr>
          </thead>
          <tbody>
          {allHoldings.map((stock) => {
            const curValue = stock.price * stock.qty;
            const isProfit = curValue - stock.avg * stock.qty >= 0.0;
            const profClass = isProfit ? "profit" : "loss";
            const dayClass = parseFloat(stock.day) < 0 ? "loss" : "profit";

            return (
              <tr key={stock._id}>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.avg.toFixed(2)}</td>
                <td>{stock.price.toFixed(2)}</td>
                <td>{curValue.toFixed(2)}</td>
                <td className={profClass}>
                  {(curValue - stock.avg * stock.qty).toFixed(2)}
                </td>
                <td className={profClass}>{stock.net}</td>
                <td className={dayClass}>{stock.day || "—"}</td>
              </tr>
            );
          })}
          </tbody>
        </table>
      </div>

         <div className="row">

        <div className="col">
          <h5>{totalInvestment.toFixed(2)}</h5>
          <p>Total investment</p>
        </div>

        <div className="col">
          <h5>{currentValue.toFixed(2)}</h5>
          <p>Current value</p>
        </div>

        <div className="col">
          <h5 className={profitLoss >= 0 ? "profit" : "loss"}>
            {profitLoss.toFixed(2)} (
            {profitPercentage >= 0 ? "+" : ""}
            {profitPercentage.toFixed(2)}%)
          </h5>
          <p>P&L</p>
        </div>

      </div>

      <VerticalGraph data={data} />
    </>
  );
};

export default Holdings;
