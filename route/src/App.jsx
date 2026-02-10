import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './login';
import FetchPage from './fetch';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <Routes>
        <Route 
          path="/login" 
          element={<LoginPage onLogin={() => setIsLoggedIn(true)} />} 
        />
        <Route 
          path="/fetch" 
          element={isLoggedIn ? <FetchPage /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/" 
          element={isLoggedIn ? <Navigate to="/fetch" /> : <Navigate to="/login" />} 
        />
      </Routes>
    </Router>
  );
}
