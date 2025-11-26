import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await login({ email, password });
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="auth-page d-flex flex-column justify-content-center align-items-center vh-100">
      <div className="auth-header">
        <h1 className="auth-title">MBM</h1>
        <h5 className="auth-sub-title text-white ps-3">  ~MovieBookMusic Platform</h5>
      </div>

      <div className="auth-card card p-4" style={{ width: 380 }}>
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label auth-label">Email</label>
            <input
              className="form-control auth-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label auth-label">Password</label>
            <input
              className="form-control auth-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              required
            />
          </div>

          <button className="btn btn-primary w-100 mb-2" type="submit">
            Login
          </button>
        </form>

        <div className="text-center auth-text">
          <small>
            Don't have an account?{" "}
            <Link to="/register" className="auth-link">
              Register
            </Link>
          </small>
        </div>
      </div>
    </div>
  );
}
