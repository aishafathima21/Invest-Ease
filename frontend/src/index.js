import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, useMatch } from "react-router-dom";
import './index.css';
import Login from "./landing_page/login/Login";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from './landing_page/Navbar';
import Footer from './landing_page/Footer';
import HomePage from './landing_page/home/HomePage';
import Signup from './landing_page/signup/Signup';
import AboutPage from './landing_page/about/AboutPage';
import ProductsPage from './landing_page/products/ProductsPage';
import PricingPage from './landing_page/pricing/PricingPage';
import SupportPage from './landing_page/support/SupportPage';
import NotFound from './landing_page/NotFound';


function SiteFooter() {
  const login = useMatch("/login");
  const signup = useMatch("/signup");
  if (login || signup) {
    return <footer className="text-center text-muted small py-3">InvestEase is an independent educational project. No real money is involved.</footer>;
  }
  return <Footer />;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
     <Navbar/>
    <Routes>
      <Route path="/" element={<HomePage />}/>
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/about" element={<AboutPage />}/>
      <Route path="/product" element={<ProductsPage />}/>
      <Route path="/pricing" element={<PricingPage />}/>
      <Route path="/support" element={<SupportPage />} />
      <Route path="*" element={<NotFound/>}/>
    </Routes>
    <ToastContainer position="top-center" autoClose={6000} />
    <SiteFooter />
  </BrowserRouter>
);
