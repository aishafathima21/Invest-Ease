import React, { useState } from "react";
import BuyActionWindow from "./BuyActionWindow";

const GeneralContext = React.createContext(null);

export const GeneralContextProvider = ({ children }) => {
  const [order, setOrder] = useState(null);
  // New state
  const [refreshCount, setRefreshCount] = useState(0);

  const openOrder = (stock, mode) => setOrder({ stock, mode });
  const closeOrder = () => setOrder(null);
  // New function
  const onSuccess = () => {
    setRefreshCount(count => count + 1);
    closeOrder();
  };

  return (
    <GeneralContext.Provider value={{ openOrder, refreshCount }}>
      {children}
      {order && <BuyActionWindow {...order} onClose={closeOrder} onSuccess={onSuccess} />}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
