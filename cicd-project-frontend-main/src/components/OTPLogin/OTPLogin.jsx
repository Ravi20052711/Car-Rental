import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const OTPLogin = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const navigate = useNavigate();

  const sendOTP = async () => {
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage({ text: "Please enter a valid email address", type: "error" });
      return;
    }

    try {
      setLoading(true);
      setMessage({ text: "", type: "" });

      const res = await axios.post(
        "http://localhost:8181/api/auth/send-otp",
        { email }
      );

      setOtpSent(true);
      setMessage({ text: res.data.message, type: "success" });
      startResendCountdown();

    } catch (error) {
      setMessage({
        text: error.response?.data?.message || "Failed to send OTP.",
        type: "error"
      });
    } finally {
      setLoading(false);
    }
  };

const verifyOTP = async () => {
  if (!otp || otp.length !== 6) {
    setMessage({ text: "Enter a valid 6-digit OTP", type: "error" });
    return;
  }

  try {
    setLoading(true);

    const res = await axios.post(
      "http://localhost:8181/api/auth/verify-otp",
      { email, otp }
    );

    setMessage({ text: res.data.message, type: "success" });

    // Save token
    localStorage.setItem("authToken", res.data.token);

    // Save login flag
    localStorage.setItem("isLoggedIn", "true");

    // Navigate to dashboard
    navigate("/home");

  } catch (error) {
    setMessage({
      text: error.response?.data?.message || "Invalid OTP.",
      type: "error"
    });
  } finally {
    setLoading(false);
  }
};

  const startResendCountdown = () => {
    setResendDisabled(true);
    let timer = 60;

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setResendDisabled(false);
          return 60;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const resendOTP = async () => {
    if (resendDisabled) return;
    await sendOTP();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-lg space-y-8">

        <div className="text-center">
          <h2 className="text-3xl font-extrabold">OTP Authentication</h2>
          <p className="text-sm text-gray-600 mt-2">
            {otpSent
              ? "Enter the 6-digit OTP sent to your email."
              : "Enter your email to receive an OTP."}
          </p>
        </div>

        {message.text && (
          <div className={`p-3 rounded-md ${
            message.type === "error" ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
          }`}>
            {message.text}
          </div>
        )}

        {!otpSent ? (
          <>
            <input
              type="email"
              placeholder="Email address"
              className="w-full border px-3 py-3 rounded-md"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />

            <button
              onClick={sendOTP}
              disabled={loading}
              className="w-full py-3 bg-blue-600 text-white rounded-md disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </>
        ) : (
          <>
            <input
              type="text"
              maxLength="6"
              placeholder="6-digit OTP"
              className="w-full border px-3 py-3 rounded-md"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              disabled={loading}
            />

            <button
              onClick={verifyOTP}
              disabled={loading}
              className="w-full py-3 bg-blue-600 text-white rounded-md disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

            <p className="text-center text-sm">
              <button
                onClick={resendOTP}
                disabled={resendDisabled}
                className={`font-medium ${
                  resendDisabled ? "text-gray-400" : "text-blue-600"
                }`}
              >
                {resendDisabled ? `Resend OTP in ${countdown}s` : "Resend OTP"}
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default OTPLogin;
