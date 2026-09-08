import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate, useLocation } from "react-router-dom";

function StudentBookings() {
  const [bookings, setBookings] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // =========================
  // LOAD BOOKINGS
  // =========================

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const res = await api.get("bookings/student/");

      console.log("Student Bookings:", res.data);

      setBookings(res.data);
    } catch (err) {
      console.log(
        "Bookings Error:",
        err.response?.data || err
      );
    }
  };

  // =========================
  // NAVIGATION
  // =========================

  const goTo = (path) => {
    setMenuOpen(false);
    navigate(path);
  };

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("user");

    setMenuOpen(false);

    navigate("/login");
  };

  // =========================
  // WHATSAPP MENTOR
  // =========================

  const openWhatsApp = (phone, mentorName) => {
    if (!phone) {
      alert(
        "Mentor WhatsApp number is not available."
      );
      return;
    }

    let cleanPhone = String(phone).replace(/\D/g, "");

    if (cleanPhone.length === 10) {
      cleanPhone = "91" + cleanPhone;
    }

    const message = `Hello ${
      mentorName || "Mentor"
    }, I have a question about my Mentorazone booking.`;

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
  // STATUS STYLE
  // =========================

  const getStatusStyle = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      case "Accepted":
        return "bg-blue-100 text-blue-700";

      case "Completed":
        return "bg-green-100 text-green-700";

      case "Rejected":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // =========================
  // MENU ITEMS
  // =========================

  const menuItems = [
    {
      name: "Dashboard",
      icon: "🏠",
      path: "/student-dashboard",
    },
    {
      name: "My Bookings",
      icon: "📅",
      path: "/my-bookings",
    },
    {
      name: "My Progress",
      icon: "📊",
      path: "/progress",
    },
    {
      name: "Mentors",
      icon: "👨‍🏫",
      path: "/mentors",
    },
    {
      name: "Book Mentor",
      icon: "📚",
      path: "/book-mentor",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100">

      {/* ================================= */}
      {/* MOBILE TOP HEADER */}
      {/* ================================= */}

      <div className="md:hidden sticky top-0 z-50 bg-white shadow-md">

        <div className="h-16 px-4 flex items-center justify-between">

          {/* HAMBURGER */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-11 h-11 flex items-center justify-center rounded-xl bg-blue-50 text-blue-700 text-2xl active:scale-95 transition"
            aria-label="Open menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          {/* TITLE */}
          <div className="text-center">
            <h1 className="text-lg font-bold text-gray-800">
              Mentorazone
            </h1>

            <p className="text-xs text-gray-500">
              My Bookings
            </p>
          </div>

          {/* PROFILE */}
          <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
            👤
          </div>

        </div>

      </div>

      {/* ================================= */}
      {/* MOBILE OVERLAY */}
      {/* ================================= */}

      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="md:hidden fixed inset-0 bg-black/40 z-40"
        ></div>
      )}

      {/* ================================= */}
      {/* SIDEBAR */}
      {/* ================================= */}

      <aside
        className={`
          fixed
          top-0
          left-0
          z-50
          h-screen
          w-72
          bg-white
          shadow-2xl
          transform
          transition-transform
          duration-300
          ease-in-out

          md:translate-x-0

          ${
            menuOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >

        {/* SIDEBAR HEADER */}

        <div className="h-20 px-5 flex items-center justify-between border-b">

          <div>
            <h2 className="text-xl font-extrabold text-blue-700">
              Mentorazone
            </h2>

            <p className="text-xs text-gray-500">
              Student Panel
            </p>
          </div>

          {/* MOBILE CLOSE */}

          <button
            onClick={() => setMenuOpen(false)}
            className="md:hidden w-10 h-10 rounded-lg bg-gray-100 text-gray-700 text-xl"
          >
            ✕
          </button>

        </div>

        {/* NAVIGATION */}

        <nav className="p-4 space-y-2">

          {menuItems.map((item) => {

            const isActive =
              location.pathname === item.path;

            return (
              <button
                key={item.path}
                onClick={() => goTo(item.path)}
                className={`
                  w-full
                  flex
                  items-center
                  gap-3
                  px-4
                  py-3
                  rounded-xl
                  font-semibold
                  text-left
                  transition-all
                  duration-200

                  ${
                    isActive
                      ? "bg-blue-100 text-blue-700 shadow-sm"
                      : "text-gray-700 hover:bg-gray-100"
                  }
                `}
              >

                <span className="text-xl">
                  {item.icon}
                </span>

                <span>
                  {item.name}
                </span>

              </button>
            );
          })}

        </nav>

        {/* BOTTOM */}

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t">

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 font-semibold hover:bg-red-50 transition"
          >
            <span className="text-xl">
              🚪
            </span>

            Logout
          </button>

        </div>

      </aside>

      {/* ================================= */}
      {/* DESKTOP MAIN */}
      {/* ================================= */}

      <main className="md:ml-72 min-h-screen">

        {/* DESKTOP TOPBAR */}

        <div className="hidden md:flex h-20 bg-white shadow-sm px-8 items-center justify-between">

          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              My Bookings
            </h1>

            <p className="text-sm text-gray-500">
              Manage your mentor sessions
            </p>
          </div>

          <div className="flex items-center gap-3">

            <div className="text-right">
              <p className="font-semibold text-gray-800">
                Student
              </p>

              <p className="text-xs text-gray-500">
                Mentorazone
              </p>
            </div>

            <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
              👤
            </div>

          </div>

        </div>

        {/* ================================= */}
        {/* PAGE CONTENT */}
        {/* ================================= */}

        <div className="px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

          {/* HEADER */}

          <div className="mb-6 sm:mb-8">

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              My Bookings
            </h1>

            <p className="text-sm sm:text-base text-gray-500 mt-2">
              View your mentor sessions and connect with your mentor.
            </p>

          </div>

          {/* ================================= */}
          {/* NO BOOKINGS */}
          {/* ================================= */}

          {bookings.length === 0 ? (

            <div className="bg-white shadow rounded-2xl p-6 sm:p-10 text-center">

              <div className="text-5xl mb-4">
                📅
              </div>

              <h2 className="text-xl font-bold text-gray-700">
                No Bookings Yet
              </h2>

              <p className="text-sm sm:text-base text-gray-500 mt-2">
                You have not booked any mentor session yet.
              </p>

              <button
                onClick={() => goTo("/mentors")}
                className="mt-5 w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Find a Mentor
              </button>

            </div>

          ) : (

            /* ================================= */
            /* BOOKINGS */
            /* ================================= */

            <div className="grid gap-5 sm:gap-6">

              {bookings.map((booking) => (

                <div
                  key={booking.id}
                  className="bg-white shadow rounded-2xl p-4 sm:p-6"
                >

                  {/* BOOKING HEADER */}

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                    <div className="min-w-0">

                      <h2 className="text-lg sm:text-xl font-bold text-gray-800 break-words">
                        {booking.mentor_name || "Mentor"}
                      </h2>

                      <p className="text-sm sm:text-base text-gray-500 mt-1 break-words">
                        {booking.service_name || "Mentor Session"}
                      </p>

                    </div>

                    {/* STATUS */}

                    <span
                      className={`
                        inline-block
                        w-fit
                        px-4
                        py-2
                        rounded-full
                        text-xs
                        sm:text-sm
                        font-semibold
                        ${getStatusStyle(booking.status)}
                      `}
                    >
                      {booking.status}
                    </span>

                  </div>

                  {/* BOOKING DETAILS */}

                  <div className="mt-5 space-y-3 text-sm sm:text-base text-gray-600">

                    <p className="break-words">
                      📅 <strong>Date:</strong>{" "}
                      {booking.date || "N/A"}
                    </p>

                    <p className="break-words">
                      🕐 <strong>Time:</strong>{" "}
                      {booking.time || "N/A"}
                    </p>

                    {booking.message && (
                      <p className="break-words">
                        💬 <strong>Message:</strong>{" "}
                        {booking.message}
                      </p>
                    )}

                    {booking.mentor_phone && (
                      <p className="break-words">
                        📱 <strong>Mentor WhatsApp:</strong>{" "}
                        {booking.mentor_phone}
                      </p>
                    )}

                  </div>

                  {/* ACTION BUTTONS */}

                  <div className="flex flex-col sm:flex-row gap-3 mt-6">

                    {/* WHATSAPP */}

                    {(booking.status === "Accepted" ||
                      booking.status === "Completed") && (

                      <button
                        onClick={() =>
                          openWhatsApp(
                            booking.mentor_phone,
                            booking.mentor_name
                          )
                        }
                        className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg font-semibold transition active:scale-95"
                      >
                        💬 WhatsApp Mentor
                      </button>

                    )}

                    {/* REVIEW */}

                    {booking.status === "Completed" && (

                      <button
                        onClick={() =>
                          navigate(
                            `/review/${booking.id}`
                          )
                        }
                        className="w-full sm:w-auto bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-3 rounded-lg font-semibold transition active:scale-95"
                      >
                        ⭐ Give Review
                      </button>

                    )}

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </main>

    </div>
  );
}

export default StudentBookings;