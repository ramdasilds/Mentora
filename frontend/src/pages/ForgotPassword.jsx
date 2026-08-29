import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import MentoraAnimatedBackground from "../components/MentoraAnimatedBackground";

function ForgotPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);

  // PASSWORD SHOW / HIDE
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // ==========================================
  // SEND OTP
  // ==========================================

  const handleSendOTP = async (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter your registered email.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post(
        "accounts/forgot-password/",
        {
          email: email.trim(),
        }
      );

      console.log("OTP Response:", response.data);

      alert(
        "OTP sent successfully 📩\n\nPlease check your email."
      );

      setStep(2);

    } catch (error) {
      console.log(
        "Forgot Password Error:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.detail ||
        "Unable to send OTP."
      );

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // VERIFY OTP
  // ==========================================

  const handleVerifyOTP = async (e) => {
    e.preventDefault();

    if (!otp) {
      alert("Please enter OTP.");
      return;
    }

    if (otp.length !== 6) {
      alert("OTP must be 6 digits.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post(
        "accounts/verify-otp/",
        {
          email: email.trim(),
          otp: otp.trim(),
        }
      );

      console.log(
        "OTP Verification:",
        response.data
      );

      alert("OTP verified successfully ✅");

      setStep(3);

    } catch (error) {
      console.log(
        "OTP Error:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.detail ||
        "Invalid OTP."
      );

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // RESET PASSWORD
  // ==========================================

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (!password) {
      alert("Please enter a new password.");
      return;
    }

    if (password.length < 8) {
      alert(
        "Password must be at least 8 characters."
      );
      return;
    }

    if (password !== confirmPassword) {
      alert(
        "Password and confirm password do not match."
      );
      return;
    }

    setLoading(true);

    try {
      const response = await api.post(
        "accounts/reset-password/",
        {
          email: email.trim(),
          otp: otp.trim(),
          password: password,
        }
      );

      console.log(
        "Password Reset:",
        response.data
      );

      alert(
        "Password reset successfully 🎉\n\nPlease login with your new password."
      );

      navigate("/login");

    } catch (error) {
      console.log(
        "Reset Password Error:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.detail ||
        "Unable to reset password."
      );

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // BACK
  // ==========================================

  const handleBack = () => {
    if (step === 2) {
      setStep(1);
    } else if (step === 3) {
      setStep(2);
    }
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* ======================================
          BACKGROUND
      ======================================= */}

      <MentoraAnimatedBackground />

      {/* ======================================
          OVERLAY
      ======================================= */}

      <div className="absolute inset-0 bg-blue-900/10 z-10" />

      {/* ======================================
          CONTENT
      ======================================= */}

      <div className="relative z-20 min-h-screen flex items-center justify-center px-4 py-8">

        <div className="w-full max-w-md">

          {/* ==================================
              CARD
          =================================== */}

          <div className="
            bg-white/95
            backdrop-blur-md
            rounded-2xl
            shadow-2xl
            border
            border-white
            p-6
            sm:p-8
          ">

            {/* =================================
                LOGO
            ================================== */}

            <div className="text-center mb-7">

              <div className="
                w-16
                h-16
                mx-auto
                rounded-full
                bg-blue-100
                flex
                items-center
                justify-center
                text-3xl
                shadow-sm
              ">
                🔐
              </div>

              <h2 className="
                text-2xl
                sm:text-3xl
                font-bold
                text-gray-800
                mt-4
              ">
                Forgot Password
              </h2>

              <p className="
                text-gray-500
                text-sm
                mt-2
              ">
                Reset your Mentorazone account password
              </p>

            </div>

            {/* =================================
                STEP INDICATOR
            ================================== */}

            <div className="flex items-center justify-center mb-7">

              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-bold ${
                  step >= 1
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                1
              </div>

              <div className="w-12 h-1 bg-gray-200">
                <div
                  className={`h-full ${
                    step >= 2
                      ? "bg-blue-600"
                      : "bg-gray-200"
                  }`}
                />
              </div>

              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-bold ${
                  step >= 2
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                2
              </div>

              <div className="w-12 h-1 bg-gray-200">
                <div
                  className={`h-full ${
                    step >= 3
                      ? "bg-blue-600"
                      : "bg-gray-200"
                  }`}
                />
              </div>

              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-bold ${
                  step >= 3
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                3
              </div>

            </div>

            {/* =================================
                STEP 1 - EMAIL
            ================================== */}

            {step === 1 && (

              <form onSubmit={handleSendOTP}>

                <label className="
                  block
                  text-sm
                  font-semibold
                  text-gray-700
                  mb-2
                ">
                  Registered Email
                </label>

                <input
                  type="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  className="
                    border
                    border-gray-300
                    p-3
                    rounded-lg
                    w-full
                    mb-5
                    outline-none
                    focus:ring-2
                    focus:ring-blue-500
                    focus:border-blue-500
                  "
                  required
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="
                    w-full
                    bg-blue-600
                    hover:bg-blue-700
                    text-white
                    py-3
                    rounded-lg
                    font-semibold
                    transition
                    disabled:bg-gray-400
                    disabled:cursor-not-allowed
                  "
                >
                  {loading
                    ? "Sending OTP..."
                    : "Send OTP"}
                </button>

              </form>

            )}

            {/* =================================
                STEP 2 - OTP
            ================================== */}

            {step === 2 && (

              <form onSubmit={handleVerifyOTP}>

                <div className="
                  bg-blue-50
                  border
                  border-blue-200
                  rounded-lg
                  p-3
                  mb-5
                  text-center
                  text-sm
                  text-blue-700
                ">
                  OTP sent to:
                  <br />

                  <strong>
                    {email}
                  </strong>
                </div>

                <label className="
                  block
                  text-sm
                  font-semibold
                  text-gray-700
                  mb-2
                ">
                  Enter 6-Digit OTP
                </label>

                <input
                  type="text"
                  inputMode="numeric"
                  maxLength="6"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) =>
                    setOtp(
                      e.target.value.replace(
                        /\D/g,
                        ""
                      )
                    )
                  }
                  className="
                    border
                    border-gray-300
                    p-3
                    rounded-lg
                    w-full
                    mb-5
                    text-center
                    text-xl
                    tracking-[0.5em]
                    font-bold
                    outline-none
                    focus:ring-2
                    focus:ring-blue-500
                  "
                  required
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="
                    w-full
                    bg-blue-600
                    hover:bg-blue-700
                    text-white
                    py-3
                    rounded-lg
                    font-semibold
                    transition
                    disabled:bg-gray-400
                  "
                >
                  {loading
                    ? "Verifying..."
                    : "Verify OTP"}
                </button>

                <button
                  type="button"
                  onClick={handleBack}
                  className="
                    w-full
                    mt-3
                    border
                    border-gray-300
                    text-gray-700
                    py-3
                    rounded-lg
                    font-semibold
                    hover:bg-gray-50
                    transition
                  "
                >
                  ← Change Email
                </button>

              </form>

            )}

            {/* =================================
                STEP 3 - NEW PASSWORD
            ================================== */}

            {step === 3 && (

              <form onSubmit={handleResetPassword}>

                <div className="
                  bg-green-50
                  border
                  border-green-200
                  rounded-lg
                  p-3
                  mb-5
                  text-center
                  text-sm
                  text-green-700
                ">
                  ✓ OTP verified successfully
                </div>

                {/* =================================
                    NEW PASSWORD
                ================================== */}

                <label className="
                  block
                  text-sm
                  font-semibold
                  text-gray-700
                  mb-2
                ">
                  New Password
                </label>

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  className="
                    border
                    border-gray-300
                    p-3
                    rounded-lg
                    w-full
                    outline-none
                    focus:ring-2
                    focus:ring-blue-500
                  "
                  required
                />

                {/* SHOW PASSWORD */}

                <label className="
                  flex
                  items-center
                  gap-2
                  mt-2
                  mb-4
                  text-sm
                  text-gray-600
                  cursor-pointer
                ">

                  <input
                    type="checkbox"
                    checked={showPassword}
                    onChange={(e) =>
                      setShowPassword(
                        e.target.checked
                      )
                    }
                    className="w-4 h-4"
                  />

                  Show password

                </label>

                <p className="
                  text-xs
                  text-gray-500
                  mb-4
                ">
                  Password must be at least 8 characters.
                </p>

                {/* =================================
                    CONFIRM PASSWORD
                ================================== */}

                <label className="
                  block
                  text-sm
                  font-semibold
                  text-gray-700
                  mb-2
                ">
                  Confirm Password
                </label>

                <input
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(
                      e.target.value
                    )
                  }
                  className="
                    border
                    border-gray-300
                    p-3
                    rounded-lg
                    w-full
                    outline-none
                    focus:ring-2
                    focus:ring-blue-500
                  "
                  required
                />

                {/* SHOW CONFIRM PASSWORD */}

                <label className="
                  flex
                  items-center
                  gap-2
                  mt-2
                  mb-5
                  text-sm
                  text-gray-600
                  cursor-pointer
                ">

                  <input
                    type="checkbox"
                    checked={showConfirmPassword}
                    onChange={(e) =>
                      setShowConfirmPassword(
                        e.target.checked
                      )
                    }
                    className="w-4 h-4"
                  />

                  Show confirm password

                </label>

                {/* RESET PASSWORD BUTTON */}

                <button
                  type="submit"
                  disabled={loading}
                  className="
                    w-full
                    bg-blue-600
                    hover:bg-blue-700
                    text-white
                    py-3
                    rounded-lg
                    font-semibold
                    transition
                    disabled:bg-gray-400
                  "
                >
                  {loading
                    ? "Resetting..."
                    : "Reset Password"}
                </button>

                {/* BACK BUTTON */}

                <button
                  type="button"
                  onClick={handleBack}
                  className="
                    w-full
                    mt-3
                    border
                    border-gray-300
                    text-gray-700
                    py-3
                    rounded-lg
                    font-semibold
                    hover:bg-gray-50
                  "
                >
                  ← Back
                </button>

              </form>

            )}

            {/* =================================
                LOGIN LINK
            ================================== */}

            <div className="text-center mt-6">

              <Link
                to="/login"
                className="
                  text-blue-600
                  font-semibold
                  hover:underline
                "
              >
                ← Back to Login
              </Link>

            </div>

          </div>

          {/* HOME */}

          <div className="text-center mt-5">

            <Link
              to="/"
              className="
                inline-block
                bg-white/90
                backdrop-blur-sm
                px-4
                py-2
                rounded-lg
                text-sm
                text-gray-700
                hover:text-blue-600
                transition
                shadow
              "
            >
              ← Back to Home
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ForgotPassword;