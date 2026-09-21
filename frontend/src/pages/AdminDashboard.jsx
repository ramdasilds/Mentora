import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // ==========================================
  // LOAD DASHBOARD
  // ==========================================

  const fetchDashboard = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const response = await api.get(
        "bookings/admin/dashboard/"
      );

      console.log("Admin Dashboard:", response.data);

      setDashboard(response.data);
    } catch (error) {
      console.error("Dashboard Error:", error);

      setError(
        error.response?.data?.detail ||
          "Failed to load admin dashboard."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // ==========================================
  // INITIAL LOAD
  // ==========================================

  useEffect(() => {
    fetchDashboard();
  }, []);

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
        <div className="text-center bg-white rounded-2xl shadow-lg p-8 w-full max-w-sm">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>

          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
            Loading Admin Dashboard...
          </h2>
        </div>
      </div>
    );
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error || !dashboard) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center w-full max-w-md">
          <div className="text-5xl mb-4">⚠️</div>

          <h2 className="text-xl sm:text-2xl font-bold text-red-600 mb-3">
            Failed to Load Dashboard
          </h2>

          <p className="text-gray-500 mb-6">
            {error || "Something went wrong."}
          </p>

          <button
            onClick={() => fetchDashboard()}
            className="w-full sm:w-auto bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // STATUS BADGE
  // ==========================================

  const getStatusStyle = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      case "Accepted":
        return "bg-green-100 text-green-700";

      case "Rejected":
        return "bg-red-100 text-red-700";

      case "Completed":
        return "bg-blue-100 text-blue-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <div className="min-h-screen bg-gray-100 px-3 py-5 sm:px-5 sm:py-6 md:px-8 md:py-8">
      <div className="max-w-7xl mx-auto">

        {/* ======================================
            HEADER
        ====================================== */}

        <div className="flex flex-col gap-5 mb-7">

          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Admin Dashboard
            </h1>

            <p className="text-gray-500 mt-1 text-sm sm:text-base">
              Manage your Student Success Platform
            </p>
          </div>

          {/* Header Buttons */}

          <div className="flex flex-col sm:flex-row gap-3">

            <button
              onClick={() => fetchDashboard(true)}
              disabled={refreshing}
              className="w-full sm:w-auto bg-gray-800 text-white px-5 py-3 rounded-lg font-semibold hover:bg-gray-900 disabled:opacity-50 transition"
            >
              {refreshing
                ? "Refreshing..."
                : "🔄 Refresh"}
            </button>

            <button
              onClick={() =>
                navigate("/admin/students")
              }
              className="w-full sm:w-auto bg-blue-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              👨‍🎓 Students
            </button>

          </div>
        </div>

        {/* ======================================
            MAIN STATISTICS
        ====================================== */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">

          {/* STUDENTS */}

          <div className="bg-white rounded-2xl shadow p-5 sm:p-6 border-l-4 border-blue-500">

            <div className="flex justify-between items-center">

              <div>
                <p className="text-gray-500 text-sm sm:text-base">
                  Total Students
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold mt-2">
                  {dashboard.students || 0}
                </h2>
              </div>

              <div className="text-3xl sm:text-4xl">
                👨‍🎓
              </div>

            </div>

            <button
              onClick={() =>
                navigate("/admin/students")
              }
              className="text-blue-600 text-sm mt-4 hover:underline"
            >
              View Students →
            </button>

          </div>

          {/* MENTORS */}

          <div className="bg-white rounded-2xl shadow p-5 sm:p-6 border-l-4 border-purple-500">

            <div className="flex justify-between items-center">

              <div>
                <p className="text-gray-500 text-sm sm:text-base">
                  Total Mentors
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold mt-2">
                  {dashboard.mentors || 0}
                </h2>
              </div>

              <div className="text-3xl sm:text-4xl">
                👨‍🏫
              </div>

            </div>

            <button
              onClick={() =>
                navigate("/admin/mentors")
              }
              className="text-purple-600 text-sm mt-4 hover:underline"
            >
              View Mentors →
            </button>

          </div>

          {/* SERVICES */}

          <div className="bg-white rounded-2xl shadow p-5 sm:p-6 border-l-4 border-orange-500">

            <div className="flex justify-between items-center">

              <div>
                <p className="text-gray-500 text-sm sm:text-base">
                  Active Services
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold mt-2">
                  {dashboard.services || 0}
                </h2>
              </div>

              <div className="text-3xl sm:text-4xl">
                📚
              </div>

            </div>

            <button
              onClick={() =>
                navigate("/admin/services")
              }
              className="text-orange-600 text-sm mt-4 hover:underline"
            >
              View Services →
            </button>

          </div>

          {/* BOOKINGS */}

          <div className="bg-white rounded-2xl shadow p-5 sm:p-6 border-l-4 border-green-500">

            <div className="flex justify-between items-center">

              <div>
                <p className="text-gray-500 text-sm sm:text-base">
                  Total Bookings
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold mt-2">
                  {dashboard.bookings || 0}
                </h2>
              </div>

              <div className="text-3xl sm:text-4xl">
                📅
              </div>

            </div>

            <button
              onClick={() =>
                navigate("/admin/bookings")
              }
              className="text-green-600 text-sm mt-4 hover:underline"
            >
              View Bookings →
            </button>

          </div>

        </div>

        {/* ======================================
            BOOKING OVERVIEW
        ====================================== */}

        <div className="mt-8">

          <h2 className="text-xl sm:text-2xl font-bold mb-4">
            Booking Overview
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">

            {/* PENDING */}

            <div className="bg-white rounded-2xl shadow p-5">
              <p className="text-gray-500">
                Pending
              </p>

              <h2 className="text-3xl font-bold text-yellow-600 mt-2">
                {dashboard.pending_bookings || 0}
              </h2>

              <p className="text-sm text-gray-400 mt-1">
                Waiting for mentor
              </p>
            </div>

            {/* ACCEPTED */}

            <div className="bg-white rounded-2xl shadow p-5">
              <p className="text-gray-500">
                Accepted
              </p>

              <h2 className="text-3xl font-bold text-green-600 mt-2">
                {dashboard.accepted_bookings || 0}
              </h2>

              <p className="text-sm text-gray-400 mt-1">
                Confirmed sessions
              </p>
            </div>

            {/* REJECTED */}

            <div className="bg-white rounded-2xl shadow p-5">
              <p className="text-gray-500">
                Rejected
              </p>

              <h2 className="text-3xl font-bold text-red-600 mt-2">
                {dashboard.rejected_bookings || 0}
              </h2>

              <p className="text-sm text-gray-400 mt-1">
                Rejected sessions
              </p>
            </div>

            {/* COMPLETED */}

            <div className="bg-white rounded-2xl shadow p-5">
              <p className="text-gray-500">
                Completed
              </p>

              <h2 className="text-3xl font-bold text-blue-600 mt-2">
                {dashboard.completed_bookings || 0}
              </h2>

              <p className="text-sm text-gray-400 mt-1">
                Completed sessions
              </p>
            </div>

          </div>
        </div>

        {/* ======================================
            QUICK ACTIONS
        ====================================== */}

        <div className="bg-white rounded-2xl shadow mt-8 p-5 sm:p-6">

          <h2 className="text-xl sm:text-2xl font-bold mb-5">
            Quick Actions
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">

            {/* STUDENTS */}

            <button
              onClick={() =>
                navigate("/admin/students")
              }
              className="p-5 rounded-xl border hover:bg-blue-50 hover:border-blue-300 text-left transition"
            >
              <div className="text-3xl mb-3">
                👨‍🎓
              </div>

              <h3 className="font-bold">
                Manage Students
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                View and manage registered students
              </p>
            </button>

            {/* MENTORS */}

            <button
              onClick={() =>
                navigate("/admin/mentors")
              }
              className="p-5 rounded-xl border hover:bg-purple-50 hover:border-purple-300 text-left transition"
            >
              <div className="text-3xl mb-3">
                👨‍🏫
              </div>

              <h3 className="font-bold">
                Manage Mentors
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                View and manage mentors
              </p>
            </button>

            {/* SERVICES */}

            <button
              onClick={() =>
                navigate("/admin/services")
              }
              className="p-5 rounded-xl border hover:bg-orange-50 hover:border-orange-300 text-left transition"
            >
              <div className="text-3xl mb-3">
                📚
              </div>

              <h3 className="font-bold">
                Manage Services
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Add, edit and delete services
              </p>
            </button>

            {/* BOOKINGS */}

            <button
              onClick={() =>
                navigate("/admin/bookings")
              }
              className="p-5 rounded-xl border hover:bg-green-50 hover:border-green-300 text-left transition"
            >
              <div className="text-3xl mb-3">
                📅
              </div>

              <h3 className="font-bold">
                Manage Bookings
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                View all platform bookings
              </p>
            </button>

            {/* PAYMENTS */}

            <button
              onClick={() =>
                navigate("/admin/payments")
              }
              className="p-5 rounded-xl border hover:bg-yellow-50 hover:border-yellow-300 text-left transition"
            >
              <div className="text-3xl mb-3">
                💳
              </div>

              <h3 className="font-bold">
                Manage Payments
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                View payment transactions and revenue
              </p>
            </button>
{/* RESOURCES */}

<button
  onClick={() =>
    navigate("/admin/resources")
  }
  className="p-5 rounded-xl border hover:bg-indigo-50 hover:border-indigo-300 text-left transition"
>
  <div className="text-3xl mb-3">
    📚
  </div>

  <h3 className="font-bold">
    Manage Resources
  </h3>

  <p className="text-sm text-gray-500 mt-1">
    Add, edit and delete learning resources
  </p>
            </button>
            {/* CONTACT MESSAGES */}
<button
  onClick={() =>
    navigate("/admin/contact-messages")
  }
  className="p-5 rounded-xl border hover:bg-pink-50 hover:border-pink-300 text-left transition"
>
  <div className="text-3xl mb-3">
    📩
  </div>
  <h3 className="font-bold">
    Contact Messages
  </h3>
  <p className="text-sm text-gray-500 mt-1">
    View messages received from visitors
  </p>
            </button>
            {/* NEWS & OFFERS */}
<button
  onClick={() =>
    navigate("/admin/announcements")
  }
  className="p-5 rounded-xl border hover:bg-red-50 hover:border-red-300 text-left transition"
>
  <div className="text-3xl mb-3">
    📢
  </div>

  <h3 className="font-bold">
    News & Offers
  </h3>

  <p className="text-sm text-gray-500 mt-1">
    Add and manage news, announcements and discount offers
  </p>
</button>
          </div>
        </div>

        {/* ======================================
            RECENT BOOKINGS
        ====================================== */}

        <div className="bg-white rounded-2xl shadow mt-8 overflow-hidden">

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 p-5 sm:p-6 border-b">

            <div>
              <h2 className="text-xl sm:text-2xl font-bold">
                Recent Bookings
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Latest student-mentor bookings
              </p>
            </div>

            <button
              onClick={() =>
                navigate("/admin/bookings")
              }
              className="text-blue-600 font-medium hover:underline text-left sm:text-right"
            >
              View All →
            </button>

          </div>

          {/* Responsive Table */}

          <div className="overflow-x-auto">

            <table className="w-full min-w-[750px]">

              <thead className="bg-gray-50">

                <tr>

                  <th className="text-left p-4 text-sm">
                    #
                  </th>

                  <th className="text-left p-4 text-sm">
                    Student
                  </th>

                  <th className="text-left p-4 text-sm">
                    Service
                  </th>

                  <th className="text-left p-4 text-sm">
                    Mentor
                  </th>

                  <th className="text-left p-4 text-sm">
                    Date
                  </th>

                  <th className="text-left p-4 text-sm">
                    Time
                  </th>

                  <th className="text-left p-4 text-sm">
                    Status
                  </th>

                </tr>

              </thead>

              <tbody>

                {dashboard.recent_bookings?.length > 0 ? (

                  dashboard.recent_bookings.map(
                    (booking, index) => (

                      <tr
                        key={booking.id}
                        className="border-t hover:bg-gray-50"
                      >

                        <td className="p-4 text-sm text-gray-500">
                          {index + 1}
                        </td>

                        <td className="p-4 font-medium">
                          {booking.student || "N/A"}
                        </td>

                        <td className="p-4">
                          {booking.service || "N/A"}
                        </td>

                        <td className="p-4">
                          {booking.mentor || "N/A"}
                        </td>

                        <td className="p-4">
                          {booking.date || "N/A"}
                        </td>

                        <td className="p-4">
                          {booking.time || "N/A"}
                        </td>

                        <td className="p-4">

                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusStyle(
                              booking.status
                            )}`}
                          >
                            {booking.status || "N/A"}
                          </span>

                        </td>

                      </tr>
                    )
                  )

                ) : (

                  <tr>

                    <td
                      colSpan="7"
                      className="text-center p-10 text-gray-500"
                    >
                      No recent bookings found.
                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;