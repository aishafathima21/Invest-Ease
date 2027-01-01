import React, { useState, useEffect } from "react";
import axios from "axios";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");

  useEffect(() => {
    const verifyUser = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:3002/verify",
          { withCredentials: true }
        );

        if (data.success) {
          setIsAuthenticated(true);
          setUsername(data.username);
        } else {
          window.location.replace("http://localhost:3000/login");
        }
      } catch (error) {
        window.location.replace("http://localhost:3000/login");
      }
    };

    verifyUser();
  }, []);

  if (!isAuthenticated) {
    return <h3>Verifying user...</h3>;
  }

  return (
    <>
      <TopBar username={username} />

      <Dashboard username={username} />
    </>
  );
};

export default Home;
