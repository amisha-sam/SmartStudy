import React, { useState, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { fetchUsers } from "./api";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const userRef = useRef(null);
  const passRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const validate = () => {
    if (!username.trim()) {
      setError("Username is required.");
      userRef.current?.focus();
      return false;
    }
    if (!password.trim()) {
      setError("Password is required.");
      passRef.current?.focus();
      return false;
    }
    setError("");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      const users = await fetchUsers();
      const match = users.find(u => u.username === username && u.password === password);
      if (!match) {
        setError("Invalid credentials.");
        return;
      }
      const user = { id: match.id, username: match.username, isGuest: false };
      localStorage.setItem("smartstudyUser", JSON.stringify(user));
      localStorage.setItem("smartstudyLoginTime", new Date().toISOString());
      window.dispatchEvent(new Event("authChanged"));
      navigate("/", { replace: true });
    } catch (err) {
      console.error("Login failed", err);
      setError("Login failed. Check backend /users.");
    }
  };

  const loginAsGuest = (e) => {
    e.preventDefault();
    console.log("Guest login clicked ✅");

    const user = { username: "Guest", isGuest: true };
    try {
      localStorage.setItem("smartstudyUser", JSON.stringify(user));
      localStorage.setItem("smartstudyLoginTime", new Date().toISOString());
      // Notify app to re-read auth state
      window.dispatchEvent(new Event("authChanged"));
    } catch (error) {
      console.error("Error saving guest user to localStorage:", error);
    }
    
    console.log("Guest login successful, navigating to home");
    navigate("/", { replace: true, state: { guest: true } });
  };

  return (
    <div className="login-container" style={styles.container}>
      <div className="login-card" style={styles.card}>
        <div className="login-logo text-center">
          <i
            className="bi bi-journal-bookmark-fill"
            aria-hidden="true"
            style={styles.logoIcon}
          ></i>
          <h2 className="mb-0" style={styles.heading}>SmartStudy</h2>
          <p style={styles.subHeading}>Sign in to continue</p>
        </div>

        {error && (
          <div
            className="alert alert-danger"
            role="alert"
            aria-live="assertive"
            style={styles.errorBox}
          >
            {error}
          </div>
        )}

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          {/* Username */}
          <div className="mb-3">
            <label htmlFor="username" className="form-label" style={styles.label}>
              Username
            </label>
            <input
              ref={userRef}
              id="username"
              className="form-control"
              style={styles.input}
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              aria-required="true"
              aria-invalid={error.includes("Username") ? "true" : "false"}
              aria-describedby={error.includes("Username") ? "username-error" : undefined}
              autoComplete="username"
            />
            {error.includes("Username") && (
              <div
                id="username-error"
                className="text-danger small mt-1"
                role="alert"
                style={styles.errorText}
              >
                Username is required.
              </div>
            )}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label htmlFor="password" className="form-label" style={styles.label}>
              Password
            </label>
            <input
              ref={passRef}
              id="password"
              className="form-control"
              style={styles.input}
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-required="true"
              aria-invalid={
                error.includes("Password") || error.includes("Invalid") ? "true" : "false"
              }
              aria-describedby={
                error.includes("Password") || error.includes("Invalid")
                  ? "password-error"
                  : undefined
              }
              autoComplete="current-password"
            />
            {(error.includes("Password") || error.includes("Invalid")) && (
              <div
                id="password-error"
                className="text-danger small mt-1"
                role="alert"
                aria-live="polite"
                style={styles.errorText}
              >
                {error}
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn btn-primary login-btn w-100"
            style={styles.loginBtn}
          >
            <i className="bi bi-box-arrow-in-right me-2" aria-hidden="true"></i>
            Sign In
          </button>
        </form>

        {/* Remember me */}
        <div className="form-check mb-3 mt-3">
          <input
            className="form-check-input"
            id="rememberMe"
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          <label className="form-check-label" htmlFor="rememberMe" style={styles.rememberText}>
            Remember me for 30 days
          </label>
        </div>

        {/* Continue as Guest */}
        <div className="guest-link text-center">
      <button
        className="btn btn-link p-0"
        onClick={loginAsGuest}
        style={styles.guestLink}
      >
        Continue as Guest
      </button>
    </div>

        {/* Demo Info */}
        <div className="demo-info mt-3 p-3 rounded" style={styles.demoBox}>
          <small style={styles.demoText}>
            <strong>Demo Accounts:</strong>
            <br />
            Username: <strong>demo</strong> | Password: <strong>demo</strong>
            <br />
            Username: <strong>admin</strong> | Password: <strong>admin</strong>
          </small>
        </div>

        {/* Signup Link */}
        <div className="text-center mt-3">
          <small style={styles.signupText}>
            New here? <Link to="/signup" style={styles.signupLink}>Create an account</Link>
          </small>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "20px",
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  card: {
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(20px)",
    borderRadius: "24px",
    padding: "40px",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
  },
  logoIcon: {
    fontSize: "2.5rem",
    color: "#667eea",
    filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))",
  },
  heading: {
    fontSize: "28px",
    fontWeight: "700",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    margin: "0.5rem 0 0 0",
  },
  subHeading: {
    color: "#6b7280",
    fontSize: "16px",
    margin: "0 0 1.5rem 0",
  },
  label: {
    color: "#374151",
    fontWeight: "600",
    fontSize: "14px",
    marginBottom: "8px",
  },
  input: {
    padding: "16px",
    borderRadius: "12px",
    border: "2px solid #e1e5e9",
    fontSize: "16px",
    transition: "all 0.2s ease",
    backgroundColor: "#ffffff",
    color: "#1f2937",
    width: "100%",
    boxSizing: "border-box",
  },
  loginBtn: {
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "white",
    border: "none",
    borderRadius: "12px",
    padding: "16px",
    fontSize: "16px",
    fontWeight: "600",
    transition: "all 0.2s ease",
    cursor: "pointer",
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
  },
  rememberText: {
    color: "#6b7280",
    fontSize: "14px",
    fontWeight: "500",
  },
  guestLink: {
    color: "#667eea",
    fontWeight: "600",
    textDecoration: "none",
    fontSize: "14px",
    transition: "color 0.2s ease",
  },
  demoBox: {
    backgroundColor: "#f8f9fa",
    border: "1px solid #e0e0e0",
    borderRadius: "12px",
    padding: "16px",
  },
  demoText: {
    color: "#6b7280",
    fontSize: "13px",
    lineHeight: "1.5",
  },
  errorBox: {
    color: "#fff",
    backgroundColor: "#ef4444",
    padding: "16px",
    borderRadius: "12px",
    marginBottom: "1.5rem",
    fontWeight: "500",
    fontSize: "14px",
    textAlign: "center",
  },
  errorText: {
    color: "#ef4444",
    fontSize: "13px",
    fontWeight: "500",
    marginTop: "4px",
  },
  signupText: {
    color: "#6b7280",
    fontSize: "14px",
    textAlign: "center",
    margin: "0",
  },
  signupLink: {
    color: "#667eea",
    textDecoration: "none",
    fontWeight: "600",
    transition: "color 0.2s ease",
  },
};