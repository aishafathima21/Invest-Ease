import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import HomePage from "./home/HomePage";
import ProductsPage from "./products/ProductsPage";
import PricingPage from "./pricing/PricingPage";
import AboutPage from "./about/AboutPage";
import SupportPage from "./support/SupportPage";
import Footer from "./Footer";

test.each([HomePage, ProductsPage, PricingPage, AboutPage, SupportPage, Footer])(
  "%p has usable link targets and valid markup",
  Page => {
    const { container } = render(<Page />);
    expect(container.querySelector('a a, a[href=""], a:not([href]), [mb-5]')).toBeNull();
    expect(container.querySelector("img:not([alt])")).toBeNull();
  }
);
