import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [isOtpLogin, setIsOtpLogin] = useState(false);

  const navigate = useNavigate();

  // ---------------------------
  // 🔹 PASSWORD LOGIN
  // ---------------------------
  const handlePasswordLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8181/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("user", JSON.stringify(data));
        if (onLogin) onLogin();
        navigate("/home");
      } else {
        alert(data.message || "Invalid credentials");
      }
    } catch (error) {
      console.error("Login Error:", error);
      alert("Server error. Try again later.");
    }
  };

  // ---------------------------
  // 🔹 OTP LOGIN
  // ---------------------------
  const handleOtpLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8181/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("user", JSON.stringify(data));
        if (onLogin) onLogin();
        navigate("/home");
      } else {
        alert(data.message || "OTP verification failed");
      }
    } catch (error) {
      console.error("OTP Login Error:", error);
      alert("Server error. Try again later.");
    }
  };

  // ---------------------------
  // 🔹 SEND OTP
  // ---------------------------
  const requestOtp = async () => {
    try {
      const res = await fetch("http://localhost:8181/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      alert(data.message || "OTP sent!");
    } catch (error) {
      console.error("Send OTP Error:", error);
      alert("Error sending OTP.");
    }
  };

  // ---------------------------
  // 🔹 INLINE STYLES
  // ---------------------------
  const styles = {
    container: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      backgroundImage:
        "url('https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1600&q=80')",
      backgroundSize: "cover",
      backgroundPosition: "center",
    },
    form: {
      backgroundColor: "rgba(255,255,255,0.95)",
      padding: "40px 30px",
      borderRadius: "15px",
      boxShadow: "0 8px 30px rgba(0, 0, 0, 0.2)",
      width: "380px",
      textAlign: "center",
      backdropFilter: "blur(5px)",
    },
    heading: {
      marginBottom: "20px",
      color: "#222",
      fontSize: "26px",
      fontWeight: "bold",
    },
    input: {
      width: "100%",
      padding: "12px 15px",
      margin: "10px 0",
      border: "1px solid #ccc",
      borderRadius: "8px",
      fontSize: "16px",
      outline: "none",
    },
    button: {
      width: "100%",
      padding: "12px",
      marginTop: "15px",
      border: "none",
      borderRadius: "8px",
      backgroundColor: "#007bff",
      color: "white",
      fontSize: "16px",
      cursor: "pointer",
      transition: "0.3s",
    },
    toggleBtn: {
      background: "none",
      border: "none",
      color: "#007bff",
      cursor: "pointer",
      marginTop: "10px",
      textDecoration: "underline",
    },
    signupBtn: {
      marginTop: "10px",
      display: "block",
      width: "100%",
      backgroundColor: "#28a745",
      color: "white",
      padding: "10px 20px",
      borderRadius: "8px",
      cursor: "pointer",
      fontSize: "14px",
    },
  };

  // ---------------------------
  // 🔹 JSX RETURN
  // ---------------------------
  return (
    <div style={styles.container}>
      <form
        style={styles.form}
        onSubmit={isOtpLogin ? handleOtpLogin : handlePasswordLogin}
      >
        <h2 style={styles.heading}>
          {isOtpLogin ? "Login with OTP" : "Login with Password"}
        </h2>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
          style={styles.input}
        />

        {!isOtpLogin ? (
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
            style={styles.input}
          />
        ) : (
          <>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter OTP"
              required
              style={styles.input}
            />

            <button
              type="button"
              onClick={requestOtp}
              style={{ ...styles.button, backgroundColor: "#ffc107", color: "black" }}
            >
              Send OTP
            </button>
          </>
        )}

        <button type="submit" style={styles.button}>
          {isOtpLogin ? "Login with OTP" : "Login"}
        </button>

        <button
          type="button"
          style={styles.toggleBtn}
          onClick={() => setIsOtpLogin(!isOtpLogin)}
        >
          {isOtpLogin ? "Login with Password instead" : "Login with OTP instead"}
        </button>

        {/* ROUTING CONNECTIONS */}
        <div style={{ marginTop: "20px" }}>
          <button
            type="button"
            style={styles.signupBtn}
            onClick={() => navigate("/SignUp")}
          >
            New user? Sign Up
          </button>

          <button
            type="button"
            style={{ ...styles.signupBtn, backgroundColor: "#17a2b8" }}
            onClick={() => navigate("/AdminLogin")}
          >
            Admin Login
          </button>

          <button
            type="button"
            style={{ ...styles.signupBtn, backgroundColor: "#6f42c1" }}
            onClick={() => navigate("/AdminSignup")}
          >
            Admin Signup
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
