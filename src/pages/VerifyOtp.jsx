import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
// import api from "../api/axios";
import { verifyOtp } from "../services/user";

function VerifyOtp() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;
  const password = location.state?.password;

  const [otp, setOtp] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await verifyOtp( {
        email,
        password,
        otp,
      });

      alert("Registration Successful");
      navigate("/login");

    } catch {
      alert("Invalid OTP");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="p-10 rounded-2xl w-100"
      >
        <h1 className="text-4xl mb-8 text-center text-cyan-400">
          Verify OTP
        </h1>

        <div className="space-y-5">

          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full p-4 rounded-xl border-2"
          />

          <button className="w-full bg-cyan-500 p-4 rounded-xl">
            Verify OTP
          </button>

        </div>
      </form>
    </div>
  );
}

export default VerifyOtp;