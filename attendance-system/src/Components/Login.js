import React, { useState } from "react";


function Login({ setPage, setUsername }) {
const [user, setUser] = useState("");
const [pass, setPass] = useState("");


const handleLogin = (e) => {
e.preventDefault();
if (user === "admin" && pass === "admin123") {
setUsername(user);
setPage("dashboard");
} else {
alert("Invalid Username or Password");
}
};


return (
<div className="login-box">
<h2>Login</h2>
<form onSubmit={handleLogin}>
<input
type="text"
placeholder="Username"
value={user}
onChange={(e) => setUser(e.target.value)}
required
/>


<input
type="password"
placeholder="Password"
value={pass}
onChange={(e) => setPass(e.target.value)}
required
/>


<button type="submit">Login</button>
</form>
</div>
);
}


export default Login;