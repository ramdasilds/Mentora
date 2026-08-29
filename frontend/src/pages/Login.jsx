import { useState, useContext, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import MentoraAnimatedBackground from "../components/MentoraAnimatedBackground";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useContext(AuthContext);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // SHOW / HIDE
  const [showUsername, setShowUsername] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // =========================
  // BOOKING INFORMATION
  // =========================

  const fromBooking =
    location.state?.fromBooking || false;

  const mentorId =
    location.state?.mentorId || null;

  // =========================
  // ALREADY LOGGED-IN USER
  // =========================

  useEffect(() => {
    const checkUser = async () => {
      const token = localStorage.getItem("access");

      if (!token) {
        return;
      }

      try {
        const profile = await api.get(
          "accounts/profile/",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        console.log(
          "Already Logged User:",
          profile.data
        );

        // =========================
        // BOOKING REDIRECT
        // =========================

        if (fromBooking && mentorId) {
          navigate(`/booking/${mentorId}`, {
            replace: true,
          });

          return;
        }

        // =========================
        // ROLE REDIRECT
        // =========================

        if (profile.data.role === "admin") {
          navigate("/admin-dashboard", {
            replace: true,
          });
        } else if (profile.data.role === "mentor") {
          navigate("/mentor-dashboard", {
            replace: true,
          });
        } else if (profile.data.role === "student") {
          navigate("/student-dashboard", {
            replace: true,
          });
        }

      } catch (error) {
        console.log(
          "Profile Error:",
          error.response?.data || error
        );

        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("userData");
      }
    };

    checkUser();
  }, [navigate, fromBooking, mentorId]);

  // =========================
  // LOGIN
  // =========================

  const submit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      console.log("🔥 LOGIN REQUEST → /token/");

      // =========================
      // GET TOKEN
      // =========================

      const res = await api.post(
        "/token/",
        {
          username,
          password,
        }
      );

      console.log(
        "Login Response:",
        res.data
      );

      // =========================
      // SAVE TOKEN
      // =========================

      localStorage.setItem(
        "access",
        res.data.access
      );

      localStorage.setItem(
        "refresh",
        res.data.refresh
      );

      // =========================
      // AXIOS TOKEN
      // =========================

      api.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${res.data.access}`;

      // =========================
      // GET PROFILE
      // =========================

      const profile = await api.get(
        "accounts/profile/",
        {
          headers: {
            Authorization:
              `Bearer ${res.data.access}`,
          },
        }
      );

      console.log(
        "Logged in User:",
        profile.data
      );

      console.log(
        "USER ROLE:",
        profile.data.role
      );

      // =========================
      // USER DATA
      // =========================

      const userData = {
        id: profile.data.id,

        username:
          profile.data.username,

        email:
          profile.data.email,

        name:
          profile.data.full_name ||
          profile.data.username,

        role:
          profile.data.role,

        isRegistered: true,
      };

      // =========================
      // SAVE USER
      // =========================

      localStorage.setItem(
        "userData",
        JSON.stringify(userData)
      );

      // =========================
      // AUTH CONTEXT
      // =========================

      login(
        res.data.access,
        res.data.refresh,
        userData
      );

      // =========================
      // BOOKING REDIRECT
      // =========================

      if (fromBooking && mentorId) {
        alert("Login Successful ✅");

        navigate(`/booking/${mentorId}`);

        return;
      }

      // =========================
      // ROLE REDIRECT
      // =========================

      if (profile.data.role === "admin") {
        alert("Admin Login Successful ✅");

        navigate("/admin-dashboard");

      } else if (profile.data.role === "mentor") {
        alert("Mentor Login Successful ✅");

        navigate("/mentor-dashboard");

      } else if (profile.data.role === "student") {
        alert("Student Login Successful ✅");

        navigate("/student-dashboard");

      } else {
        alert(
          "User role not found: " +
          profile.data.role
        );

        navigate("/");
      }

    } catch (err) {
      console.log(
        "Login Error:",
        err.response?.data || err
      );

      if (err.response?.status === 401) {
        alert(
          "Invalid username or password"
        );
      } else {
        alert(
          err.response?.data?.detail ||
          "Login failed. Please try again."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  // =========================
  // UI
  // =========================

  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* =================================
          MENTORA BACKGROUND
      ================================= */}

      <MentoraAnimatedBackground />

      {/* =================================
          LOGIN CONTENT
      ================================= */}

      <div className="relative z-20 min-h-screen flex items-center justify-center px-4 py-8 sm:px-6">

        <div className="w-full max-w-md">

          {/* LOGIN CARD */}

          <form
            onSubmit={submit}
            className="bg-white/95 backdrop-blur-md shadow-2xl rounded-2xl p-5 sm:p-7 md:p-8 border border-white/40"
          >

            {/* LOGO / TITLE */}

            <div className="text-center mb-6">

              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl sm:text-3xl shadow">
                🎓
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
                Mentorazone Login
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                Login to continue your journey
              </p>

            </div>

            {/* BOOKING MESSAGE */}

            {fromBooking && (
              <div className="bg-blue-50 border border-blue-200 text-blue-700 p-3 sm:p-4 rounded-lg mb-5 text-center text-sm">
                ⏳ Please login to continue
                your booking.
              </div>
            )}

            {/* USERNAME */}

            <div className="mb-4">

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Username
              </label>

              <input
                type={
                  showUsername
                    ? "text"
                    : "password"
                }
                placeholder="Enter your username"
                value={username}
                onChange={(e) =>
                  setUsername(e.target.value)
                }
                className="border border-gray-300 p-3 sm:p-3.5 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                required
                autoComplete="username"
              />

              <label className="flex items-center gap-2 mt-2 text-sm text-gray-600 cursor-pointer">

                <input
                  type="checkbox"
                  checked={showUsername}
                  onChange={(e) =>
                    setShowUsername(
                      e.target.checked
                    )
                  }
                  className="w-4 h-4 cursor-pointer"
                />

                Show username

              </label>

            </div>

            {/* PASSWORD */}

            <div className="mb-6">

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Enter your password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                className="border border-gray-300 p-3 sm:p-3.5 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                required
                autoComplete="current-password"
              />

              <label className="flex items-center gap-2 mt-2 text-sm text-gray-600 cursor-pointer">

                <input
                  type="checkbox"
                  checked={showPassword}
                  onChange={(e) =>
                    setShowPassword(
                      e.target.checked
                    )
                  }
                  className="w-4 h-4 cursor-pointer"
                />

                Show password

              </label>

            </div>

            {/* FORGOT PASSWORD */}

            <div className="text-right -mt-3 mb-5">

              <Link
                to="/forgot-password"
                className="text-sm text-blue-600 font-semibold hover:underline"
              >
                Forgot Password?
              </Link>

            </div>

            {/* LOGIN BUTTON */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white py-3 sm:py-3.5 rounded-lg font-semibold transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed shadow-lg"
            >
              {loading
                ? "Logging in..."
                : "Login"}
            </button>

            {/* REGISTER */}

            <p className="text-center mt-5 text-sm text-gray-600">

              Don't have an account?{" "}

              <Link
                to="/register"
                state={{
                  fromBooking: fromBooking,
                  mentorId: mentorId,
                }}
                className="text-blue-600 font-semibold hover:text-blue-700 hover:underline"
              >
                Register here
              </Link>

            </p>

          </form>

          {/* HOME */}

          <div className="text-center mt-5">

            <Link
              to="/"
              className="inline-block bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg text-sm text-gray-700 hover:text-blue-600 transition shadow"
            >
              ← Back to Home
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;