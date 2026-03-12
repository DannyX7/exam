import React from "react";

function AdminLogout({ navigate }) {

  const handleLogout = () => {
    sessionStorage.removeItem("adminLogin");
    alert("Logged Out Successfully");
    navigate("/admin-login");
  };

  return (
    <button onClick={handleLogout}>
      Logout
    </button>
  );
}

export default AdminLogout;