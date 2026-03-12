import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin({ setIsAdmin }) {

  const navigate = useNavigate();

  const [admin, setAdmin] = useState({
    username: "",
    password: ""
  });

  const handleChange = (e) => {
    setAdmin({ ...admin, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (admin.username === "admin" && admin.password === "admin123") {

      sessionStorage.setItem("adminLogin", "true");

      setIsAdmin(true);

      alert("Login Successful");

      navigate("/admin-dashboard");

    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div>
      <h2>Admin Login</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="username"
          placeholder="Username"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button type="submit">Login</button>

      </form>
    </div>
  );
}

export default AdminLogin;