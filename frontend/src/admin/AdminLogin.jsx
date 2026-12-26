import React, { useState } from "react";
import axios from "axios";
import logoImg from "../assets/logo.png";

export default function AdminLogin({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data } = await axios.post("/api/auth/login", { email, password });
      if (data.success) {
        localStorage.setItem("accessToken", data.accessToken);
        localStorage.setItem("refreshToken", data.refreshToken);
        localStorage.setItem("tokenExpiry", data.expiresIn);
        localStorage.setItem("adminEmail", email);

        axios.defaults.headers.common["Authorization"] =
          `Bearer ${data.accessToken}`;

        onLoginSuccess();
      }
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
          "Invalid email or password. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-wrapper">
      <div className="admin-login-background" aria-hidden="true">
        <div className="gradient-blur blur-1"></div>
        <div className="gradient-blur blur-2"></div>
        <div className="gradient-blur blur-3"></div>
      </div>
      <div className="admin-login-container">
        <div className="admin-login-card fade-in-up">
          <div className="login-logo-section">
            <img
              src={logoImg}
              alt="Look For Child Foundation"
              className="login-logo"
            />
            <div className="login-badge">
              <span className="live-dot" /> Secure Staff Portal
            </div>
            <h3 className="login-subtitle">Welcome Back</h3>
            <p className="login-hint">
              Sign in to manage donors, receipts, and NGO operations
            </p>
          </div>

          <div className="login-form-section">
            {error && <div className="login-error-message">⚠️ {error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group-modern">
                <div className="input-wrapper">
                  <svg className="input-icon" viewBox="0 0 24 24" fill="none">
                    <path d="M3 8l9 6 9-6M3 8v10c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V8M3 8l9 6m9-6l-9 6" />
                  </svg>
                  <span className="input-label">Admin Email</span>
                  <input
                    type="email"
                    className="form-input-modern"
                    placeholder="admin@look4child.ngo"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group-modern">
                <div className="input-wrapper">
                  <svg className="input-icon" viewBox="0 0 24 24" fill="none">
                    <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <span className="input-label">Password</span>
                  <input
                    type="password"
                    className="form-input-modern"
                    placeholder="Enter admin password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn-login-submit btn-shimmer"
                disabled={loading}
              >
                <span className="btn-text">
                  {loading ? "Signing In..." : "Sign In to Dashboard →"}
                </span>
              </button>
            </form>
          </div>

          <div className="login-footer">
            <p>
              <span>🔒</span>
              Protected Look4Child Foundation Admin Console
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
