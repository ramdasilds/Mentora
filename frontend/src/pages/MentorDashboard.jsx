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

  // =========================
  // LOAD DATA
  // =========================

  useEffect(() => {
    loadMentor();
    loadDashboard();
    loadBookings();
  }, []);

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      logout();
      navigate("/login");
    }
  };

  // =========================
  // LOAD MENTOR PROFILE
  // =========================

  const loadMentor = async () => {
    try {
      const [mentorResponse, profileResponse] =
        await Promise.all([
          api.get("mentors/"),
          api.get("accounts/profile/"),
        ]);

      const currentUserId = profileResponse.data.id;

      const currentMentor = mentorResponse.data.find(
        (item) => item.user === currentUserId
      );

      setMentor(currentMentor || null);
    } catch (err) {
      console.log(
        "Mentor Profile Error:",
        err.response?.data || err
      );
    }
  };

  // =========================
  // LOAD MENTOR DASHBOARD
  // =========================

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

  // =========================
  // LOAD BOOKINGS
  // =========================

  const loadBookings = async () => {
    try {
      const res = await api.get(
        "bookings/mentor/"
      );

      console.log("Mentor Bookings:", res.data);

      setBookings(res.data);
    } catch (err) {
      console.log(
        "Bookings Error:",
        err.response?.data || err
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // REFRESH DATA
  // =========================

  const refreshData = async () => {
    await Promise.all([
      loadDashboard(),
      loadBookings(),
    ]);
  };

  // =========================
  // ACCEPT BOOKING
  // =========================

  const acceptBooking = async (id) => {
    try {
      await api.post(
        `bookings/${id}/accept/`
      );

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

  // =========================
  // REJECT BOOKING
  // =========================

  const rejectBooking = async (id) => {
    try {
      await api.post(
        `bookings/${id}/reject/`
      );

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

  // =========================
  // COMPLETE BOOKING
  // =========================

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

  // =========================
  // WHATSAPP CHAT
  // =========================

  const openWhatsApp = (phone, studentName) => {
    if (!phone) {
      alert(
        "Student WhatsApp number is not available."
      );
      return;
    }

    // Remove spaces, +, -, brackets etc.
    let cleanPhone = String(phone).replace(
      /\D/g,
      ""
    );

    // India number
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

  // =========================
  // LOADING
  // =========================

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

  // =========================
  // UI
  // =========================

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 md:p-8">

      {/* ========================= */}
      {/* HEADER */}
      {/* ========================= */}

      <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-6 sm:mb-8">

        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-6">

          {/* MENTOR PROFILE */}

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6 w-full">

            <img
              src={
                mentor?.profile_image ||
                "https://via.placeholder.com/150"
              }
              alt={mentor?.name || "Mentor"}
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
                    {mentor.college || "N/A"}
                  </p>

                  <p>
                    <strong>
                      Hourly Fee:
                    </strong>{" "}
                    ₹{mentor.hourly_fee || 0}
                  </p>

                </div>
              )}

            </div>

          </div>

          {/* LOGOUT */}

          <div className="flex flex-col items-center sm:items-end gap-2 w-full lg:w-auto">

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
          Manage your students and mentoring sessions.
        </p>

      </div>

      {/* ========================= */}
      {/* STATS */}
      {/* ========================= */}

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

      {/* ========================= */}
      {/* BOOKINGS */}
      {/* ========================= */}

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

            {bookings.map((booking) => (

              <div
                key={booking.id}
                className="border rounded-xl p-4 sm:p-5 hover:shadow-md transition"
              >

                <div className="flex flex-col lg:flex-row justify-between gap-5">

                  {/* BOOKING DETAILS */}

                  <div className="min-w-0">

                    <h3 className="text-lg sm:text-xl font-bold break-words">
                      Student:{" "}
                      {booking.student_name ||
                        booking.student ||
                        "N/A"}
                    </h3>

                    <p className="text-gray-700 mt-2 font-medium">
                      Service:{" "}
                      {booking.service_name ||
                        "Mentor Session"}
                    </p>

                    <p className="text-gray-600 mt-2 break-words">
                      📅 Date:{" "}
                      {booking.date || "N/A"}
                    </p>

                    <p className="text-gray-600">
                      🕐 Time:{" "}
                      {booking.time || "N/A"}
                    </p>

                    <p className="text-gray-600 mt-2 break-words">
                      💬{" "}
                      {booking.message ||
                        "No message"}
                    </p>

                    {/* STUDENT PHONE */}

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
                      className={`inline-block px-4 py-2 rounded-full text-sm font-semibold
                        ${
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

                      {/* WHATSAPP */}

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

                      {/* COMPLETE */}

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

                      {/* OPTIONAL WHATSAPP AFTER COMPLETION */}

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

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default MentorDashboard;