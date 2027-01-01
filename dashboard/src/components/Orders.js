import React from "react";
import { Link } from "react-router-dom";
import { useAccountData } from "./useAccountData";

const Orders = () => {
  const { data: allOrders, error } = useAccountData("/allOrders");
  if (error) return <p role="alert">Unable to load orders.</p>;
  if (!allOrders) return <p>Loading orders...</p>;

  return (
    <div className="orders">

      {allOrders.length === 0 ? (

        <div className="no-orders">
          <p>You haven't placed any orders yet</p>

          <Link to="/" className="btn">
            Get started
          </Link>
        </div>

      ) : (

        <>
          <h3 className="title">
            Orders ({allOrders.length})
          </h3>

          <div className="order-table">
            <table>
              <thead>
                <tr>
                  <th>Instrument</th>
                  <th>Type</th>
                  <th>Qty.</th>
                  <th>Price</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {allOrders.map((stock) => (
                  <tr key={stock._id}>
                    <td>{stock.name}</td>

                    <td style={{
                      color: stock.mode === "BUY"
                        ? "green" : "red"
                    }}>
                      {stock.mode}
                    </td>

                    <td>{stock.qty}</td>
                    <td>{stock.price.toFixed(2)}</td>

                    <td style={{ color: "green" }}>
                      COMPLETE
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>

      )}

    </div>
  );
};

export default Orders;
