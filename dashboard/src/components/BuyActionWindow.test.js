import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import axios from "axios";
import BuyActionWindow from "./BuyActionWindow";

jest.mock("axios", () => ({ post: jest.fn() }));

const stock = { name: "TCS", price: 120.25 };

test("submits the selected quantity at the displayed price", async () => {
  axios.post.mockResolvedValueOnce({ data: { success: true } });
  const onSuccess = jest.fn();
  render(<BuyActionWindow stock={stock} mode="BUY" onSuccess={onSuccess} />);
  fireEvent.change(screen.getByLabelText("Quantity"), { target: { value: "3" } });
  screen.getByText(/Margin required ₹360\.75/);
  fireEvent.click(screen.getByRole("button", { name: "Buy" }));
  await waitFor(() => expect(onSuccess).toHaveBeenCalledTimes(1));
  expect(axios.post).toHaveBeenCalledWith(
    "http://localhost:3002/newOrder",
    { name: "TCS", mode: "BUY", price: 120.25, qty: 3 },
    { withCredentials: true }
  );
});

test("keeps the ticket open if the server rejects a sale", async () => {
  axios.post.mockRejectedValueOnce({ response: { data: { message: "Insufficient holdings" } } });
  const onSuccess = jest.fn();
  render(<BuyActionWindow stock={stock} mode="SELL" onSuccess={onSuccess} />);
  screen.getByText(/Sale proceeds ₹120\.25/);
  fireEvent.click(screen.getByRole("button", { name: "Sell" }));
  await screen.findByText("Insufficient holdings");
  expect(onSuccess).not.toHaveBeenCalled();
});
