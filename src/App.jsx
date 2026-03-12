import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import MainNavBar from "./pages/MainNavBar";
import AdminNavBar from "./admin/AdminNavBar";

import UserRegistration from "./pages/UserRegistration";
import AdminLogin from "./pages/AdminLogin";
import ApiData from "./admin/ApiData";
import ViewUsers from "./admin/ViewUsers";
import AdminDashBoard from "./admin/AdminDashBoard";

function App() {

  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const login = sessionStorage.getItem("adminLogin");
    if (login === "true") {
      setIsAdmin(true);
    }
  }, []);

  return (
    <Router>

      {/* Navbar switching */}
      {isAdmin ? (
        <AdminNavBar setIsAdmin={setIsAdmin} />
      ) : (
        <MainNavBar />
      )}

      <Routes>

        {/* User Registration */}
        <Route path="/register" element={<UserRegistration />} />

        {/* Admin Login */}
        <Route
          path="/admin-login"
          element={<AdminLogin setIsAdmin={setIsAdmin} />}
        />

        {/* Protected Admin Routes */}
        <Route
          path="/admin-dashboard"
          element={isAdmin ? <AdminDashBoard /> : <Navigate to="/admin-login" />}
        />

        <Route
          path="/view-users"
          element={isAdmin ? <ViewUsers /> : <Navigate to="/admin-login" />}
        />

        <Route
          path="/api-data"
          element={isAdmin ? <ApiData /> : <Navigate to="/admin-login" />}
        />

      </Routes>

    </Router>
  );
}

export default App;