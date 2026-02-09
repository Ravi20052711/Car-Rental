import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [isOtpLogin, setIsOtpLogin] = useState(false);
  const navigate = useNavigate();

  // -------------------------
  // 🔹 USER LOGIN (PASSWORD)
  // -------------------------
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
        alert(data.message || "Invalid email or password");
      }
    } catch (err) {
      console.error("Login Error:", err);
      alert("Server error. Try again later.");
    }
  };

  // -------------------------
  // 🔹 SEND OTP
  // -------------------------
  const requestOtp = async () => {
    try {
      const res = await fetch("http://localhost:8181/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      alert(data.message || "OTP sent!");
    } catch (err) {
      console.error("OTP Error:", err);
      alert("Error sending OTP.");
    }
  };

  // -------------------------
  // 🔹 OTP LOGIN
  // -------------------------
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
    } catch (err) {
      console.error("OTP Login Error:", err);
      alert("Server error. Try again later.");
    }
  };

  // ----------------------------------------------------
  // 🔹 UI + ROUTING (NO CHANGES NEEDED IN THIS SECTION)
  // ----------------------------------------------------
  return (
    <div style={{ padding: "40px" }}>
      <form
        onSubmit={isOtpLogin ? handleOtpLogin : handlePasswordLogin}
        style={{
          width: "380px",
          margin: "auto",
          padding: "30px",
          background: "white",
          borderRadius: "10px",
          boxShadow: "0 0 20px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          {isOtpLogin ? "Login with OTP" : "Login with Password"}
        </h2>

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: "12px", marginBottom: "10px" }}
        />

        {/* Password / OTP */}
        {!isOtpLogin ? (
          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%", padding: "12px", marginBottom: "10px" }}
          />
        ) : (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              required
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              style={{ width: "100%", padding: "12px", marginBottom: "10px" }}
            />

            <button
              type="button"
              onClick={requestOtp}
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "10px",
                background: "#ffc107",
                border: "none",
                borderRadius: "8px",
              }}
            >
              Send OTP
            </button>
          </>
        )}

        {/* Submit */}
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            marginBottom: "10px",
          }}
        >
          {isOtpLogin ? "Login with OTP" : "Login"}
        </button>

        {/* Toggle */}
        <button
          type="button"
          onClick={() => setIsOtpLogin(!isOtpLogin)}
          style={{
            width: "100%",
            background: "none",
            border: "none",
            color: "#007bff",
            textDecoration: "underline",
            cursor: "pointer",
            marginBottom: "10px",
          }}
        >
          {isOtpLogin
            ? "Login with Password instead"
            : "Login with OTP instead"}
        </button>

        {/* Signup / Admin Routing */}
        <button
          type="button"
          style={{
            width: "100%",
            background: "#28a745",
            color: "white",
            padding: "10px",
            borderRadius: "8px",
            border: "none",
            marginBottom: "10px",
          }}
          onClick={() => navigate("/SignUp")}
        >
          User Sign Up
        </button>

        <button
          type="button"
          style={{
            width: "100%",
            background: "#17a2b8",
            color: "white",
            padding: "10px",
            borderRadius: "8px",
            border: "none",
            marginBottom: "10px",
          }}
          onClick={() => navigate("/AdminLogin")}
        >
          Admin Login
        </button>

        <button
          type="button"
          style={{
            width: "100%",
            background: "#6f42c1",
            color: "white",
            padding: "10px",
            borderRadius: "8px",
            border: "none",
          }}
          onClick={() => navigate("/AdminSignup")}
        >
          Admin Signup
        </button>
      </form>
    </div>
  );
};

export default Login;
