import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import api from "../api/axios";
import MentoraAnimatedBackground from "../components/MentoraAnimatedBackground";

function Register() {
  const navigate = useNavigate();
  const location = useLocation();

  const fromBooking = location.state?.fromBooking || false;

  // =========================
  // ALREADY LOGGED IN
  // =========================

  useEffect(() => {
    const token = localStorage.getItem("access");

    if (token) {
      navigate("/student-dashboard");
    }
  }, [navigate]);

  // =========================
  // FORM DATA
  // =========================

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    role: "student",

    // Mentor fields
    expertise: "",
    experience: "",
    college: "",
    hourly_fee: "",
    about: "",
    profile_image: null,
  });

  const [loading, setLoading] = useState(false);
  const [showUsername, setShowUsername] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // =========================
  // INPUT CHANGE
  // =========================

  const handleChange = (e) => {
  const { name, value } = e.target;

  // Expertise: maximum 20 words
  if (name === "expertise") {
    const words = value.trim().split(/\s+/).filter(Boolean);

    if (words.length > 5) {
      return;
    }
  }

  // About: maximum 7 words
  if (name === "about") {
    const words = value.trim().split(/\s+/).filter(Boolean);

    if (words.length > 7) {
      return;
    }
  }

  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};

  // =========================
  // IMAGE CHANGE
  // =========================

  const handleImageChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      profile_image: e.target.files[0],
    }));
  };

  // =========================
  // REGISTER
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.phone.length !== 10) {

      alert("Phone number must be exactly 10 digits.");

      return;
    }

    setLoading(true);

    try {
      const data = new FormData();

      // =========================
      // BASIC USER DETAILS
      // =========================

      data.append("first_name", formData.first_name);
      data.append("last_name", formData.last_name);
      data.append("username", formData.username);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append("password", formData.password);
      data.append("role", formData.role);

      // =========================
      // MENTOR DETAILS
      // =========================

      if (formData.role === "mentor") {
        data.append("expertise", formData.expertise);
        data.append("experience", formData.experience);
        data.append("college", formData.college);
        data.append("hourly_fee", formData.hourly_fee);
        data.append("about", formData.about);

        if (formData.profile_image) {
          data.append(
            "profile_image",
            formData.profile_image
          );
        }
      }

      // =========================
      // API
      // =========================

      const response = await api.post(
        "accounts/register/",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log(
        "Registration Success:",
        response.data
      );

      localStorage.setItem(
        "registered",
        "true"
      );

      alert(
        "Registration Successful 🎉\n\nPlease login to continue."
      );

      // =========================
      // LOGIN REDIRECT
      // =========================

      if (fromBooking) {
        navigate("/login", {
          state: {
            fromBooking: true,
            registered: true,
          },
        });
      } else {
        navigate("/login");
      }

    } catch (err) {
      console.log(
        "Registration Error:",
        err.response?.data || err
      );

      const errorMsg = err.response?.data;

      if (typeof errorMsg === "object") {
        const messages = Object.values(errorMsg)
          .flat()
          .join("\n");

        alert(
          messages || "Registration Failed"
        );
      } else {
        alert(
          JSON.stringify(
            err.response?.data ||
            "Registration Failed"
          )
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

      {/* =====================================
          MENTORA ANIMATED BACKGROUND
      ====================================== */}

      <MentoraAnimatedBackground />

      {/* =====================================
          DARK / WHITE OVERLAY
      ====================================== */}

      <div className="absolute inset-0 bg-blue-900/10 z-10"></div>
      {/* =====================================
          REGISTER CONTENT
      ====================================== */}

      <div className="relative z-20 min-h-screen flex items-center justify-center px-4 py-8 sm:px-6">

        <form
          onSubmit={handleSubmit}
          className="
            bg-white/95
            backdrop-blur-md
            p-5
            sm:p-7
            md:p-8
            rounded-2xl
            shadow-2xl
            border
            border-white
            w-full
            max-w-md
            max-h-[92vh]
            overflow-y-auto
          "
        >

          {/* =====================================
              LOGO
          ====================================== */}

          <div className="text-center mb-6">

            <div className="w-16 h-16 mx-auto rounded-full bg-blue-100 flex items-center justify-center text-3xl shadow-sm">
              🎓
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mt-4">
              Mentorazone Registration
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Start your learning journey with Mentorazone
            </p>

          </div>

          {/* =====================================
              BOOKING FLOW
          ====================================== */}

          {fromBooking && (
            <div className="bg-blue-50 border border-blue-200 text-blue-700 p-3 rounded-lg mb-5 text-center text-sm">
              📝 Register to complete your booking
            </div>
          )}

          {/* =====================================
              FIRST NAME
          ====================================== */}

          <input
            type="text"
            name="first_name"
            placeholder="First Name"
            value={formData.first_name}
            onChange={handleChange}
            className="border border-gray-300 p-3 rounded-lg w-full mb-4 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />

          {/* LAST NAME */}

          <input
            type="text"
            name="last_name"
            placeholder="Last Name"
            value={formData.last_name}
            onChange={handleChange}
            className="border border-gray-300 p-3 rounded-lg w-full mb-4 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />

          {/* USERNAME */}

<div className="mb-4">

  <input
    type={showUsername ? "text" : "password"}
    name="username"
    placeholder="Username"
    value={formData.username}
    onChange={handleChange}
    className="border border-gray-300 p-3 rounded-lg w-full outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
    required
  />

  <label className="flex items-center gap-2 mt-2 text-sm text-gray-600 cursor-pointer">
    <input
      type="checkbox"
      checked={showUsername}
      onChange={(e) => setShowUsername(e.target.checked)}
      className="w-4 h-4"
    />
    Show username
  </label>

</div>

          {/* EMAIL */}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="border border-gray-300 p-3 rounded-lg w-full mb-4 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />

          {/* PHONE */}

          <input
  type="tel"
  name="phone"
  placeholder="10 Digit Phone Number"
  value={formData.phone}
  onChange={(e) => {
    const value = e.target.value.replace(/\D/g, "");

    if (value.length <= 10) {
      setFormData((prev) => ({
        ...prev,
        phone: value,
      }));
    }
  }}
  className="border border-gray-300 p-3 rounded-lg w-full mb-4 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
  required
  maxLength={10}
  minLength={10}
  inputMode="numeric"
/>

          {/* PASSWORD */}

<div className="mb-4">

  <input
    type={showPassword ? "text" : "password"}
    name="password"
    placeholder="Password"
    value={formData.password}
    onChange={handleChange}
    className="border border-gray-300 p-3 rounded-lg w-full outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
    required
  />

  <label className="flex items-center gap-2 mt-2 text-sm text-gray-600 cursor-pointer">
    <input
      type="checkbox"
      checked={showPassword}
      onChange={(e) => setShowPassword(e.target.checked)}
      className="w-4 h-4"
    />
    Show password
  </label>

</div>

          {/* =====================================
              ROLE
          ====================================== */}

          <label className="font-semibold block mb-2 text-gray-700">
            Register As
          </label>

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="border border-gray-300 p-3 rounded-lg w-full mb-6 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="student">
              Student
            </option>

            <option value="mentor">
              Mentor
            </option>
          </select>

          {/* =====================================
              MENTOR DETAILS
          ====================================== */}

          {formData.role === "mentor" && (
            <div className="border-t border-gray-200 pt-6">

              <h3 className="text-lg sm:text-xl font-bold mb-5 text-gray-800">
                Mentor Details
              </h3>

              {/* PROFILE IMAGE */}

              <label className="font-semibold block mb-2 text-gray-700">
                Profile Image
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="
                  border
                  border-gray-300
                  p-3
                  rounded-lg
                  w-full
                  mb-4
                  text-sm
                  cursor-pointer
                "
                required
              />

              {/* EXPERTISE */}

              <input
  type="text"
  name="expertise"
  placeholder="Expertise e.g. Python, Django, React, Career Guidance"
  value={formData.expertise}
  onChange={handleChange}
  className="border border-gray-300 p-3 rounded-lg w-full outline-none focus:ring-2 focus:ring-blue-500"
  required
/>

<p className="text-xs text-gray-500 mb-4 text-right">
  {formData.expertise.trim()
    ? formData.expertise.trim().split(/\s+/).length
    : 0}/5 words
</p>

              {/* EXPERIENCE */}

              <input
                type="number"
                name="experience"
                placeholder="Experience in Years"
                value={formData.experience}
                onChange={handleChange}
                min="0"
                className="border border-gray-300 p-3 rounded-lg w-full mb-4 outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

              {/* COLLEGE */}

              <input
                type="text"
                name="college"
                placeholder="College / University"
                value={formData.college}
                onChange={handleChange}
                className="border border-gray-300 p-3 rounded-lg w-full mb-4 outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

              {/* MONTHLY FEE */}

              <input
                type="number"
                name="hourly_fee"
                placeholder="Hourly Fee ₹"
                value={formData.hourly_fee}
                onChange={handleChange}
                min="0"
                className="border border-gray-300 p-3 rounded-lg w-full mb-4 outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

              {/* ABOUT */}

              <textarea
  name="about"
  placeholder="Tell students about yourself..."
  value={formData.about}
  onChange={handleChange}
  rows="5"
  className="border border-gray-300 p-3 rounded-lg w-full resize-none outline-none focus:ring-2 focus:ring-blue-500"
  required
/>

<p className="text-xs text-gray-500 mb-4 text-right">
  {formData.about.trim()
    ? formData.about.trim().split(/\s+/).length
    : 0}/10 words
</p>

            </div>
          )}

          {/* =====================================
              REGISTER BUTTON
          ====================================== */}

          <button
            type="submit"
            disabled={loading}
            className="
              bg-blue-600
              hover:bg-blue-700
              active:bg-blue-800
              text-white
              w-full
              py-3
              rounded-lg
              font-semibold
              transition
              duration-300
              disabled:bg-gray-400
              disabled:cursor-not-allowed
              shadow-md
            "
          >
            {loading
              ? "Please Wait..."
              : "Create Mentorazone Account"}
          </button>

          {/* =====================================
              LOGIN LINK
          ====================================== */}

          <p className="text-center mt-5 text-sm text-gray-600">

            Already have an account?{" "}

            <Link
              to="/login"
              state={{
                fromBooking: fromBooking,
              }}
              className="text-blue-600 hover:text-blue-700 hover:underline font-semibold"
            >
              Login here
            </Link>

          </p>

          {/* HOME */}

          <div className="text-center mt-4">

            <Link
              to="/"
              className="text-sm text-gray-500 hover:text-blue-600 transition"
            >
              ← Back to Home
            </Link>

          </div>

        </form>

      </div>

    </div>
  );
}

export default Register;