import React from 'react'
import { Link } from 'react-router-dom'

export default function MainNavBar() {

const styles = {
nav: {
display: "flex",
justifyContent: "space-between",
background: "#333",
padding: "10px"
},
link: {
color: "white",
margin: "10px",
textDecoration: "none"
}
}

return ( <nav style={styles.nav}>
<h3 style={{color:"white"}}>Exam App</h3>

```
  <div>
    <Link to="/" style={styles.link}>Home</Link>
    <Link to="/register" style={styles.link}>User Registration</Link>
    <Link to="/admin-login" style={styles.link}>Admin Login</Link>
  </div>
</nav>

)
}
