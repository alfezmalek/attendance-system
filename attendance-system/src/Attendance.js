import React from "react";


function Attendance({ setPage }) {
return (
<>
<div className="navbar">
<h2>Attendance Page</h2>
<button className="logout" onClick={() => setPage("login")}>Logout</button>
</div>


<div className="container">
<h3>Mark Attendance</h3>


<table>
<tr>
<th>Student Name</th>
<th>Status</th>
</tr>


<tr>
<td>Amit Sharma</td>
<td>
<select>
<option>Present</option>
<option>Absent</option>
</select>
</td>
</tr>


<tr>
<td>Rita Patel</td>
<td>
<select>
<option>Present</option>
<option>Absent</option>
</select>
</td>
</tr>
</table>


<button className="btn">Save Attendance</button>
</div>
</>
);
}


export default Attendance;