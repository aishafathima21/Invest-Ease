import { dashboardBase } from "../urls";
import React from "react";

function Footer() {
    return (
      <footer className='border-up'style={{backgroundColor:"#fbfbfbdb"}}>
    <div className="container border-top mt-5" >
      <div className="row mt-5">
        <div className="col">
          <img
            src="media/images/logo.svg"
            style={{ width: "50%" }}
            alt="logo"
          ></img>
          <p>&copy;2010 - 2026, Zerodha Broking Ltd. All rights reserved.</p>
        </div>
        <div className="col footer-tag">
          <p>Company</p>
          <a href="/about">About</a>
          <br></br>
          <a href="/product">Products</a>
          <br></br>
          <a href="/pricing">Pricing</a> <br></br>
          <a href="https://zerodha.tech/">Zerodha.tech</a>
        </div>
        <div className="col footer-tag">
          <p>Support</p>
          <a href="/support">Contact</a>
          <br></br>
          <a href="/support">Support portal</a>
          <br></br>
          <a href="https://zerodha.com/z-connect/">Z-Connect blog</a> <br></br>
          <a href="/pricing">List of charges</a>
          <br></br>
          <a href="https://zerodha.com/varsity/">Investor education</a>
          <br></br>
        </div>
        <div className="col footer-tag">
          <p>Account</p>
          <a href="/signup">Open an account</a>
          <br></br>
          <a href={dashboardBase + "/funds"}>Funds</a>
          <br></br>
          <a href="/login">Login</a> <br></br>
        </div>
      </div>

      <div className="mt-5 text-small text-muted "style={{fontSize:"14px"}}>
        <p>
          Zerodha Broking Limited: Member of NSE, BSE, MCX & MSEI – SEBI
          Registration no.: INZ000031633 CDSL/NSDL: Depository services through
          Zerodha Broking Limited – SEBI Registration no.: IN-DP-431-2019, CIN:
          U65929KA2018PLC116815, Registered Address: #153/154, 4th Cross,
          Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase,
          Bengaluru - 560078, Karnataka, India. For any complaints pertaining to
          securities broking please write to complaints@zerodha.com, for DP
          related to dp@zerodha.com. Please ensure you carefully read the Risk
          Disclosure Document as prescribed by SEBI | ICF
        </p>
        <p>
          Investments in securities market are subject to market risks; read all
          the related documents carefully before investing. Attention investors:
          1 Stock brokers can accept securities as margins from clients only by
          way of pledge in the depository system w.e.f September 01, 2020.
          2.Update your e-mail and phone number with your stock broker /
          depository participant and receive OTP directly from depository on
          your e-mail and/or mobile number to create pledge. 3.Check your
          securities / MF / bonds in the consolidated account statement issued
          by NSDL/CDSL every month.
        </p>

        <p>
          India's largest broker based on networth as per NSE. NSE broker
          factsheet
        </p>
        <p>
          "Prevent unauthorised transactions in your account. Update your mobile
          numbers/email IDs with your stock brokers/depository participants.
          Receive information of your transactions directly from
          Exchange/Depositories on your mobile/email at the end of the day.
          Issued in the interest of investors. KYC is one time exercise while
          dealing in securities markets - once KYC is done through a SEBI
          registered intermediary (broker, DP, Mutual Fund etc.), you need not
          undergo the same process again when you approach another
          intermediary." Dear Investor, if you are subscribing to an IPO, there
          is no need to issue a cheque. Please write the Bank account number and
          sign the IPO application form to authorize your bank to make payment
          in case of allotment. In case of non allotment the funds will remain
          in your bank account. As a business we don't give stock tips, and have
          not authorized anyone to trade on behalf of others. If you find anyone
          claiming to be part of Zerodha and offering such services, please
          create a ticket here.
        </p>
        <p>
          *Customers availing insurance advisory services offered by Ditto
          (Ditto Insurance Advisory Private Limited, formerly Tacterial
          Consulting Private Limited | IRDAI Registered Corporate Agent
          (Composite) License No CA0738) will not have access to the exchange
          investor grievance redressal forum, SEBI SCORES/ODR, or arbitration
          mechanism for such products.
        </p>
        <p>
          Fixed deposit products offered on this platform are third-party
          products (TPP) and are not Exchange traded products. These are offered
          through Blostem Fintech Private Limited. Zerodha Broking Limited (SEBI
          Registration No.: INZ000031633) is acting solely as a distributor for
          these products. Any disputes arising with respect to such distribution
          activity will not have access to SEBI SCORES/ODR, Exchange Investor
          Grievance Redressal Forum, or Arbitration mechanism. Fixed deposits
          are regulated by the Reserve Bank of India (RBI).
        </p>
                </div>
                <div className="row">
                    <ul className="footer-links">
                        <li>
                            <span>NSE</span>
                        </li>
                        <li>
                            <span>BSE </span>
                        </li>
                        <li>
                            <span>MCX</span>
                        </li>
                        <li>
                            <span>MSEI</span>
                        </li>
                        <li><a href="/support">Help topics</a></li>
                        </ul>

                </div>
    </div>
        </footer>
  );
}

export default Footer;
