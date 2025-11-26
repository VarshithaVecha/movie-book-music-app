import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await register({ name, email, password });
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="auth-page d-flex flex-column justify-content-center align-items-center vh-100">
      <div className="auth-header">
        <h1 className="auth-title">MBM</h1>
        <h5 className="auth-sub-title text-white ps-3">~MovieBookMusic Platform</h5>
      </div>

      <div className="auth-card card p-4" style={{ width: 420 }}>
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label auth-label">Full Name</label>
            <input
              className="form-control auth-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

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

          <button className="btn btn-success w-100 mb-2" type="submit">
            Create Account
          </button>
        </form>

        <div className="text-center auth-text">
          <small>
            Already have an account?{" "}
            <Link to="/login" className="auth-link">
              Login
            </Link>
          </small>
        </div>
      </div>
    </div>
  );
}
