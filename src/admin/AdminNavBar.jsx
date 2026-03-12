import React from "react";
import { Link, useNavigate } from "react-router-dom";

function AdminNavbar({ setIsAdmin }) {

  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem("adminLogin");
    setIsAdmin(false);
    navigate("/admin-login");
  };

  return (
    <nav style={styles.nav}>
      <h3>Admin Panel</h3>

      <div>
        <Link to="/admin-dashboard" style={styles.link}>Dashboard</Link>

        <Link to="/view-users" style={styles.link}>
          Registered Users
        </Link>

        <Link to="/api-data" style={styles.link}>
          API Data
        </Link>

        <button onClick={handleLogout} style={styles.btn}>
          Logout
        </button>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    background: "#222",
    padding: "10px"
  },
  link: {
    color: "white",
    margin: "10px",
    textDecoration: "none"
  },
  btn: {
    marginLeft: "10px",
    padding: "5px 10px"
  }
};

export default AdminNavbar;