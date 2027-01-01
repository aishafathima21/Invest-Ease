import React, { useState, useContext } from "react";
import GeneralContext from "./GeneralContext";

import Tooltip from "@mui/material/Tooltip";
import Grow from "@mui/material/Grow";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUp from "@mui/icons-material/KeyboardArrowUp";

import { watchlist } from "../data/data";
import { DoughnutChart } from "./DoughnoutChart";

const WatchList = () => {
  const [largeRows, setLargeRows] = useState(false);
  const [search, setSearch] = useState("");
  const filtered = watchlist.filter(stock =>
    stock.name.toLowerCase().includes(search.trim().toLowerCase())
  );
  const data = {
    labels: filtered.map(stock => stock.name),
    datasets: [
      {
        label: "Price",
        data: filtered.map((stock) => stock.price),
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)",
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(75, 192, 192, 0.5)",
          "rgba(153, 102, 255, 0.5)",
          "rgba(255, 159, 64, 0.5)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  // export const data = {
  //   labels: ["Red", "Blue", "Yellow", "Green", "Purple", "Orange"],
  // datasets: [
  //   {
  //     label: "# of Votes",
  //     data: [12, 19, 3, 5, 2, 3],
  //     backgroundColor: [
  //       "rgba(255, 99, 132, 0.2)",
  //       "rgba(54, 162, 235, 0.2)",
  //       "rgba(255, 206, 86, 0.2)",
  //       "rgba(75, 192, 192, 0.2)",
  //       "rgba(153, 102, 255, 0.2)",
  //       "rgba(255, 159, 64, 0.2)",
  //     ],
  //     borderColor: [
  //       "rgba(255, 99, 132, 1)",
  //       "rgba(54, 162, 235, 1)",
  //       "rgba(255, 206, 86, 1)",
  //       "rgba(75, 192, 192, 1)",
  //       "rgba(153, 102, 255, 1)",
  //       "rgba(255, 159, 64, 1)",
  //     ],
  //     borderWidth: 1,
  //   },
  // ],
  // };

  return (
    <div id="watchlist" className={largeRows ? "watchlist-container large-rows" : "watchlist-container"}>
      <div className="search-container">
        <input
          type="search"
          name="search"
          id="search"
          placeholder="Search watchlist"
          aria-label="Search watchlist"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="search"
        />
        <span className="counts">{filtered.length} / {watchlist.length}</span>
        <button type="button" className="row-size" aria-pressed={largeRows}
          onClick={() => setLargeRows(value => !value)}>
          Larger rows
        </button>
      </div>

      <ul className="list">
        {filtered.map((stock) => {
          return <WatchListItem stock={stock} key={stock.name} />;
        })}
      </ul>

      {filtered.length ? <DoughnutChart data={data} /> : <p role="status">No matching stocks.</p>}
    </div>
  );
};

export default WatchList;

const WatchListItem = ({ stock }) => {
  const { openOrder } = useContext(GeneralContext);
  return (
    <li>
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className="percent">{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="up" />
          )}
          <span className="price">{stock.price}</span>
        </div>
      </div>
      <span className="actions">
        <span>
          {["BUY", "SELL"].map(mode => (
            <Tooltip key={mode} title={mode + " " + stock.name} placement="top" arrow TransitionComponent={Grow}>
              <button className={mode.toLowerCase()} onClick={() => openOrder(stock, mode)}>
                {mode === "BUY" ? "Buy" : "Sell"}
              </button>
            </Tooltip>
          ))}
        </span>
      </span>
    </li>
  );
};
