import React, { useState } from "react";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Attendance from "./Attendance";


function App() {
const [page, setPage] = useState("login");
const [username, setUsername] = useState("");


return (
<>
{page === "login" && (
<Login
setPage={setPage}
setUsername={setUsername}
/>
)}


{page === "dashboard" && (
<Dashboard
username={username}
setPage={setPage}
/>
)}
{page === "attendance" && (
<Attendance setPage={setPage} />
)}
</>
);
}


export default App;