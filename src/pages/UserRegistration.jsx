import React, { useState } from "react";

function UserRegistration() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));

    alert("User Registered Successfully");
    setUser({ name: "", email: "", password: "" });
  };

  const styles = {
    container: {
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #4facfe, #00f2fe)",
      fontFamily: "Arial, sans-serif"
    },
    card: {
      background: "white",
      padding: "40px",
      borderRadius: "10px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
      textAlign: "center",
      width: "320px"
    },
    heading: {
      marginBottom: "20px"
    },
    input: {
      width: "100%",
      padding: "10px",
      margin: "10px 0",
      borderRadius: "5px",
      border: "1px solid #ccc",
      fontSize: "14px"
    },
    button: {
      width: "100%",
      padding: "10px",
      marginTop: "15px",
      background: "#4facfe",
      border: "none",
      color: "white",
      fontSize: "16px",
      borderRadius: "5px",
      cursor: "pointer"
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <h2 style={styles.heading}>User Registration</h2>

        <form onSubmit={handleSubmit}>

          <input
            style={styles.input}
            type="text"
            name="name"
            placeholder="Name"
            value={user.name}
            onChange={handleChange}
          />

          <input
            style={styles.input}
            type="email"
            name="email"
            placeholder="Email"
            value={user.email}
            onChange={handleChange}
          />

          <input
            style={styles.input}
            type="password"
            name="password"
            placeholder="Password"
            value={user.password}
            onChange={handleChange}
          />

          <button style={styles.button} type="submit">
            Register
          </button>

        </form>

      </div>
    </div>
  );
}

export default UserRegistration;