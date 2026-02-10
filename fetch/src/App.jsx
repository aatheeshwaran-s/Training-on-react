import React, { useState, useEffect } from "react";
//import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";

// ===== Login Component =====
function Login({ setIsLoggedIn }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "user" && password === "pass") {
      setIsLoggedIn(true);       // Mark user as logged in
      navigate("/dashboard");    // Redirect to dashboard
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div>
      <h2>Login Page</h2>
      <form onSubmit={handleLogin}>
        <div>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
