import { useState, useContext, useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";

import { Capacitor } from "@capacitor/core";
import { Checkout } from "capacitor-razorpay";

function BookingForm() {
  const { id } = useParams();

  const navigate = useNavigate();
  const location = useLocation();

  const { user, isAuthenticated } = useContext(AuthContext);

  // Service ID URL se
  const searchParams = new URLSearchParams(location.search);
  const queryServiceId = searchParams.get("service");

  const [formData, setFormData] = useState({
    date: "",
    time: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [mentorLoading, setMentorLoading] = useState(true);

  const [mentor, setMentor] = useState(null);
  const [service, setService] = useState(null);
  const [serviceId, setServiceId] = useState(queryServiceId || "");

  // ==========================================
  // CHECK LOGIN + LOAD DETAILS
  // ==========================================

  useEffect(() => {
    if (!isAuthenticated || !user) {
      navigate("/login", {
        state: {
          fromBooking: true,
          from: location.pathname + location.search,
        },
      });

      return;
    }

    if (!user.isRegistered) {
      navigate("/register", {
        state: {
          fromBooking: true,
        },
      });

      return;
    }

    loadBookingDetails();
  }, [
    isAuthenticated,
    user,
    navigate,
    location.pathname,
    location.search,
  ]);

  // ==========================================
  // LOAD MENTOR + SERVICE
  // ==========================================

  const loadBookingDetails = async () => {
    try {
      setMentorLoading(true);

      // Load mentor
      const mentorResponse = await api.get(`mentors/${id}/`);

      setMentor(mentorResponse.data);

      // Load service
      if (queryServiceId) {
        const serviceResponse = await api.get(
          `services/${queryServiceId}/`
        );

        setService(serviceResponse.data);
        setServiceId(queryServiceId);
      }
    } catch (error) {
      console.error("Booking Details Error:", error);

      console.log("Backend:", error.response?.data);

      alert("Failed to load booking details.");
    } finally {
      setMentorLoading(false);
    }
  };

  // ==========================================
  // INPUT CHANGE
  // ==========================================

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // ==========================================
  // VERIFY PAYMENT
  // ==========================================

  const verifyPayment = async ({
    orderId,
    paymentId,
    signature,
  }) => {
    try {
      console.log("Verifying Razorpay Payment:", {
        orderId,
        paymentId,
        signature,
      });

      const verifyResponse = await api.post(
        "payments/verify-payment/",
        {
          order_id: orderId,
          payment_id: paymentId,
          signature: signature,
        }
      );

      console.log(
        "Payment Verification:",
        verifyResponse.data
      );

      alert(
        "Payment Successful! Booking confirmed."
      );

      navigate("/my-bookings");

    } catch (verifyError) {
      console.error(
        "Payment Verification Error:",
        verifyError
      );

      console.log(
        "Verification Backend:",
        verifyError.response?.data
      );

      alert(
        "Payment received but verification failed. Please contact support."
      );

      setLoading(false);
    }
  };

  // ==========================================
  // SUBMIT BOOKING
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!serviceId) {
      alert(
        "Service information is missing. Please select a service first."
      );

      return;
    }

    if (
      !formData.date ||
      !formData.time ||
      !formData.message
    ) {
      alert("Please complete all booking details.");

      return;
    }

    setLoading(true);

    try {
      // ========================================
      // CREATE BOOKING
      // ========================================

      const bookingResponse = await api.post(
        "bookings/create/",
        {
          mentor: Number(id),
          service: Number(serviceId),
          date: formData.date,
          time: formData.time,
          message: formData.message,
        }
      );

      console.log(
        "Booking Created:",
        bookingResponse.data
      );

      const bookingId = bookingResponse.data.id;

      // ========================================
      // CREATE RAZORPAY ORDER
      // ========================================

      try {
        /*
         * Amount frontend se nahi bhej rahe.
         *
         * Backend booking ke attached service se
         * actual price calculate karega.
         */

        const orderResponse = await api.post(
          "payments/create-order/",
          {
            booking_id: bookingId,
          }
        );

        console.log(
          "Razorpay Order Created:",
          orderResponse.data
        );

        // ======================================
        // RAZORPAY OPTIONS
        // ======================================

        const options = {
          key: orderResponse.data.key,

          amount: orderResponse.data.amount,

          currency: "INR",

          name: "Mentorazone",

          description: `Booking - ${
            service?.name || "Mentorship Session"
          }`,

          order_id: orderResponse.data.order_id,

          prefill: {
            name:
              user?.first_name
                ? `${user.first_name} ${
                    user.last_name || ""
                  }`.trim()
                : user?.username || "",

            email: user?.email || "",

            contact:
              user?.phone ||
              user?.mobile ||
              user?.phone_number ||
              "",
          },

          notes: {
            booking_id: String(bookingId),
            platform: "Mentorazone",
          },

          theme: {
            color: "#2563eb",
          },
        };

        // ======================================
        // ANDROID NATIVE RAZORPAY
        // ======================================

        if (Capacitor.isNativePlatform()) {
          try {
            console.log(
              "Android detected."
            );

            console.log(
              "Opening Native Razorpay Checkout..."
            );

            const nativeResponse =
              await Checkout.open(options);

            console.log(
              "Native Razorpay Response:",
              nativeResponse
            );

            // ==================================
            // GET RESPONSE
            // ==================================

            let paymentResponse =
              nativeResponse?.response;

            console.log(
              "Raw Payment Response:",
              paymentResponse
            );

            // ==================================
            // PARSE JSON RESPONSE
            // ==================================

            if (
              typeof paymentResponse ===
              "string"
            ) {
              try {
                paymentResponse =
                  JSON.parse(paymentResponse);
              } catch (parseError) {
                console.warn(
                  "Payment response JSON parse failed:",
                  parseError
                );
              }
            }

            console.log(
              "Parsed Payment Response:",
              paymentResponse
            );

            // ==================================
            // PAYMENT SUCCESS CHECK
            // ==================================

            if (
              paymentResponse?.razorpay_payment_id &&
              paymentResponse?.razorpay_order_id &&
              paymentResponse?.razorpay_signature
            ) {
              await verifyPayment({
                orderId:
                  paymentResponse.razorpay_order_id,

                paymentId:
                  paymentResponse.razorpay_payment_id,

                signature:
                  paymentResponse.razorpay_signature,
              });

            } else {
              console.error(
                "Invalid Razorpay native response:",
                paymentResponse
              );

              alert(
                "Payment response was incomplete. Please contact support."
              );

              setLoading(false);
            }

          } catch (nativePaymentError) {
            console.error(
              "Native Razorpay Error:",
              nativePaymentError
            );

            console.log(
              "Native Razorpay Error Message:",
              nativePaymentError?.message
            );

            console.log(
              "Native Razorpay Error Code:",
              nativePaymentError?.code
            );

            alert(
              nativePaymentError?.message ||
                "Payment was cancelled or failed."
            );

            setLoading(false);
          }

          return;
        }

        // ======================================
        // WEB RAZORPAY
        // ======================================

        if (!window.Razorpay) {
          alert(
            "Razorpay is not loaded. Please try again."
          );

          navigate("/my-bookings");

          return;
        }

        // ======================================
        // CREATE WEB RAZORPAY INSTANCE
        // ======================================

        const razorpay =
          new window.Razorpay({
            ...options,

            // ==================================
            // WEB PAYMENT SUCCESS
            // ==================================

            handler: async function (response) {
              console.log(
                "Web Razorpay Payment Response:",
                response
              );

              await verifyPayment({
                orderId:
                  orderResponse.data.order_id,

                paymentId:
                  response.razorpay_payment_id,

                signature:
                  response.razorpay_signature,
              });
            },

            // ==================================
            // PAYMENT WINDOW CLOSED
            // ==================================

            modal: {
              ondismiss: function () {
                console.log(
                  "Razorpay payment window closed."
                );

                alert(
                  "Payment was cancelled. Your booking is still pending."
                );

                setLoading(false);
              },
            },
          });

        // ======================================
        // WEB PAYMENT FAILED
        // ======================================

        razorpay.on(
          "payment.failed",
          function (response) {
            console.error(
              "Razorpay Payment Failed:",
              response
            );

            const errorDescription =
              response?.error?.description;

            alert(
              errorDescription ||
                "Payment failed. Your booking is still pending."
            );

            setLoading(false);
          }
        );

        // ======================================
        // OPEN WEB RAZORPAY
        // ======================================

        razorpay.open();

      } catch (paymentError) {
        console.error(
          "Payment Error:",
          paymentError
        );

        console.log(
          "Payment Backend:",
          paymentError.response?.data
        );

        /*
         * Booking was created but Razorpay order
         * could not be created.
         *
         * Booking remains pending.
         */

        alert(
          "Booking created successfully, but payment could not be started. Please try again from My Bookings."
        );

        navigate("/my-bookings");
      }

    } catch (error) {
      console.error(
        "Booking Error:",
        error
      );

      console.log(
        "Status:",
        error.response?.status
      );

      console.log(
        "Backend:",
        error.response?.data
      );

      // ========================================
      // TOKEN EXPIRED
      // ========================================

      if (error.response?.status === 401) {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("userData");

        alert(
          "Session expired. Please login again."
        );

        navigate("/login", {
          state: {
            fromBooking: true,
            from:
              location.pathname +
              location.search,
          },
        });

        return;
      }

      // ========================================
      // BOOKING ERROR
      // ========================================

      alert(
        error.response?.data?.detail ||
          "Booking failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // REDIRECTING
  // ==========================================

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <h2 className="text-lg sm:text-xl font-semibold text-center">
          Redirecting to login...
        </h2>
      </div>
    );
  }

  // ==========================================
  // LOADING
  // ==========================================

  if (mentorLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <h2 className="text-lg sm:text-xl font-semibold text-center">
          Loading booking details...
        </h2>
      </div>
    );
  }

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-10 lg:py-12 px-4 sm:px-6">

      <div className="w-full max-w-2xl mx-auto">

        {/* HEADER */}

        <div className="mb-6">

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            Book a Session
          </h1>

          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Complete the details below to book your session.
          </p>

        </div>

        {/* SERVICE */}

        {service ? (
          <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 sm:p-5 mb-4">

            <p className="text-sm text-purple-600 font-semibold">
              Selected Service
            </p>

            <h2 className="text-lg sm:text-xl font-bold mt-1 break-words">
              {service.name}
            </h2>

            <p className="text-gray-600 mt-2 text-sm sm:text-base leading-6">
              {service.description}
            </p>

            <div className="flex flex-wrap gap-3 sm:gap-5 mt-3">

              <span className="font-semibold text-gray-800">
                ₹{service.price}
              </span>

              <span className="text-gray-500">
                {service.duration} minutes
              </span>

            </div>

          </div>
        ) : (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-4">

            <p className="text-yellow-700 font-semibold">
              ⚠️ No service selected
            </p>

            <p className="text-sm text-yellow-600 mt-1">
              Please select a service before booking.
            </p>

          </div>
        )}

        {/* MENTOR */}

        {mentor && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 sm:p-5 mb-6">

            <p className="text-sm text-blue-600 font-semibold">
              Selected Mentor
            </p>

            <h2 className="text-lg sm:text-xl font-bold mt-1 break-words">
              {mentor.name}
            </h2>

            <p className="text-gray-600 text-sm sm:text-base">
              Expertise: {mentor.expertise}
            </p>

            <p className="text-gray-600 text-sm sm:text-base">
              Experience: {mentor.experience} years
            </p>

          </div>
        )}

        {/* USER */}

        <div className="bg-green-50 border border-green-200 text-green-700 p-3 sm:p-4 rounded-lg mb-6 text-sm sm:text-base">

          <span>✅ Logged in as:</span>

          <span className="font-semibold ml-1 break-words">
            {user?.first_name
              ? `${user.first_name} ${
                  user.last_name || ""
                }`
              : user?.username}
          </span>

        </div>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-xl p-5 sm:p-6 md:p-8"
        >

          {/* DATE */}

          <label className="block font-semibold mb-2 text-gray-800">
            Date
          </label>

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={
              new Date()
                .toISOString()
                .split("T")[0]
            }
            className="
              border
              w-full
              p-3
              rounded-lg
              mb-5
              outline-none
              focus:ring-2
              focus:ring-blue-500
            "
            required
          />

          {/* TIME */}

          <label className="block font-semibold mb-2 text-gray-800">
            Time
          </label>

          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            className="
              border
              w-full
              p-3
              rounded-lg
              mb-5
              outline-none
              focus:ring-2
              focus:ring-blue-500
            "
            required
          />

          {/* MESSAGE */}

          <label className="block font-semibold mb-2 text-gray-800">
            Your Problem
          </label>

          <textarea
            name="message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            className="
              border
              w-full
              p-3
              rounded-lg
              mb-5
              resize-none
              outline-none
              focus:ring-2
              focus:ring-blue-500
            "
            placeholder="Tell mentor about your problem..."
            required
          />

          {/* PRICE */}

          <div className="bg-gray-50 rounded-lg p-4 mb-5">

            <div className="flex flex-col xs:flex-row sm:flex-row justify-between gap-2">

              <span className="text-gray-600">
                Session Price
              </span>

              <span className="font-bold text-lg text-gray-900">
                ₹
                {service?.price ||
                  mentor?.hourly_fee ||
                  500}
              </span>

            </div>

          </div>

          {/* BUTTON */}

          <button
            type="submit"
            disabled={loading || !serviceId}
            className="
              bg-blue-600
              hover:bg-blue-700
              disabled:bg-gray-400
              disabled:cursor-not-allowed
              text-white
              w-full
              py-3
              sm:py-3.5
              rounded-lg
              font-semibold
              transition
              duration-300
              text-sm
              sm:text-base
            "
          >
            {loading
              ? "Processing..."
              : "Confirm Booking & Pay"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default BookingForm;