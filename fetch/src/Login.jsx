import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  // State to simulate user and token
  const [user, setUser] = useState({ isAuthenticated: false, profileLoaded: false });
  const [token, setToken] = useState(null);

  // Dummy token expiration check
  const isTokenExpired = (token) => false;

  // Simulate login
  const handleLogin = () => {
    // Set dummy user data after "login"
    setUser({ isAuthenticated: true, profileLoaded: true });
    setToken("dummy-token-123");
  };

  // Redirect if all conditions met
  useEffect(() => {
    if (user.isAuthenticated && token && !isTokenExpired(token) && user.profileLoaded) {
      navigate("/api-fetch");
    }
  }, [user, token, navigate]);

  return (
    <div>
      <h1>Login Page</h1>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
