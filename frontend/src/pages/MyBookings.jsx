import { useEffect, useState } from "react";
import api from "../api/axios";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const response = await api.get("bookings/my/");
      setBookings(response.data);
    } catch (error) {
      console.error("Bookings Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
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
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

          <h2 className="text-base sm:text-xl font-semibold text-gray-700">
            Loading your bookings...
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-10 lg:py-12 px-4 sm:px-6">

      <div className="w-full max-w-6xl mx-auto">

        {/* ==========================================
            HEADER
        ========================================== */}

        <div className="mb-6 sm:mb-8">

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            My Bookings
          </h1>

          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            View and track all your mentor bookings.
          </p>

        </div>

        {/* ==========================================
            NO BOOKINGS
        ========================================== */}

        {bookings.length === 0 ? (

          <div className="bg-white rounded-xl shadow p-6 sm:p-10 text-center">

            <div className="text-5xl mb-4">
              📅
            </div>

            <h2 className="text-lg sm:text-xl font-semibold mb-2">
              No bookings found
            </h2>

            <p className="text-gray-500 text-sm sm:text-base">
              You haven't booked any mentor sessions yet.
            </p>

          </div>

        ) : (

          /* ==========================================
             BOOKINGS
          ========================================== */

          <div className="grid gap-5 sm:gap-6">

            {bookings.map((booking) => (

              <div
                key={booking.id}
                className="
                  bg-white
                  rounded-xl
                  shadow-md
                  hover:shadow-lg
                  transition
                  p-4
                  sm:p-6
                "
              >

                {/* ======================================
                    TOP SECTION
                ====================================== */}

                <div className="
                  flex
                  flex-col
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                  gap-4
                ">

                  {/* SERVICE + MENTOR */}

                  <div className="min-w-0">

                    <h2 className="
                      text-lg
                      sm:text-xl
                      font-bold
                      text-gray-900
                      break-words
                    ">
                      {booking.service_name ||
                        "Mentor Session"}
                    </h2>

                    <p className="
                      text-gray-600
                      mt-1
                      text-sm
                      sm:text-base
                    ">
                      Mentor:{" "}

                      <span className="font-medium">
                        {booking.mentor_name || "N/A"}
                      </span>
                    </p>

                  </div>

                  {/* STATUS */}

                  <span
                    className={`
                      px-3
                      sm:px-4
                      py-2
                      rounded-full
                      text-xs
                      sm:text-sm
                      font-semibold
                      w-fit
                      whitespace-nowrap
                      ${getStatusClass(
                        booking.status
                      )}
                    `}
                  >
                    {booking.status}
                  </span>

                </div>

                {/* ======================================
                    BOOKING INFORMATION
                ====================================== */}

                <div className="
                  grid
                  grid-cols-1
                  sm:grid-cols-2
                  lg:grid-cols-3
                  gap-3
                  sm:gap-4
                  mt-5
                  sm:mt-6
                ">

                  {/* DATE */}

                  <div className="
                    bg-gray-50
                    rounded-lg
                    p-3
                    sm:p-4
                  ">

                    <p className="text-xs sm:text-sm text-gray-500">
                      Date
                    </p>

                    <p className="font-semibold mt-1 text-sm sm:text-base break-words">
                      {booking.date}
                    </p>

                  </div>

                  {/* TIME */}

                  <div className="
                    bg-gray-50
                    rounded-lg
                    p-3
                    sm:p-4
                  ">

                    <p className="text-xs sm:text-sm text-gray-500">
                      Time
                    </p>

                    <p className="font-semibold mt-1 text-sm sm:text-base break-words">
                      {booking.time}
                    </p>

                  </div>

                  {/* BOOKING ID */}

                  <div className="
                    bg-gray-50
                    rounded-lg
                    p-3
                    sm:p-4
                  ">

                    <p className="text-xs sm:text-sm text-gray-500">
                      Booking ID
                    </p>

                    <p className="font-semibold mt-1 text-sm sm:text-base">
                      #{booking.id}
                    </p>

                  </div>

                </div>

                {/* ======================================
                    MESSAGE
                ====================================== */}

                {booking.message && (

                  <div className="mt-4 sm:mt-5">

                    <p className="
                      text-xs
                      sm:text-sm
                      text-gray-500
                      mb-1
                    ">
                      Your Message
                    </p>

                    <p className="
                      text-gray-700
                      bg-gray-50
                      p-3
                      sm:p-4
                      rounded-lg
                      text-sm
                      sm:text-base
                      leading-6
                      break-words
                    ">
                      {booking.message}
                    </p>

                  </div>

                )}

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default MyBookings;