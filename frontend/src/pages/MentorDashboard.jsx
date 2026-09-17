import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";

function MentorDashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [mentor, setMentor] = useState(null);

  const [stats, setStats] = useState({
    total_bookings: 0,
    pending: 0,
    accepted: 0,
    rejected: 0,
    completed: 0,
  });

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // ==========================================
  // AVAILABILITY STATE
  // ==========================================

  const [available, setAvailable] = useState(false);
  const [availabilityLoading, setAvailabilityLoading] =
    useState(false);

  // ==========================================
  // EDIT PROFILE STATE
  // ==========================================

  const [editMode, setEditMode] = useState(false);
  const [savingProfile, setSavingProfile] =
    useState(false);

  const [editData, setEditData] = useState({
    expertise: "",
    experience: "",
    college: "",
    hourly_fee: "",
    about: "",
    profile_image: null,
  });

  // ==========================================
  // NOTIFICATION STATE
  // ==========================================

  const [newBookingCount, setNewBookingCount] = useState(0);
  const [showNotification, setShowNotification] =
    useState(false);

  // ==========================================
  // TRACK SEEN BOOKINGS
  // ==========================================

  const getSeenBookings = () => {
    try {
      return JSON.parse(
        localStorage.getItem(
          "mentor_seen_bookings"
        ) || "[]"
      );
    } catch {
      return [];
    }
  };

  const markBookingAsSeen = (bookingId) => {
    const seen = getSeenBookings();

    if (!seen.includes(bookingId)) {
      const updated = [...seen, bookingId];

      localStorage.setItem(
        "mentor_seen_bookings",
        JSON.stringify(updated)
      );
    }
  };

  // ==========================================
  // LOAD DATA
  // ==========================================

  useEffect(() => {
    loadMentor();
    loadDashboard();
    loadBookings();

    // Refresh every 15 seconds
    const interval = setInterval(() => {
      loadBookings();
      loadDashboard();
      loadMentor();
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = () => {
    if (
      window.confirm(
        "Are you sure you want to logout?"
      )
    ) {
      logout();
      navigate("/login");
    }
  };

  // ==========================================
  // LOAD OWN MENTOR PROFILE
  // ==========================================

  const loadMentor = async () => {
    try {
      const res = await api.get(
        "mentors/profile/"
      );

      const currentMentor = res.data;

      setMentor(currentMentor || null);

      setAvailable(
        Boolean(currentMentor?.available)
      );
    } catch (err) {
      console.log(
        "Mentor Profile Error:",
        err.response?.data || err
      );
    }
  };

  // ==========================================
  // START EDIT PROFILE
  // ==========================================

  const startEditProfile = () => {
    if (!mentor) return;

    setEditData({
      expertise: mentor.expertise || "",
      experience: mentor.experience || "",
      college: mentor.college || "",
      hourly_fee: mentor.hourly_fee || "",
      about: mentor.about || "",
      profile_image: null,
    });

    setEditMode(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ==========================================
  // HANDLE PROFILE INPUT
  // ==========================================

  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================
  // HANDLE PROFILE IMAGE
  // ==========================================

  const handleImageChange = (e) => {
    setEditData((prev) => ({
      ...prev,
      profile_image:
        e.target.files?.[0] || null,
    }));
  };

  // ==========================================
  // SAVE PROFILE
  // ==========================================

  const saveProfile = async () => {
    try {
      setSavingProfile(true);

      const formData = new FormData();

      formData.append(
        "expertise",
        editData.expertise
      );

      formData.append(
        "experience",
        editData.experience
      );

      formData.append(
        "college",
        editData.college
      );

      formData.append(
        "hourly_fee",
        editData.hourly_fee
      );

      formData.append(
        "about",
        editData.about
      );

      if (editData.profile_image) {
        formData.append(
          "profile_image",
          editData.profile_image
        );
      }

      await api.patch(
        "mentors/profile/",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      alert(
        "Profile updated successfully ✅"
      );

      setEditMode(false);

      await loadMentor();
    } catch (err) {
      console.log(
        "Profile Update Error:",
        err.response?.data || err
      );

      alert(
        err.response?.data?.detail ||
          "Profile update failed."
      );
    } finally {
      setSavingProfile(false);
    }
  };

  // ==========================================
  // TOGGLE AVAILABILITY
  // ==========================================

  const toggleAvailability = async () => {
    try {
      setAvailabilityLoading(true);

      const newAvailability = !available;

      const res = await api.patch(
        "mentors/availability/",
        {
          available: newAvailability,
        }
      );

      setAvailable(res.data.available);

      setMentor((prev) =>
        prev
          ? {
              ...prev,
              available:
                res.data.available,
            }
          : prev
      );

      alert(
        res.data.available
          ? "You are now Available 🟢"
          : "You are now Not Available 🔴"
      );
    } catch (err) {
      console.log(
        "Availability Error:",
        err.response?.data || err
      );

      alert(
        err.response?.data?.detail ||
          "Failed to update availability."
      );
    } finally {
      setAvailabilityLoading(false);
    }
  };

  // ==========================================
  // LOAD DASHBOARD
  // ==========================================

  const loadDashboard = async () => {
    try {
      const res = await api.get(
        "bookings/mentor/dashboard/"
      );

      setStats(res.data);
    } catch (err) {
      console.log(
        "Dashboard Error:",
        err.response?.data || err
      );
    }
  };

  // ==========================================
  // LOAD BOOKINGS
  // ==========================================

  const loadBookings = async () => {
    try {
      const res = await api.get(
        "bookings/mentor/"
      );

      console.log(
        "Mentor Bookings:",
        res.data
      );

      const bookingData = Array.isArray(
        res.data
      )
        ? res.data
        : [];

      setBookings(bookingData);

      // ========================================
      // FIND NEW PENDING BOOKINGS
      // ========================================

      const seenBookings =
        getSeenBookings();

      const newBookings =
        bookingData.filter(
          (booking) =>
            booking.status === "Pending" &&
            !seenBookings.includes(
              booking.id
            )
        );

      if (newBookings.length > 0) {
        setNewBookingCount(
          newBookings.length
        );

        setShowNotification(true);

        // Browser notification
        if (
          "Notification" in window &&
          Notification.permission ===
            "granted"
        ) {
          newBookings.forEach(
            (booking) => {
              new Notification(
                "🔔 New Booking Request",
                {
                  body:
                    `${
                      booking.student_name ||
                      "Student"
                    } booked ` +
                    `${
                      booking.service_name ||
                      "a mentoring session"
                    }\n` +
                    `📅 ${
                      booking.date || ""
                    }  🕐 ${
                      booking.time || ""
                    }`,
                  icon: "/favicon.ico",
                }
              );
            }
          );
        }
      } else {
        setNewBookingCount(0);
      }
    } catch (err) {
      console.log(
        "Bookings Error:",
        err.response?.data || err
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // ENABLE BROWSER NOTIFICATIONS
  // ==========================================

  const enableNotifications = async () => {
    if (!("Notification" in window)) {
      alert(
        "This browser does not support notifications."
      );
      return;
    }

    try {
      const permission =
        await Notification.requestPermission();

      if (permission === "granted") {
        alert(
          "🔔 Notifications enabled successfully!"
        );
      } else {
        alert(
          "⚠️ Please allow notifications from your browser."
        );
      }
    } catch (err) {
      console.log(
        "Notification Error:",
        err
      );
    }
  };

  // ==========================================
  // MARK ALL NEW BOOKINGS AS SEEN
  // ==========================================

  const markAllNotificationsSeen = () => {
    const pendingBookings =
      bookings.filter(
        (booking) =>
          booking.status === "Pending"
      );

    pendingBookings.forEach(
      (booking) => {
        markBookingAsSeen(booking.id);
      }
    );

    setNewBookingCount(0);
    setShowNotification(false);
  };

  // ==========================================
  // REFRESH DATA
  // ==========================================

  const refreshData = async () => {
    await Promise.all([
      loadMentor(),
      loadDashboard(),
      loadBookings(),
    ]);
  };

  // ==========================================
  // ACCEPT BOOKING
  // ==========================================

  const acceptBooking = async (id) => {
    try {
      await api.post(
        `bookings/${id}/accept/`
      );

      markBookingAsSeen(id);

      alert("Booking Accepted ✅");

      await refreshData();
    } catch (err) {
      console.log(
        "Accept Error:",
        err.response?.data
      );

      alert(
        err.response?.data?.message ||
          "Accept Failed"
      );
    }
  };

  // ==========================================
  // REJECT BOOKING
  // ==========================================

  const rejectBooking = async (id) => {
    try {
      await api.post(
        `bookings/${id}/reject/`
      );

      markBookingAsSeen(id);

      alert("Booking Rejected ❌");

      await refreshData();
    } catch (err) {
      console.log(
        "Reject Error:",
        err.response?.data
      );

      alert(
        err.response?.data?.message ||
          "Reject Failed"
      );
    }
  };

  // ==========================================
  // COMPLETE BOOKING
  // ==========================================

  const completeBooking = async (id) => {
    try {
      await api.post(
        `bookings/${id}/complete/`
      );

      alert("Booking Completed 🎉");

      await refreshData();
    } catch (err) {
      console.log(
        "Complete Error:",
        err.response?.data
      );

      alert(
        err.response?.data?.message ||
          "Complete Failed"
      );
    }
  };

  // ==========================================
  // WHATSAPP
  // ==========================================

  const openWhatsApp = (
    phone,
    studentName
  ) => {
    if (!phone) {
      alert(
        "Student WhatsApp number is not available."
      );
      return;
    }

    let cleanPhone = String(
      phone
    ).replace(/\D/g, "");

    if (cleanPhone.length === 10) {
      cleanPhone = "91" + cleanPhone;
    }

    const message = `Hello ${
      studentName || "Student"
    }, I am your Mentorazone mentor.`;

    const whatsappUrl =
      `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
        message
      )}`;

    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
        <div className="text-center">

          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto mb-4"></div>

          <h2 className="text-lg sm:text-xl font-semibold">
            Loading Mentor Dashboard...
          </h2>

        </div>
      </div>
    );
  }

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-gray-100 p-3 sm:p-6 md:p-8">

      {/* ======================================
          HEADER
      ====================================== */}

      <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-6 sm:mb-8">

        <div className="flex flex-col lg:flex-row items-stretch lg:items-start justify-between gap-6 min-w-0">
          {/* MENTOR PROFILE */}

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6 w-full min-w-0">

            <img
              src={
                mentor?.profile_image
                  ? mentor.profile_image.startsWith(
                      "http"
                    )
                    ? mentor.profile_image
                    : `https://mentora-backend-rl2k.onrender.com${mentor.profile_image}`
                  : "/mentor-placeholder.png"
              }
              alt={
                mentor?.name || "Mentor"
              }
              onError={(e) => {
                console.log(
                  "Mentor image failed:",
                  e.currentTarget.src
                );

                e.currentTarget.src =
                  "/mentor-placeholder.png";
              }}
              className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-blue-500 shadow-lg flex-shrink-0"
            />

            <div className="text-center sm:text-left">

              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                {mentor?.name ||
                  "Mentor Dashboard"}{" "}
                👨‍🏫
              </h1>

              <p className="text-gray-600 mt-2">
                {mentor?.expertise ||
                  "Mentor"}
              </p>

              {mentor && (
                <div className="mt-3 space-y-1 text-sm sm:text-base">

                  <p>
                    <strong>
                      Experience:
                    </strong>{" "}
                    {mentor.experience} Years
                  </p>

                  <p>
                    <strong>
                      College:
                    </strong>{" "}
                    {mentor.college ||
                      "N/A"}
                  </p>

                  <p>
                    <strong>
                      Hourly Fee:
                    </strong>{" "}
                    ₹
                    {mentor.hourly_fee ||
                      0}
                  </p>

                  {/* VERIFICATION */}

                  <p className="mt-2">
                    <strong>
                      Verification:
                    </strong>{" "}
                    {mentor.is_verified ? (
                      <span className="text-green-600 font-semibold">
                        ✅ Verified
                      </span>
                    ) : (
                      <span className="text-yellow-600 font-semibold">
                        ⏳ Pending Verification
                      </span>
                    )}
                  </p>

                  {/* AVAILABILITY */}

                  <p>
                    <strong>
                      Availability:
                    </strong>{" "}
                    {available ? (
                      <span className="text-green-600 font-semibold">
                        🟢 Available
                      </span>
                    ) : (
                      <span className="text-red-600 font-semibold">
                        🔴 Not Available
                      </span>
                    )}
                  </p>

                </div>
              )}

              {/* PROFILE BUTTONS */}

              <div className="flex flex-col sm:flex-row gap-3 mt-5">

                <button
                  onClick={
                    startEditProfile
                  }
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold transition shadow-md"
                >
                  ✏️ Edit Profile
                </button>

                <button
                  onClick={
                    toggleAvailability
                  }
                  disabled={
                    availabilityLoading
                  }
                  className={`px-5 py-2.5 rounded-lg font-semibold text-white transition shadow-md ${
                    available
                      ? "bg-green-600 hover:bg-green-700"
                      : "bg-gray-600 hover:bg-gray-700"
                  } ${
                    availabilityLoading
                      ? "opacity-60 cursor-not-allowed"
                      : ""
                  }`}
                >
                  {availabilityLoading
                    ? "Updating..."
                    : available
                    ? "🟢 Available ON"
                    : "🔴 Available OFF"}
                </button>

              </div>

            </div>

          </div>

          {/* RIGHT HEADER */}

          <div className="flex flex-col items-center sm:items-end gap-3 w-full lg:w-auto">

            {/* NOTIFICATION BUTTON */}

            <div className="relative w-full sm:w-auto">

              <button
                onClick={() => {
                  setShowNotification(
                    !showNotification
                  );
                }}
                className="relative w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold shadow-md transition"
              >
                🔔 Notifications

                {newBookingCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold min-w-[24px] h-6 px-1 rounded-full flex items-center justify-center">
                    {newBookingCount}
                  </span>
                )}
              </button>

              {/* NOTIFICATION DROPDOWN */}

              {showNotification && (
                <div className="absolute z-50 top-full mt-2 left-1/2 -translate-x-1/2 sm:left-auto sm:right-0 sm:translate-x-0 w-[calc(100w-2rem)] sm:w-80 max-w-sm bg-white rounded-xl shadow-2xl border p-4 overflow-hidden">

                  <div className="flex justify-between items-center mb-3">

                    <h3 className="font-bold text-lg">
                      🔔 Notifications
                    </h3>

                    <button
                      onClick={() =>
                        setShowNotification(
                          false
                        )
                      }
                      className="text-gray-500 hover:text-black"
                    >
                      ✕
                    </button>

                  </div>

                  {bookings.filter(
                    (booking) =>
                      booking.status ===
                        "Pending" &&
                      !getSeenBookings().includes(
                        booking.id
                      )
                  ).length === 0 ? (
                    <p className="text-gray-500 text-sm py-3">
                      No new booking
                      notifications.
                    </p>
                  ) : (
                    <div className="space-y-3 max-h-80 overflow-y-auto">

                      {bookings
                        .filter(
                          (booking) =>
                            booking.status ===
                              "Pending" &&
                            !getSeenBookings().includes(
                              booking.id
                            )
                        )
                        .map((booking) => (
                          <div
                            key={booking.id}
                            className="bg-yellow-50 border border-yellow-300 rounded-lg p-3 min-w-0 overflow-hidden break-words"
                          >

                            <p className="font-bold text-yellow-800">
                              🔔 New Booking
                            </p>

                            <p className="font-semibold mt-1 break-words whitespace-normal">
                              👨‍🎓{" "}
                              {booking.student_name ||
                                "Student"}
                            </p>

                            <p className="text-sm text-gray-700 break-words whitespace-normal">
                              📚{" "}
                              {booking.service_name ||
                                "Mentor Session"}
                            </p>

                            <p className="text-sm text-gray-700 break-words whitespace-normal">
                              📅{" "}
                              {booking.date ||
                                "N/A"}
                            </p>

                            <p className="text-sm text-gray-700 break-words whitespace-normal">
                              🕐{" "}
                              {booking.time ||
                                "N/A"}
                            </p>

                            {booking.message && (
                              <p className="text-sm text-gray-600 mt-1 break-words whitespace-normal">
                                💬{" "}
                                {booking.message}
                              </p>
                            )}

                          </div>
                        ))}

                    </div>
                  )}

                  <button
                    onClick={
                      markAllNotificationsSeen
                    }
                    className="w-full mt-4 bg-gray-700 hover:bg-gray-800 text-white py-2 rounded-lg text-sm font-semibold"
                  >
                    Mark Notifications Read
                  </button>

                </div>
              )}

            </div>

            {/* ENABLE BROWSER NOTIFICATION */}

            {"Notification" in window &&
              Notification.permission !==
                "granted" && (
                <button
                  onClick={
                    enableNotifications
                  }
                  className="text-sm bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                >
                  🔔 Enable Browser
                  Notifications
                </button>
              )}

            {/* LOGOUT */}

            <button
              onClick={handleLogout}
              className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-lg font-semibold transition shadow-md"
            >
              Logout
            </button>

            <span className="text-sm text-gray-500 text-center sm:text-right">
              Logged in as{" "}
              {user?.name ||
                user?.username}
            </span>

          </div>

        </div>

        <p className="text-gray-600 mt-5 text-sm sm:text-base text-center sm:text-left">
          Manage your students and mentoring
          sessions.
        </p>

      </div>

      {/* ======================================
          EDIT PROFILE
      ====================================== */}

      {editMode && (
        <div className="bg-white rounded-xl shadow-lg p-5 sm:p-6 mb-6">

          <div className="flex items-center justify-between gap-4 mb-5">

            <h2 className="text-xl sm:text-2xl font-bold">
              ✏️ Edit Mentor Profile
            </h2>

            <button
              onClick={() =>
                setEditMode(false)
              }
              className="text-gray-500 hover:text-red-600 text-xl"
            >
              ✕
            </button>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* EXPERTISE */}

            <div>
              <label className="block font-semibold mb-1">
                Expertise
              </label>

              <input
                type="text"
                name="expertise"
                value={
                  editData.expertise
                }
                onChange={
                  handleEditChange
                }
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g. Python, Django"
              />
            </div>

            {/* EXPERIENCE */}

            <div>
              <label className="block font-semibold mb-1">
                Experience
              </label>

              <input
                type="number"
                name="experience"
                value={
                  editData.experience
                }
                onChange={
                  handleEditChange
                }
                min="0"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Years"
              />
            </div>

            {/* COLLEGE */}

            <div>
              <label className="block font-semibold mb-1">
                College
              </label>

              <input
                type="text"
                name="college"
                value={
                  editData.college
                }
                onChange={
                  handleEditChange
                }
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="College / University"
              />
            </div>

            {/* HOURLY FEE */}

            <div>
              <label className="block font-semibold mb-1">
                Hourly Fee
              </label>

              <input
                type="number"
                name="hourly_fee"
                value={
                  editData.hourly_fee
                }
                onChange={
                  handleEditChange
                }
                min="0"
                step="0.01"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="₹ Hourly Fee"
              />
            </div>

            {/* ABOUT */}

            <div className="md:col-span-2">

              <label className="block font-semibold mb-1">
                About
              </label>

              <textarea
                name="about"
                value={
                  editData.about
                }
                onChange={
                  handleEditChange
                }
                rows="5"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Tell students about yourself..."
              />

            </div>

            {/* PROFILE IMAGE */}

            <div className="md:col-span-2">

              <label className="block font-semibold mb-1">
                Profile Image
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={
                  handleImageChange
                }
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-white"
              />

              <p className="text-xs text-gray-500 mt-1">
                Upload a new profile image
                only if you want to change
                the current image.
              </p>

            </div>

          </div>

          {/* EDIT ACTIONS */}

          <div className="flex flex-col sm:flex-row gap-3 mt-6">

            <button
              onClick={saveProfile}
              disabled={savingProfile}
              className={`w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-lg font-semibold transition ${
                savingProfile
                  ? "opacity-60 cursor-not-allowed"
                  : ""
              }`}
            >
              {savingProfile
                ? "Saving..."
                : "💾 Save Profile"}
            </button>

            <button
              onClick={() =>
                setEditMode(false)
              }
              disabled={savingProfile}
              className="w-full sm:w-auto bg-gray-500 hover:bg-gray-600 text-white px-6 py-2.5 rounded-lg font-semibold transition"
            >
              Cancel
            </button>

          </div>

          {/* ADMIN CONTROL NOTICE */}

          <div className="mt-5 bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
            🔒 <strong>Admin Controlled:</strong>{" "}
            Verification and Founder status
            cannot be changed from the mentor
            dashboard.
          </div>

        </div>
      )}

      {/* ======================================
          NEW BOOKING ALERT
      ====================================== */}

      {newBookingCount > 0 && (
        <div className="bg-yellow-100 border-2 border-yellow-400 rounded-xl p-5 mb-6 shadow-md">

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">

            <div>

              <h2 className="text-xl font-bold text-yellow-800">
                🔔 New Booking Request!
              </h2>

              <p className="text-yellow-700 mt-1">
                You have{" "}
                <strong>
                  {newBookingCount}
                </strong>{" "}
                new student booking
                {newBookingCount > 1
                  ? "s"
                  : ""}.
              </p>

            </div>

            <button
              onClick={() => {
                setShowNotification(
                  true
                );

                window.scrollTo({
                  top:
                    document.body
                      .scrollHeight,
                  behavior: "smooth",
                });
              }}
              className="bg-yellow-600 hover:bg-yellow-700 text-white px-5 py-2 rounded-lg font-semibold"
            >
              View Booking
            </button>

          </div>

        </div>
      )}

      {/* ======================================
          STATS
      ====================================== */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5 mb-6 sm:mb-10">

        <div className="bg-white p-5 sm:p-6 rounded-xl shadow">
          <p className="text-gray-500">
            Total Bookings
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {stats.total_bookings}
          </h2>
        </div>

        <div className="bg-yellow-50 p-5 sm:p-6 rounded-xl shadow">
          <p className="text-gray-500">
            Pending
          </p>

          <h2 className="text-3xl font-bold mt-2 text-yellow-600">
            {stats.pending}
          </h2>
        </div>

        <div className="bg-blue-50 p-5 sm:p-6 rounded-xl shadow">
          <p className="text-gray-500">
            Accepted
          </p>

          <h2 className="text-3xl font-bold mt-2 text-blue-600">
            {stats.accepted}
          </h2>
        </div>

        <div className="bg-red-50 p-5 sm:p-6 rounded-xl shadow">
          <p className="text-gray-500">
            Rejected
          </p>

          <h2 className="text-3xl font-bold mt-2 text-red-600">
            {stats.rejected}
          </h2>
        </div>

        <div className="bg-green-50 p-5 sm:p-6 rounded-xl shadow">
          <p className="text-gray-500">
            Completed
          </p>

          <h2 className="text-3xl font-bold mt-2 text-green-600">
            {stats.completed}
          </h2>
        </div>

      </div>

      {/* ======================================
          BOOKINGS
      ====================================== */}

      <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">

        <h2 className="text-xl sm:text-2xl font-bold mb-5 sm:mb-6">
          Student Bookings
        </h2>

        {bookings.length === 0 ? (

          <div className="bg-gray-100 p-6 sm:p-8 rounded-lg text-center">

            <p className="text-gray-500 text-base sm:text-lg">
              No bookings yet.
            </p>

          </div>

        ) : (

          <div className="space-y-5">

            {bookings.map((booking) => {

              const isNewBooking =
                booking.status ===
                  "Pending" &&
                !getSeenBookings().includes(
                  booking.id
                );

              return (

                <div
                  key={booking.id}
                  className={`rounded-xl p-4 sm:p-5 transition ${
                    isNewBooking
                      ? "border-2 border-yellow-400 bg-yellow-50 shadow-lg"
                      : "border hover:shadow-md"
                  }`}
                >

                  {/* NEW BADGE */}

                  {isNewBooking && (
                    <div className="mb-4">

                      <span className="inline-flex items-center gap-2 bg-red-600 text-white px-4 py-1.5 rounded-full text-sm font-bold animate-pulse">
                        🔔 NEW BOOKING
                      </span>

                    </div>
                  )}

                  <div className="flex flex-col lg:flex-row justify-between gap-5">

                    {/* BOOKING DETAILS */}

                    <div className="min-w-0">

                      <h3 className="text-lg sm:text-xl font-bold break-words">
                        👨‍🎓 Student:{" "}
                        {booking.student_name ||
                          booking.student ||
                          "N/A"}
                      </h3>

                      <p className="text-gray-700 mt-2 font-medium">
                        📚 Service:{" "}
                        {booking.service_name ||
                          "Mentor Session"}
                      </p>

                      <p className="text-gray-600 mt-2 break-words">
                        📅 Date:{" "}
                        {booking.date ||
                          "N/A"}
                      </p>

                      <p className="text-gray-600">
                        🕐 Time:{" "}
                        {booking.time ||
                          "N/A"}
                      </p>

                      <p className="text-gray-600 mt-2 break-words">
                        💬{" "}
                        {booking.message ||
                          "No message"}
                      </p>

                      {booking.student_phone && (
                        <p className="text-gray-600 mt-2">
                          📱 WhatsApp:{" "}
                          {booking.student_phone}
                        </p>
                      )}

                    </div>

                    {/* STATUS */}

                    <div className="flex-shrink-0">

                      <span
                        className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
                          booking.status ===
                          "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : booking.status ===
                              "Accepted"
                            ? "bg-blue-100 text-blue-700"
                            : booking.status ===
                              "Completed"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {booking.status}
                      </span>

                    </div>

                  </div>

                  {/* ACTION BUTTONS */}

                  <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-5">

                    {/* PENDING */}

                    {booking.status ===
                      "Pending" && (
                      <>

                        <button
                          onClick={() =>
                            acceptBooking(
                              booking.id
                            )
                          }
                          className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg transition font-semibold"
                        >
                          Accept
                        </button>

                        <button
                          onClick={() =>
                            rejectBooking(
                              booking.id
                            )
                          }
                          className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg transition font-semibold"
                        >
                          Reject
                        </button>

                      </>
                    )}

                    {/* ACCEPTED */}

                    {booking.status ===
                      "Accepted" && (
                      <>

                        <button
                          onClick={() =>
                            openWhatsApp(
                              booking.student_phone,
                              booking.student_name ||
                                booking.student
                            )
                          }
                          className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-lg transition font-semibold"
                        >
                          💬 WhatsApp Student
                        </button>

                        <button
                          onClick={() =>
                            completeBooking(
                              booking.id
                            )
                          }
                          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg transition font-semibold"
                        >
                          Complete Session
                        </button>

                      </>
                    )}

                    {/* REJECTED */}

                    {booking.status ===
                      "Rejected" && (
                      <span className="text-red-600 font-medium py-2">
                        Booking Rejected
                      </span>
                    )}

                    {/* COMPLETED */}

                    {booking.status ===
                      "Completed" && (
                      <>

                        <span className="text-green-600 font-medium py-2">
                          Session Completed ✓
                        </span>

                        {booking.student_phone && (
                          <button
                            onClick={() =>
                              openWhatsApp(
                                booking.student_phone,
                                booking.student_name ||
                                  booking.student
                              )
                            }
                            className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-lg transition font-semibold"
                          >
                            💬 WhatsApp Student
                          </button>
                        )}

                      </>
                    )}

                  </div>

                </div>
              );
            })}

          </div>
        )}

      </div>

    </div>
  );
}

export default MentorDashboard;