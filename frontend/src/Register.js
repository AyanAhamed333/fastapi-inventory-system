import React, { useState } from 'react';
import axios from 'axios';

const api = axios.create({
  baseURL: "http://localhost:8000/api/v1",
});

function Register({ onNavigateLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      await api.post("/auth/register", {
        email,
        password,
        role,
      });
      setSuccess("Registration successful! You can now login.");
      setEmail("");
      setPassword("");
    } catch (err) {
      setError(err.response?.data?.detail || "Registration failed");
    }
    setLoading(false);
  };

  return (
    <div className="container" style={{ maxWidth: '400px', marginTop: '100px' }}>
      <div className="card form-card">
        <h2 style={{ textAlign: 'center' }}>Create Account</h2>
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
          <select 
            value={role} 
            onChange={(e) => setRole(e.target.value)}
            style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ddd', marginBottom: '15px' }}
          >
            <option value="user">Regular User</option>
            <option value="admin">Admin User</option>
          </select>
          <button className="btn" type="submit" disabled={loading} style={{ width: '100%' }}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
        {error && <div className="error-msg">{error}</div>}
        {success && <div className="success-msg">{success}</div>}
        <div style={{ textAlign: 'center', marginTop: '15px' }}>
          <span>Already have an account? </span>
          <button className="btn btn-secondary" onClick={onNavigateLogin} style={{ padding: '5px 10px' }}>
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Register;
