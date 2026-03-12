import React, { useEffect, useState } from "react";
import axios from "axios";

function ApiData() {

  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const styles = {
    container: {
      minHeight: "100vh",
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
      width: "800px"
    },
    heading: {
      marginBottom: "20px"
    },
    table: {
      width: "100%",
      borderCollapse: "collapse"
    },
    th: {
      background: "#4facfe",
      color: "white",
      padding: "10px",
      border: "1px solid #ddd"
    },
    td: {
      padding: "10px",
      border: "1px solid #ddd"
    },
    row: {
      background: "#f9f9f9"
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <h2 style={styles.heading}>API Data</h2>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Username</th>
              <th style={styles.th}>City</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.id} style={styles.row}>
                <td style={styles.td}>{item.id}</td>
                <td style={styles.td}>{item.name}</td>
                <td style={styles.td}>{item.email}</td>
                <td style={styles.td}>{item.username}</td>
                <td style={styles.td}>{item.address.city}</td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </div>
  );
}

export default ApiData;