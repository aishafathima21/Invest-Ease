import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Hero from "./Hero";

//test suite
test("shows the dashboard preview and links to signup", () => {
  render(<Hero />);
  expect(screen.getByRole("img", { name: /trading dashboard/i })).toHaveAttribute(
    "src", "media/images/homeHero.png"
  );
  expect(screen.getByRole("link", { name: /signup now/i })).toHaveAttribute(
    "href", "/signup"
  );
});
