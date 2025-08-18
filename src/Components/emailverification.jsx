import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function VerifyEmailPage() {
  const [otp, setOtp] = useState(["", "", "", ""]);

  const handleChange = (e, index) => {
    const value = e.target.value.replace(/[^0-9]/g, ""); // Only digits
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 3) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("OTP Submitted: " + otp.join(""));
  };

  return (
    <div className="container d-flex align-items-center justify-content-center vh-100">
      <div className="card shadow p-4 text-center" style={{ maxWidth: "400px", width: "100%" }}>
        <h5 className="fw-bold">Verify your email address</h5>
        <p>
          We sent you a 4 digit code to verify your email address <br />
          <strong>(prointy@gmail.com)</strong>
        </p>
        <form onSubmit={handleSubmit}>
          <div className="d-flex justify-content-center gap-2 mb-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleChange(e, index)}
                className="form-control text-center"
                style={{ width: "50px", fontSize: "20px" }}
              />
            ))}
          </div>
          <p className="mb-1">
            Didn’t get the code? <a href="#">Resend</a>
          </p>
          <p className="text-danger">Expires in 01:00</p>
          <button type="submit" className="btn btn-warning w-100 fw-bold">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

