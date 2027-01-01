import { apiBase, loginUrl } from "../urls";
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
          apiBase + "/verify",
          { withCredentials: true }
        );

        if (data.success) {
          setIsAuthenticated(true);
          setUsername(data.username);
        } else {
          window.location.replace(loginUrl);
        }
      } catch (error) {
        window.location.replace(loginUrl);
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
