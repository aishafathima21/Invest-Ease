const production = process.env.NODE_ENV === "production";

export const apiBase = production ? "" : "http://localhost:3002";
export const dashboardBase = production ? "/dashboard" : "http://localhost:3001";
