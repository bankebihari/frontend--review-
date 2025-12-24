import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { toast } from "react-toastify";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const sendOtp = async () => {
    if (!email) {
      toast.error("Email is required");
      return;
    }

    try {
      await api.post("/password/send-otp", { email });
      toast.success("OTP sent to your email");
      navigate("/reset-password", { state: { email } });
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to send OTP");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card col-md-4 mx-auto p-4 shadow-sm">
        <h4 className="text-center mb-3">Forgot Password</h4>

        <input
          className="form-control mb-2"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="btn btn-primary w-100" onClick={sendOtp}>
          Send OTP
        </button>
      </div>
    </div>
  );
}
