import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUser } from "./api";

export default function Signup() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const navigate = useNavigate();
  const fullNameRef = useRef(null);
  const emailRef = useRef(null);
  const usernameRef = useRef(null);
  const passwordRef = useRef(null);
  const confirmPasswordRef = useRef(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Full name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    } else if (formData.username.trim().length < 3) {
      newErrors.username = "Username must be at least 3 characters";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      // Focus on first error field
      const firstErrorField = Object.keys(errors)[0];
      if (firstErrorField === "fullName") fullNameRef.current?.focus();
      else if (firstErrorField === "email") emailRef.current?.focus();
      else if (firstErrorField === "username") usernameRef.current?.focus();
      else if (firstErrorField === "password") passwordRef.current?.focus();
      else if (firstErrorField === "confirmPassword") confirmPasswordRef.current?.focus();
      return;
    }

    setIsLoading(true);
    try {
      await createUser({
        username: formData.username.trim(),
        email: formData.email.trim(),
        password: formData.password,
        role: "USER",
      });
      setIsLoading(false);
      setSuccess(true);
      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      console.error("Signup failed", err);
      setIsLoading(false);
      alert("Signup failed. Please check backend /users and try again.");
    }
  };

  if (success) {
    return (
      <div style={styles.container}>
        <div style={styles.successCard}>
          <div style={styles.successIcon}>✅</div>
          <h2 style={styles.successTitle}>Account Created Successfully!</h2>
          <p style={styles.successMessage}>
            Welcome to SmartStudy! Redirecting you to login...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.logoContainer}>
            <div style={styles.logoIcon}>📚</div>
            <h1 style={styles.title}>SmartStudy</h1>
          </div>
          <p style={styles.subtitle}>Create your account to get started</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Full Name */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelText}>Full Name</span>
              <input
                ref={fullNameRef}
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                style={{
                  ...styles.input,
                  borderColor: errors.fullName ? "#e74c3c" : "#e1e5e9"
                }}
                placeholder="Enter your full name"
                autoComplete="name"
              />
            </label>
            {errors.fullName && (
              <span style={styles.errorText}>{errors.fullName}</span>
            )}
          </div>

          {/* Email */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelText}>Email Address</span>
              <input
                ref={emailRef}
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                style={{
                  ...styles.input,
                  borderColor: errors.email ? "#e74c3c" : "#e1e5e9"
                }}
                placeholder="Enter your email"
                autoComplete="email"
              />
            </label>
            {errors.email && (
              <span style={styles.errorText}>{errors.email}</span>
            )}
          </div>

          {/* Username */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelText}>Username</span>
              <input
                ref={usernameRef}
                type="text"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                style={{
                  ...styles.input,
                  borderColor: errors.username ? "#e74c3c" : "#e1e5e9"
                }}
                placeholder="Choose a username"
                autoComplete="username"
              />
            </label>
            {errors.username && (
              <span style={styles.errorText}>{errors.username}</span>
            )}
          </div>

          {/* Password */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelText}>Password</span>
              <input
                ref={passwordRef}
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                style={{
                  ...styles.input,
                  borderColor: errors.password ? "#e74c3c" : "#e1e5e9"
                }}
                placeholder="Create a password"
                autoComplete="new-password"
              />
            </label>
            {errors.password && (
              <span style={styles.errorText}>{errors.password}</span>
            )}
          </div>

          {/* Confirm Password */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelText}>Confirm Password</span>
              <input
                ref={confirmPasswordRef}
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                style={{
                  ...styles.input,
                  borderColor: errors.confirmPassword ? "#e74c3c" : "#e1e5e9"
                }}
                placeholder="Confirm your password"
                autoComplete="new-password"
              />
            </label>
            {errors.confirmPassword && (
              <span style={styles.errorText}>{errors.confirmPassword}</span>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            style={{
              ...styles.submitBtn,
              opacity: isLoading ? 0.7 : 1,
              cursor: isLoading ? "not-allowed" : "pointer"
            }}
          >
            {isLoading ? (
              <div style={styles.loadingSpinner}>
                <div style={styles.spinner}></div>
                Creating Account...
              </div>
            ) : (
              <>
                <span style={styles.btnIcon}>🚀</span>
                Create Account
              </>
            )}
          </button>
        </form>

        {/* Login Link */}
        <div style={styles.loginLink}>
          <p style={styles.loginText}>
            Already have an account?{" "}
            <Link to="/login" style={styles.loginAnchor}>
              Sign in here
            </Link>
          </p>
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
    maxWidth: "480px",
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
  },
  header: {
    textAlign: "center",
    marginBottom: "32px",
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    marginBottom: "16px",
  },
  logoIcon: {
    fontSize: "32px",
    filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))",
  },
  title: {
    fontSize: "28px",
    fontWeight: "700",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    margin: 0,
  },
  subtitle: {
    color: "#6b7280",
    fontSize: "16px",
    margin: 0,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  label: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  labelText: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#374151",
  },
  input: {
    padding: "16px",
    borderRadius: "12px",
    border: "2px solid #e1e5e9",
    fontSize: "16px",
    transition: "all 0.2s ease",
    backgroundColor: "#ffffff",
    color: "#1f2937",
  },
  errorText: {
    color: "#e74c3c",
    fontSize: "14px",
    fontWeight: "500",
  },
  submitBtn: {
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "white",
    border: "none",
    borderRadius: "12px",
    padding: "16px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    marginTop: "8px",
  },
  btnIcon: {
    fontSize: "18px",
  },
  loadingSpinner: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  spinner: {
    width: "16px",
    height: "16px",
    border: "2px solid rgba(255, 255, 255, 0.3)",
    borderTop: "2px solid white",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },
  loginLink: {
    textAlign: "center",
    marginTop: "24px",
    paddingTop: "24px",
    borderTop: "1px solid #e5e7eb",
  },
  loginText: {
    color: "#6b7280",
    fontSize: "14px",
    margin: 0,
  },
  loginAnchor: {
    color: "#667eea",
    textDecoration: "none",
    fontWeight: "600",
    transition: "color 0.2s ease",
  },
  successCard: {
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(20px)",
    borderRadius: "24px",
    padding: "40px",
    textAlign: "center",
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
  },
  successIcon: {
    fontSize: "64px",
    marginBottom: "16px",
  },
  successTitle: {
    color: "#059669",
    fontSize: "24px",
    fontWeight: "700",
    margin: "0 0 8px 0",
  },
  successMessage: {
    color: "#6b7280",
    fontSize: "16px",
    margin: 0,
  },
};

