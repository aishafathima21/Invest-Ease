import React from "react";

function Universe() {
  return (
    <div id="universe" className="container mt-5">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-4 p-3 mt-5">
          <img src="media/images/smallcaseLogo.png" alt="Smallcase"></img>
          <p className="text-small text-muted">Thematic Investment Platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="media/images/streakLogo.png"
            className="img-fluid"
            style={{ width: "250px" }}
            alt="Streak Logo"
          ></img>
          <p className="text-small text-muted">Algo & strategy platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="media/images/sensibullLogo.svg"
            className="img-fluid"
            style={{ width: "250px" }}
            alt="Sensibull Logo"
          ></img>
          <p className="text-small text-muted">Options trading platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="media/images/zerodhaFundhouse.png"
            className="img-fluid"
            style={{ width: "250px" }}
            alt="Zerodha Fund House"
          ></img>
          <p className="text-small text-muted">Asset management</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="media/images/goldenpiLogo.png"
            className="img-fluid"
            style={{ width: "250px" }}
            alt="GoldenPi"
          ></img>
          <p className="text-small text-muted">Bonds trading platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="media/images/dittoLogo.png"
            className="img-fluid"
            style={{ width: "250px" }}
            alt="Ditto"
          ></img>
          <p className="text-small text-muted">Insurance</p>
        </div>
        <a href="/signup"
          className="p-2 btn btn-primary fs-5 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Sign up Now
        </a>
      </div>
    </div>
  );
}

export default Universe;
