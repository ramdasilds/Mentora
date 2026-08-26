import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

function StudentBookings() {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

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
  // WHATSAPP MENTOR
  // =========================

  const openWhatsApp = (phone, mentorName) => {
    if (!phone) {
      alert(
        "Mentor WhatsApp number is not available."
      );
      return;
    }

    // Remove spaces, +, -, brackets etc.
    let cleanPhone = String(phone).replace(/\D/g, "");

    // India number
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
  // UI
  // =========================

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">

      <div className="max-w-6xl mx-auto">

        {/* HEADER */}

        <div className="mb-8">

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">
            My Bookings
          </h1>

          <p className="text-gray-500 mt-2">
            View your mentor sessions and connect with your mentor.
          </p>

        </div>

        {/* NO BOOKINGS */}

        {bookings.length === 0 ? (

          <div className="bg-white shadow rounded-xl p-10 text-center">

            <div className="text-5xl mb-4">
              📅
            </div>

            <h2 className="text-xl font-bold text-gray-700">
              No Bookings Yet
            </h2>

            <p className="text-gray-500 mt-2">
              You have not booked any mentor session yet.
            </p>

            <button
              onClick={() => navigate("/mentors")}
              className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
              Find a Mentor
            </button>

          </div>

        ) : (

          <div className="grid gap-6">

            {bookings.map((booking) => (

              <div
                key={booking.id}
                className="bg-white shadow rounded-xl p-5 sm:p-6"
              >

                {/* BOOKING HEADER */}

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                  <div>

                    <h2 className="text-xl font-bold text-gray-800">
                      {booking.mentor_name || "Mentor"}
                    </h2>

                    <p className="text-gray-500 mt-1">
                      {booking.service_name || "Mentor Session"}
                    </p>

                  </div>

                  {/* STATUS */}

                  <span
                    className={`inline-block w-fit px-4 py-2 rounded-full text-sm font-semibold ${getStatusStyle(
                      booking.status
                    )}`}
                  >
                    {booking.status}
                  </span>

                </div>

                {/* BOOKING DETAILS */}

                <div className="mt-5 space-y-2 text-gray-600">

                  <p>
                    📅 <strong>Date:</strong>{" "}
                    {booking.date || "N/A"}
                  </p>

                  <p>
                    🕐 <strong>Time:</strong>{" "}
                    {booking.time || "N/A"}
                  </p>

                  {booking.message && (
                    <p>
                      💬 <strong>Message:</strong>{" "}
                      {booking.message}
                    </p>
                  )}

                  {booking.mentor_phone && (
                    <p>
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
                      className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg font-semibold transition"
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
                      className="w-full sm:w-auto bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2.5 rounded-lg font-semibold transition"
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

    </div>
  );
}

export default StudentBookings;