import React, { useEffect, useState } from "react";

function ViewUsers() {

  const [users, setUsers] = useState([]);

  useEffect(() => {

    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    setUsers(storedUsers);

  }, []);

  return (
    <div>
      <h2>Registered Users</h2>

      {users.length === 0 ? (
        <p>No users registered yet</p>
      ) : (

        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Password</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user, index) => (
              <tr key={index}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.password}</td>
              </tr>
            ))}
          </tbody>
        </table>

      )}

    </div>
  );
}

export default ViewUsers;