import React, { useEffect, useRef, useState } from "react";
import WatchList from "./WatchList";

export default function WatchlistLayout({ children }) {
  const container = useRef(null);
  const [viewport, setViewport] = useState(() => window.innerWidth);
  const [width, setWidth] = useState(32);
  const [height, setHeight] = useState(30);
  const stacked = viewport <= 760;
  // Reserve enough room for the search field and the row control.
  const min = stacked ? 20 : Math.max(20, Math.ceil((270 / viewport) * 100));
  const max = stacked ? 70 : 55;
  const clamp = value => Math.max(min, Math.min(max, Math.round(value)));
  const size = clamp(stacked ? height : width);
  const setSize = stacked ? setHeight : setWidth;

  useEffect(() => {
    const resize = () => setViewport(window.innerWidth);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  function drag(event) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const bounds = container.current.getBoundingClientRect();
    const fraction = stacked
      ? (event.clientY - bounds.top) / window.innerHeight
      : (event.clientX - bounds.left) / bounds.width;
    setSize(clamp(fraction * 100));
  }

  function reset() {
    setSize(stacked ? 30 : 32);
  }

  function handleKey(event) {
    const decrease = stacked ? "ArrowUp" : "ArrowLeft";
    const increase = stacked ? "ArrowDown" : "ArrowRight";
    if (event.key === decrease) setSize(clamp(size - 2));
    else if (event.key === increase) setSize(clamp(size + 2));
    else if (event.key === "Home") setSize(min);
    else if (event.key === "End") setSize(max);
    else if (event.key === "Enter") reset();
    else return;
    event.preventDefault();
  }

  return (
    <div className="dashboard-container" ref={container}
      style={{ "--watchlist-size": size + (stacked ? "vh" : "%") }}>
      <WatchList />
      <div
        className="watchlist-divider"
        role="separator"
        aria-label="Resize watchlist"
        aria-controls="watchlist"
        aria-orientation={stacked ? "horizontal" : "vertical"}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={size}
        aria-valuetext={size + (stacked ? "% of screen height" : "% of dashboard width")}
        title="Drag to resize the watchlist. Double-click to reset."
        tabIndex={0}
        onPointerDown={event => {
          if (event.button === 0 && event.isPrimary) {
            event.currentTarget.setPointerCapture(event.pointerId);
          }
        }}
        onPointerMove={drag}
        onDoubleClick={reset}
        onKeyDown={handleKey}
      />
      {children}
    </div>
  );
}
