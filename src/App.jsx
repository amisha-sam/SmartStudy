import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import Home from "./Home.jsx";
import Planner from "./Planner.jsx";
import Insight from "./Insight.jsx";
import LearnLog from "./LearnLog.jsx";
import ProgressPage from "./ProgressPage.jsx";
import Login from "./Login.jsx";
import Signup from "./Signup.jsx";

function App() {
  // Track auth state reactively so routes open immediately after login
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("smartstudyUser"));
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const readUser = () => {
      try {
        const stored = JSON.parse(localStorage.getItem("smartstudyUser"));
        setUser(stored);
      } catch {
        setUser(null);
      }
    };

    // React to cross-tab changes and explicit auth updates
    window.addEventListener("storage", readUser);
    window.addEventListener("authChanged", readUser);
    return () => {
      window.removeEventListener("storage", readUser);
      window.removeEventListener("authChanged", readUser);
    };
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* If user is not logged in, redirect to /login */}
        <Route
          path="/"
          element={user ? <Home /> : <Navigate to="/login" replace />}
        />

        {/* Other app routes (protected) */}
        <Route
          path="/Home"
          element={user ? <Home /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/Planner"
          element={user ? <Planner /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/insight"
          element={user ? <Insight /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/LearnLog"
          element={user ? <LearnLog /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/Progress"
          element={user ? <ProgressPage /> : <Navigate to="/login" replace />}
        />

        {/* Auth routes - no protection needed */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;