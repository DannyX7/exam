import React from 'react'

export default function AdminLogout({ navigate }) {

const handleLogout = () => {
sessionStorage.removeItem("adminLogin")
alert("Logged Out Successfully")
navigate("/admin-login")
}

return ( <button onClick={handleLogout}>
Logout </button>
)
}
