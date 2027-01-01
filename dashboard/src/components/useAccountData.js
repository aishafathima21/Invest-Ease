import { useContext, useEffect, useState } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";

export const api = axios.create({
  baseURL: "http://localhost:3002",
  withCredentials: true,
});

export function useAccountData(path) {
  const { refreshCount } = useContext(GeneralContext);
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setError(false);
    api.get(path, { signal: controller.signal })
      .then(response => {
        if (!controller.signal.aborted) setData(response.data);
      })
      .catch(err => {
        if (controller.signal.aborted) return;
        if (err.response?.status === 401) window.location.replace("http://localhost:3000/login");
        else setError(true);
      });
    return () => controller.abort();
  }, [path, refreshCount]);

  return { data, error };
}

export function totals(holdings) {
  const cost = holdings.reduce((total, item) => total + item.qty * item.avg, 0);
  const value = holdings.reduce((total, item) => total + item.qty * item.price, 0);
  const profit = value - cost;
  return { cost, value, profit, percent: cost ? profit * 100 / cost : 0 };
}
