import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../api/axios";

function Settings() {

  const { user, logout, updateUser } = useContext(AuthContext);
  const navigate = useNavigate();

  // =========================
  // STATE
  // =========================

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Profile Form
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
    expertise: "",
    experience: "",
    college: "",
    hourly_fee: "",
    about: "",
    profile_image: null,
  });

  // Password Form
  const [passwordData, setPasswordData] = useState({
    current_password: "",
    new_password: "",
    confirm_password: "",
  });

  // =========================
  // LOAD USER DATA
  // =========================

  useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    try {
      const res = await api.get("accounts/profile/");
      const data = res.data;

      setProfileData({
        name: data.full_name || data.username || "",
        email: data.email || "",
        phone: data.phone || "",
        expertise: data.expertise || "",
        experience: data.experience || "",
        college: data.college || "",
        hourly_fee: data.hourly_fee || "",
        about: data.about || "",
        profile_image: null,
      });

    } catch (err) {
      console.error("Error loading profile:", err);
      setError("Failed to load profile data");
    }
  };

  // =========================
  // HANDLE PROFILE CHANGE
  // =========================

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData({
      ...profileData,
      [name]: value,
    });
  };

  const handleImageChange = (e) => {
    setProfileData({
      ...profileData,
      profile_image: e.target.files[0],
    });
  };

  // =========================
  // HANDLE PASSWORD CHANGE
  // =========================

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData({
      ...passwordData,
      [name]: value,
    });
  };

  // =========================
  // UPDATE PROFILE
  // =========================

  const updateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const formData = new FormData();

      Object.keys(profileData).forEach((key) => {
        if (profileData[key] !== null && profileData[key] !== "") {
          formData.append(key, profileData[key]);
        }
      });

      const res = await api.patch("accounts/profile/update/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      // Update user in context
      if (updateUser) {
        updateUser({
          name: res.data.full_name || res.data.username,
          email: res.data.email,
        });
      }

      setMessage("✅ Profile updated successfully!");
      
      // Reload profile data
      loadUserProfile();

    } catch (err) {
      console.error("Update error:", err);
      setError(err.response?.data?.detail || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // CHANGE PASSWORD
  // =========================

  const changePassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    // Validate password
    if (passwordData.new_password !== passwordData.confirm_password) {
      setError("❌ New passwords do not match");
      setLoading(false);
      return;
    }

    if (passwordData.new_password.length < 8) {
      setError("❌ Password must be at least 8 characters");
      setLoading(false);
      return;
    }

    try {
      await api.post("accounts/change-password/", {
        current_password: passwordData.current_password,
        new_password: passwordData.new_password,
      });

      setMessage("✅ Password changed successfully!");
      
      setPasswordData({
        current_password: "",
        new_password: "",
        confirm_password: "",
      });

    } catch (err) {
      console.error("Password change error:", err);
      setError(err.response?.data?.detail || "Failed to change password");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // HANDLE LOGOUT
  // =========================

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      logout();
      navigate("/login");
    }
  };

  // =========================
  // UI
  // =========================

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">

      <div className="max-w-4xl mx-auto">

        {/* ========================= */}
        {/* HEADER */}
        {/* ========================= */}

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            ⚙️ Settings
          </h1>

          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </button>
        </div>

        {/* ========================= */}
        {/* MESSAGES */}
        {/* ========================= */}

        {message && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-6">
            {message}
          </div>
        )}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* ========================= */}
        {/* USER STATUS */}
        {/* ========================= */}

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-2xl">
              {user?.name?.[0] || user?.username?.[0] || "U"}
            </div>
            <div>
              <p className="font-bold text-lg">{user?.name || user?.username}</p>
              <p className="text-gray-600">{user?.email}</p>
              <p className="text-sm">
                Status:{" "}
                {user?.isRegistered ? (
                  <span className="text-green-600 font-semibold">✅ Registered</span>
                ) : (
                  <span className="text-yellow-600 font-semibold">⚠️ Not Registered</span>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* ========================= */}
        {/* PROFILE UPDATE */}
        {/* ========================= */}

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6">📝 Update Profile</h2>

          <form onSubmit={updateProfile}>

            {/* Profile Image */}
            <div className="mb-4">
              <label className="block font-semibold mb-2">Profile Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="border p-2 rounded w-full"
              />
            </div>

            {/* Name */}
            <div className="mb-4">
              <label className="block font-semibold mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                value={profileData.name}
                onChange={handleProfileChange}
                className="border p-3 rounded w-full"
                placeholder="Enter your full name"
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="block font-semibold mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={profileData.email}
                onChange={handleProfileChange}
                className="border p-3 rounded w-full"
                placeholder="Enter your email"
              />
            </div>

            {/* Phone */}
            <div className="mb-4">
              <label className="block font-semibold mb-2">Phone</label>
              <input
                type="text"
                name="phone"
                value={profileData.phone}
                onChange={handleProfileChange}
                className="border p-3 rounded w-full"
                placeholder="Enter your phone number"
              />
            </div>

            {/* Expertise (Mentor only) */}
            {user?.role === "mentor" && (
              <>
                <div className="mb-4">
                  <label className="block font-semibold mb-2">Expertise</label>
                  <input
                    type="text"
                    name="expertise"
                    value={profileData.expertise}
                    onChange={handleProfileChange}
                    className="border p-3 rounded w-full"
                    placeholder="e.g., Python, React, Django"
                  />
                </div>

                <div className="mb-4">
                  <label className="block font-semibold mb-2">Experience (Years)</label>
                  <input
                    type="number"
                    name="experience"
                    value={profileData.experience}
                    onChange={handleProfileChange}
                    className="border p-3 rounded w-full"
                    placeholder="Years of experience"
                  />
                </div>

                <div className="mb-4">
                  <label className="block font-semibold mb-2">College</label>
                  <input
                    type="text"
                    name="college"
                    value={profileData.college}
                    onChange={handleProfileChange}
                    className="border p-3 rounded w-full"
                    placeholder="Your college/university"
                  />
                </div>

                <div className="mb-4">
                  <label className="block font-semibold mb-2">Hourly Fee (₹)</label>
                  <input
                    type="number"
                    name="hourly_fee"
                    value={profileData.hourly_fee}
                    onChange={handleProfileChange}
                    className="border p-3 rounded w-full"
                    placeholder="Fee per hour"
                  />
                </div>

                <div className="mb-4">
                  <label className="block font-semibold mb-2">About</label>
                  <textarea
                    name="about"
                    value={profileData.about}
                    onChange={handleProfileChange}
                    rows="3"
                    className="border p-3 rounded w-full"
                    placeholder="Tell students about yourself..."
                  />
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold transition w-full"
            >
              {loading ? "Updating..." : "Update Profile"}
            </button>

          </form>
        </div>

        {/* ========================= */}
        {/* CHANGE PASSWORD */}
        {/* ========================= */}

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6">🔒 Change Password</h2>

          <form onSubmit={changePassword}>

            <div className="mb-4">
              <label className="block font-semibold mb-2">Current Password</label>
              <input
                type="password"
                name="current_password"
                value={passwordData.current_password}
                onChange={handlePasswordChange}
                className="border p-3 rounded w-full"
                placeholder="Enter current password"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block font-semibold mb-2">New Password</label>
              <input
                type="password"
                name="new_password"
                value={passwordData.new_password}
                onChange={handlePasswordChange}
                className="border p-3 rounded w-full"
                placeholder="Enter new password (min 8 characters)"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block font-semibold mb-2">Confirm New Password</label>
              <input
                type="password"
                name="confirm_password"
                value={passwordData.confirm_password}
                onChange={handlePasswordChange}
                className="border p-3 rounded w-full"
                placeholder="Confirm new password"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold transition w-full"
            >
              {loading ? "Changing..." : "Change Password"}
            </button>

          </form>
        </div>

        {/* ========================= */}
        {/* DANGER ZONE */}
        {/* ========================= */}

        <div className="bg-red-50 border-2 border-red-200 rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-red-600 mb-4">⚠️ Danger Zone</h2>
          
          <p className="text-gray-600 mb-4">
            Once you delete your account, there is no going back. Please be certain.
          </p>

          <button
            onClick={() => {
              if (window.confirm("Are you sure you want to delete your account? This action cannot be undone!")) {
                alert("Account deletion feature coming soon...");
              }
            }}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Delete Account
          </button>
        </div>

      </div>

    </div>
  );
}

export default Settings;