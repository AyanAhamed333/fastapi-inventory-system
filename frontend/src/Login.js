import React, { useState } from 'react';
import axios from 'axios';

const api = axios.create({
  baseURL: "http://localhost:8000/api/v1",
});

function Login({ onLogin, onNavigateRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      // OAuth2PasswordRequestForm expects form data, not JSON
      const formData = new URLSearchParams();
      formData.append("username", email);
      formData.append("password", password);

      const res = await api.post("/auth/login", formData, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });
      
      const token = res.data.access_token;
      
      // We decode the JWT payload to get the role (in real app use a library, but here we can just parse it)
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      
      const decoded = JSON.parse(jsonPayload);
      
      onLogin(token, decoded.role, email);
    } catch (err) {
      setError(err.response?.data?.detail || "Login failed");
    }
    setLoading(false);
  };

  return (
    <div className="container" style={{ maxWidth: '400px', marginTop: '100px' }}>
      <div className="card form-card">
        <h2 style={{ textAlign: 'center' }}>Welcome Back</h2>
        <form onSubmit={handleSubmit} className="product-form">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button className="btn" type="submit" disabled={loading} style={{ width: '100%' }}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        {error && <div className="error-msg">{error}</div>}
        <div style={{ textAlign: 'center', marginTop: '15px' }}>
          <span>Don't have an account? </span>
          <button className="btn btn-secondary" onClick={onNavigateRegister} style={{ padding: '5px 10px' }}>
            Register
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
