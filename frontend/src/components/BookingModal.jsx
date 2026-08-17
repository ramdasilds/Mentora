import { useState, useContext } from "react";
import {
  FaTimes,
  FaCalendarAlt,
  FaClock,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaComments,
} from "react-icons/fa";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function BookingModal({ isOpen, onClose, service }) {
  const { user, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  const [bookingData, setBookingData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    notes: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // =========================
  // INPUT CHANGE
  // =========================

  const handleChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // BOOK SERVICE
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Service check
    if (!service || !service.id) {
      alert("Service information is missing.");
      return;
    }

    // Login check
    if (!isAuthenticated || !user) {
      alert("Please login first to book a service.");

      onClose();

      navigate("/login", {
        state: {
          fromBooking: true,
          from: "/services",
        },
      });

      return;
    }

    setIsSubmitting(true);

    try {
      console.log("Selected Service:", service);

      // =========================
      // CREATE BOOKING
      // =========================

      const bookingResponse = await api.post(
        "bookings/create/",
        {
          service: Number(service.id),
          date: bookingData.date,
          time: bookingData.time,
          message: bookingData.notes,
        }
      );

      console.log(
        "Booking Created:",
        bookingResponse.data
      );

      // =========================
      // SUCCESS
      // =========================

      setSuccess(true);

      alert("✅ Booking created successfully!");

      // Go to My Bookings
      setTimeout(() => {
        setSuccess(false);
        onClose();

        setBookingData({
          name: "",
          email: "",
          phone: "",
          date: "",
          time: "",
          notes: "",
        });

        navigate("/my-bookings");
      }, 1000);

    } catch (error) {
      console.error(
        "Booking Error:",
        error.response?.data || error
      );

      if (error.response?.status === 401) {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");

        alert("Session expired. Please login again.");

        onClose();
        navigate("/login");

        return;
      }

      alert(
        error.response?.data?.detail ||
        "Booking failed. Please try again."
      );

    } finally {
      setIsSubmitting(false);
    }
  };

  // =========================
  // MODAL CLOSED
  // =========================

  if (!isOpen) {
    return null;
  }

  // =========================
  // SERVICE MISSING
  // =========================

  if (!service) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 text-center">

          <h2 className="text-xl font-bold text-red-600 mb-4">
            Service information is missing
          </h2>

          <button
            onClick={onClose}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            Close
          </button>

        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">

        {/* ========================= */}
        {/* HEADER */}
        {/* ========================= */}

        <div className="flex items-center justify-between p-6 border-b">

          <div>
            <h2 className="text-2xl font-bold">
              Book Service
            </h2>

            <p className="text-blue-600 font-semibold mt-1">
              {service.name}
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-600 text-xl"
          >
            <FaTimes />
          </button>

        </div>

        {/* ========================= */}
        {/* SUCCESS */}
        {/* ========================= */}

        {success && (
          <div className="m-6 bg-green-100 border border-green-400 text-green-700 px-4 py-4 rounded-xl">

            <p className="font-semibold">
              ✅ Booking Confirmed!
            </p>

            <p className="text-sm mt-1">
              Your booking has been created successfully.
            </p>

          </div>
        )}

        {/* ========================= */}
        {/* FORM */}
        {/* ========================= */}

        {!success && (
          <form
            onSubmit={handleSubmit}
            className="p-6 space-y-6"
          >

            {/* NAME + EMAIL */}

            <div className="grid md:grid-cols-2 gap-4">

              <div>

                <label className="block text-sm font-medium mb-2">
                  <FaUser className="inline mr-2 text-blue-600" />
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={
                    bookingData.name ||
                    user?.first_name ||
                    ""
                  }
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                  required
                />

              </div>

              <div>

                <label className="block text-sm font-medium mb-2">
                  <FaEnvelope className="inline mr-2 text-blue-600" />
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={
                    bookingData.email ||
                    user?.email ||
                    ""
                  }
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                  required
                />

              </div>

            </div>

            {/* PHONE */}

            <div>

              <label className="block text-sm font-medium mb-2">
                <FaPhone className="inline mr-2 text-blue-600" />
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={bookingData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />

            </div>

            {/* DATE + TIME */}

            <div className="grid md:grid-cols-2 gap-4">

              <div>

                <label className="block text-sm font-medium mb-2">
                  <FaCalendarAlt className="inline mr-2 text-blue-600" />
                  Date
                </label>

                <input
                  type="date"
                  name="date"
                  value={bookingData.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                  required
                />

              </div>

              <div>

                <label className="block text-sm font-medium mb-2">
                  <FaClock className="inline mr-2 text-blue-600" />
                  Time
                </label>

                <input
                  type="time"
                  name="time"
                  value={bookingData.time}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                  required
                />

              </div>

            </div>

            {/* MESSAGE */}

            <div>

              <label className="block text-sm font-medium mb-2">
                <FaComments className="inline mr-2 text-blue-600" />
                Your Problem
              </label>

              <textarea
                name="notes"
                value={bookingData.notes}
                onChange={handleChange}
                rows="4"
                placeholder="Tell mentor about your problem..."
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />

            </div>

            {/* SERVICE DETAILS */}

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">

              <div className="flex justify-between items-center">

                <div>

                  <p className="font-semibold text-gray-800">
                    {service.name}
                  </p>

                  <p className="text-sm text-gray-500">
                    {service.duration} minutes session
                  </p>

                </div>

                <div className="text-right">

                  <p className="text-2xl font-bold text-blue-600">
                    ₹{service.price}
                  </p>

                  <p className="text-xs text-gray-500">
                    per session
                  </p>

                </div>

              </div>

            </div>

            {/* SUBMIT */}

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 rounded-xl text-white font-bold transition ${
                isSubmitting
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >

              {isSubmitting
                ? "Creating Booking..."
                : `Confirm Booking ₹${service.price}`}

            </button>

          </form>
        )}

      </div>

    </div>
  );
}

export default BookingModal;