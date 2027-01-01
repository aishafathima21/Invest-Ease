import { dashboardBase } from "../../urls";
import React from "react";

const groups = [
  {
    title: "Account Opening",
    icon: "fa-solid fa-circle-plus",
    topics: [
      { label: "Online account Opening", href: "/signup" },
      { label: "Offline Account Opening" },
      { label: "company,Partnership and HUF Account Opening" },
      { label: "NRI Account Opening" },
      { label: "Charges at zerodha", href: "/pricing" },
      { label: "Zerodha IDFC First Bank 3-in-1 Account" },
      { label: "Getting started", href: "/signup" },
    ],
  },
  {
    title: "Your Zerodha Account",
    icon: "fa-solid fa-user",
    topics: [
      { label: "Login credentials", href: "/login" },
      { label: "Account Modifications and Segment Addition" },
      { label: "DP ID and bank details" },
      { label: "Your Profile", href: dashboardBase + "/" },
      { label: "Transfer and conversion of shares" },
    ],
  },
  {
    title: "Trading",
    icon: "fa-solid fa-chart-column",
    topics: [
      { label: "Margin/leverage,Product and Order types" },
      { label: "Kiteweb and Mobile" },
      { label: "Trading FAQs" },
      { label: "Corporate Actions" },
      { label: "Sentinel" },
      { label: "Kite Api" },
      { label: "Pi and other Platforms" },
    ],
  },
  {
    title: "Funds",
    icon: "fa-solid fa-box",
    topics: [
      { label: "Adding Funds", href: dashboardBase + "/funds" },
      { label: "Fund Withdrawal", href: dashboardBase + "/funds" },
      { label: "eMandates" },
      { label: "Adding Bank Accounts" },
    ],
  },
  {
    title: "Console",
    icon: "fa-solid fa-circle-notch",
    topics: [
      { label: "Reports" },
      { label: "Ledger" },
      { label: "Portfolio", href: dashboardBase + "/holdings" },
      { label: "60 Day Challenge" },
      { label: "IPO" },
      { label: "Referral Program" },
    ],
  },
  {
    title: "Coin",
    icon: "fa-regular fa-circle",
    topics: [
      { label: "Understanding Mutual Funds" },
      { label: "About coin" },
      { label: "Buying and Selling through coin" },
      { label: "Managing your Portfolio" },
      { label: "Coin App" },
      { label: "Moving to Coin" },
      { label: "Government Securities" },
    ],
  },
];

export default function CreateTicket({ query }) {
  const term = query.trim().toLowerCase();
  const results = groups.map(group => ({
    ...group,
    topics: group.topics.filter(topic =>
      (group.title + " " + topic.label).toLowerCase().includes(term)
    ),
  })).filter(group => group.topics.length);

  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h2>Help topics</h2>
        {results.length === 0 && <p>No topics found. Try another search.</p>}
        {results.map(({ title, icon, topics }) => (
          <div key={title} className="col-md-4 p-4">
            <h4><i className={icon + " me-2"} aria-hidden="true" />{title}</h4>
            <ul className="list-unstyled">
              {topics.map(({ label, href }) => (
                <li key={label} className="my-2">
                  {href ? <a href={href}>{label}</a> : label}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
