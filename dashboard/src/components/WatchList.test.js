import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import GeneralContext from "./GeneralContext";
import WatchList from "./WatchList";
import WatchlistLayout from "./WatchlistLayout";

jest.mock("./DoughnoutChart", () => ({ DoughnutChart: () => null }));
jest.mock("axios", () => ({ post: jest.fn() }));

test("search filters symbols and allows repeated sell tickets for the same stock", () => {
  const openOrder = jest.fn();
  render(<GeneralContext.Provider value={{ openOrder }}><WatchList /></GeneralContext.Provider>);
  const search = screen.getByLabelText("Search watchlist");
  fireEvent.change(search, { target: { value: " tcs " } });
  screen.getByText("TCS");
  expect(screen.queryByText("INFY")).toBeNull();
  fireEvent.click(screen.getByText("Sell"));
  fireEvent.click(screen.getByText("Sell"));
  expect(openOrder).toHaveBeenCalledTimes(2);
  expect(openOrder).toHaveBeenLastCalledWith(expect.objectContaining({ name: "TCS" }), "SELL");
  fireEvent.change(search, { target: { value: "UNKNOWN" } });
  screen.getByText("No matching stocks.");
});

test("larger rows toggles while preserving the active search", () => {
  render(<GeneralContext.Provider value={{}}><WatchList /></GeneralContext.Provider>);
  fireEvent.change(screen.getByLabelText("Search watchlist"), { target: { value: "infy" } });
  const button = screen.getByRole("button", { name: "Larger rows" });
  expect(button.getAttribute("aria-pressed")).toBe("false");
  fireEvent.click(button);
  expect(button.getAttribute("aria-pressed")).toBe("true");
  screen.getByText("INFY");
  expect(screen.queryByText("TCS")).toBeNull();
  fireEvent.click(button);
  expect(button.getAttribute("aria-pressed")).toBe("false");
});

test("watchlist divider supports keyboard resizing, limits and reset", () => {
  render(
    <GeneralContext.Provider value={{}}>
      <WatchlistLayout><div>Dashboard</div></WatchlistLayout>
    </GeneralContext.Provider>
  );
  const splitter = screen.getByRole("separator", { name: "Resize watchlist" });
  const size = () => splitter.getAttribute("aria-valuenow");
  expect(size()).toBe("32");
  fireEvent.keyDown(splitter, { key: "ArrowRight" });
  expect(size()).toBe("34");
  fireEvent.keyDown(splitter, { key: "End" });
  fireEvent.keyDown(splitter, { key: "ArrowRight" });
  expect(size()).toBe("55");
  fireEvent.doubleClick(splitter);
  expect(size()).toBe("32");
});
