import React from "react";


function Dashboard({ username, setPage }) {
return (
<>
<div className="navbar">
<h2>Attendance Dashboard</h2>
<button className="logout" onClick={() => setPage("login")}>Logout</button>
</div>


<div className="container">
<h3>Welcome, {username}</h3>
<button className="btn" onClick={() => setPage("attendance")}>Go to Attendance Page</button>
</div>
</>
);
}


export default Dashboard;