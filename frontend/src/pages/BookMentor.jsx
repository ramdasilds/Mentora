import { useEffect, useState } from "react";
import api from "../api/axios";
import {
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import {
  FaStar,
  FaCheckCircle,
} from "react-icons/fa";

function BookMentor() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // ==========================================
  // URL PARAMETERS
  // ==========================================

  const serviceFromUrl = searchParams.get("service");
  const mentorFromProfile = searchParams.get("mentor");

  // ==========================================
  // STATE
  // ==========================================

  const [mentors, setMentors] = useState([]);
  const [services, setServices] = useState([]);

  // Service URL se automatically select hoga
  const [selectedService, setSelectedService] = useState(
    serviceFromUrl ? String(serviceFromUrl) : ""
  );

  const [selectedMentor, setSelectedMentor] = useState(
    mentorFromProfile ? String(mentorFromProfile) : ""
  );

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // LOAD DATA
  // ==========================================

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      // ======================================
      // LOAD SERVICES
      // ======================================

      const serviceResponse = await api.get("services/");

      console.log("Services:", serviceResponse.data);

      setServices(serviceResponse.data);

      // ======================================
      // VERIFY SERVICE FROM URL
      // ======================================

      if (serviceFromUrl) {
        const serviceExists = serviceResponse.data.some(
          (service) =>
            String(service.id) === String(serviceFromUrl)
        );

        if (serviceExists) {
          setSelectedService(String(serviceFromUrl));
        } else {
          console.warn(
            "Service not found:",
            serviceFromUrl
          );

          setSelectedService("");
        }
      }

      // ======================================
      // LOAD MENTORS
      // ======================================

      const mentorResponse = await api.get("mentors/");

      console.log("Mentors:", mentorResponse.data);

      const mentorsWithRating = await Promise.all(
        mentorResponse.data.map(async (mentor) => {
          try {
            const ratingRes = await api.get(
              `reviews/rating/${mentor.id}/`
            );

            return {
              ...mentor,
              average: ratingRes.data.average || 0,
              total: ratingRes.data.total || 0,
            };
          } catch (err) {
            return {
              ...mentor,
              average: 0,
              total: 0,
            };
          }
        })
      );

      setMentors(mentorsWithRating);

      // ======================================
      // MENTOR FROM PROFILE
      // ======================================

      if (mentorFromProfile) {
        const mentorExists =
          mentorsWithRating.some(
            (mentor) =>
              String(mentor.id) ===
              String(mentorFromProfile)
          );

        if (mentorExists) {
          setSelectedMentor(
            String(mentorFromProfile)
          );
        }
      }
    } catch (err) {
      console.error(
        "Error loading data:",
        err.response?.data || err.message
      );

      setError(
        "❌ Failed to load services or mentors. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // VIEW PROFILE
  // ==========================================

  const handleViewProfile = (mentorId) => {
    navigate(`/mentor/${mentorId}`);
  };

  // ==========================================
  // SELECT SERVICE
  // ==========================================

  const handleSelectService = (serviceId) => {
    setSelectedService(String(serviceId));

    // URL bhi update kar do
    navigate(`/book-mentor?service=${serviceId}`, {
      replace: true,
    });
  };

  // ==========================================
  // SELECT MENTOR
  // ==========================================

  const handleSelectMentor = (mentorId) => {
    if (!selectedService) {
      alert("⚠️ Please select a service first.");
      return;
    }

    setSelectedMentor(String(mentorId));
  };

  // ==========================================
  // BOOK NOW
  // ==========================================

  const handleBookNow = (mentorId) => {
    // Service check
    if (!selectedService) {
      alert("⚠️ Please select a service first.");
      return;
    }

    // Mentor check
    if (
      !selectedMentor ||
      String(selectedMentor) !== String(mentorId)
    ) {
      alert("⚠️ Please select this mentor first.");
      return;
    }

    // Login check
    const token = localStorage.getItem("access");

    if (!token) {
      navigate("/login", {
        state: {
          fromBooking: true,
          mentorId: mentorId,
          serviceId: selectedService,
        },
      });

      return;
    }

    // ======================================
    // GO TO BOOKING PAGE
    // ======================================

    navigate(
      `/booking/${mentorId}?service=${selectedService}`
    );
  };

  // ==========================================
  // RETRY
  // ==========================================

  const handleRetry = () => {
    loadData();
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="text-3xl mb-3">
            ⏳
          </div>

          <h2 className="text-xl font-semibold">
            Loading services and mentors...
          </h2>
        </div>
      </div>
    );
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">

          <p className="text-red-600 text-lg mb-4">
            {error}
          </p>

          <button
            onClick={handleRetry}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
          >
            🔄 Try Again
          </button>

        </div>
      </div>
    );
  }

  // ==========================================
  // SELECTED SERVICE
  // ==========================================

  const selectedServiceData = services.find(
    (service) =>
      String(service.id) ===
      String(selectedService)
  );

  // ==========================================
  // SELECTED MENTOR
  // ==========================================

  const selectedMentorData = mentors.find(
    (mentor) =>
      String(mentor.id) ===
      String(selectedMentor)
  );

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">

      {/* =====================================
          HEADER
      ===================================== */}

      <div className="text-center mb-12">

        <h1 className="text-4xl font-bold mb-4">
          Find Your Mentor 👨‍🏫
        </h1>

        <p className="text-gray-600 text-lg">
          Choose your mentor and continue with your booking.
        </p>

      </div>

      {/* =====================================
          STEP 1 - SERVICE
      ===================================== */}

      <section className="mb-14">

        <div className="flex items-center gap-3 mb-6">

          <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
            1
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              Selected Service
            </h2>

            <p className="text-gray-500">
              Your selected mentorship service.
            </p>
          </div>

        </div>

        {/* =====================================
            SERVICE SELECTED FROM SERVICES PAGE
        ===================================== */}

        {selectedServiceData ? (

          <div className="bg-green-50 border-2 border-green-300 rounded-2xl p-6">

            <div className="flex items-center justify-between flex-wrap gap-4">

              <div>

                <div className="flex items-center gap-2">

                  <FaCheckCircle className="text-green-600 text-xl" />

                  <span className="text-green-700 font-semibold">
                    Service Selected
                  </span>

                </div>

                <h3 className="text-2xl font-bold text-gray-800 mt-3">
                  {selectedServiceData.name}
                </h3>

                <p className="text-gray-600 mt-2">
                  {selectedServiceData.description}
                </p>

                <div className="flex gap-4 mt-4 flex-wrap">

                  <span className="bg-white px-4 py-2 rounded-lg font-semibold text-blue-600">
                    ₹{selectedServiceData.price}
                  </span>

                  <span className="bg-white px-4 py-2 rounded-lg text-gray-600">
                    {selectedServiceData.duration} minutes
                  </span>

                  <span className="bg-white px-4 py-2 rounded-lg text-gray-600 capitalize">
                    {selectedServiceData.category}
                  </span>

                </div>

              </div>

              {/* CHANGE SERVICE */}

              <button
                onClick={() => setSelectedService("")}
                className="bg-gray-700 hover:bg-gray-800 text-white px-5 py-2 rounded-lg font-semibold"
              >
                Change Service
              </button>

            </div>

          </div>

        ) : (

          /* =====================================
             NO SERVICE SELECTED
          ===================================== */

          <div>

            <div className="bg-orange-50 border border-orange-200 rounded-xl p-5 mb-6">

              <p className="text-orange-700 font-semibold">
                ⚠️ No service selected.
              </p>

              <p className="text-orange-600 text-sm mt-1">
                Please select a service before choosing a mentor.
              </p>

            </div>

            {/* SERVICE LIST */}

            {services.length > 0 && (

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                {services.map((service) => (

                  <button
                    key={service.id}
                    type="button"
                    onClick={() =>
                      handleSelectService(service.id)
                    }
                    className="text-left bg-white rounded-2xl p-6 border-2 border-gray-200 hover:border-blue-400 hover:shadow-lg transition"
                  >

                    <h3 className="text-xl font-bold">
                      {service.name}
                    </h3>

                    <span className="inline-block mt-3 bg-gray-100 px-3 py-1 rounded-full text-sm capitalize">
                      {service.category}
                    </span>

                    <p className="text-gray-600 mt-4">
                      {service.description}
                    </p>

                    <div className="flex justify-between items-center mt-5">

                      <span className="text-blue-600 font-bold text-xl">
                        ₹{service.price}
                      </span>

                      <span className="text-gray-500 text-sm">
                        {service.duration} minutes
                      </span>

                    </div>

                    <div className="mt-4 text-blue-600 font-semibold">
                      Select Service →
                    </div>

                  </button>

                ))}

              </div>
            )}

          </div>
        )}

      </section>

      {/* =====================================
          STEP 2 - SELECT MENTOR
      ===================================== */}

      <section>

        <div className="flex items-center gap-3 mb-6">

          <div className="w-10 h-10 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold">
            2
          </div>

          <div>

            <h2 className="text-2xl font-bold">
              Select Your Mentor
            </h2>

            <p className="text-gray-500">
              Choose the mentor you want to learn from.
            </p>

          </div>

        </div>

        {/* SERVICE WARNING */}

        {!selectedService && (

          <div className="bg-orange-50 border border-orange-200 rounded-xl p-5 mb-8">

            <p className="text-orange-700 font-semibold">
              ⚠️ Please select a service first.
            </p>

            <p className="text-orange-600 text-sm mt-1">
              Select a service above to enable mentor selection.
            </p>

          </div>

        )}

        {/* SELECTED MENTOR */}

        {selectedMentorData && selectedService && (

          <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 mb-8">

            <p className="text-purple-700 font-semibold">
              👨‍🏫 Mentor Selected
            </p>

            <p className="text-purple-900 mt-1">
              {selectedMentorData.name}
            </p>

          </div>

        )}

        {/* =====================================
            NO MENTORS
        ===================================== */}

        {mentors.length === 0 ? (

          <div className="text-center py-12">

            <p className="text-xl text-gray-500">
              No mentors available at the moment.
            </p>

          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {mentors.map((mentor) => {

              const isMentorSelected =
                String(selectedMentor) ===
                String(mentor.id);

              return (

                <div
                  key={mentor.id}
                  className={`bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition border-2 ${
                    isMentorSelected
                      ? "border-purple-600 shadow-xl"
                      : "border-transparent"
                  }`}
                >

                  {/* PROFILE IMAGE */}

                  <div className="flex justify-center mb-5">

                    {mentor.profile_image ? (

                      <img
  src={
    mentor.profile_image?.startsWith("http")
      ? mentor.profile_image
      : `${import.meta.env.VITE_API_URL.replace(/\/api\/?$/, "")}${
          mentor.profile_image?.startsWith("/")
            ? mentor.profile_image
            : `/${mentor.profile_image}`
        }`
  }
  alt={mentor.name || "Mentor"}
  className="w-28 h-28 rounded-full object-cover border-4 border-blue-100"
  onError={(e) => {
    e.currentTarget.style.display = "none";
  }}
/>

                    ) : (

                      <div className="w-28 h-28 rounded-full bg-blue-100 flex items-center justify-center text-4xl">
                        👨‍🏫
                      </div>

                    )}

                  </div>

                  {/* NAME */}

                  <h2 className="text-2xl font-bold text-center">
                    {mentor.name}
                  </h2>

                  {/* EXPERTISE */}

                  <p className="mt-4">
                    <strong>Expertise:</strong>{" "}
                    {mentor.expertise}
                  </p>

                  {/* EXPERIENCE */}

                  <p className="mt-2">
                    <strong>Experience:</strong>{" "}
                    {mentor.experience} Years
                  </p>

                  {/* COLLEGE */}

                  <p className="mt-2">
                    <strong>College:</strong>{" "}
                    {mentor.college}
                  </p>

                  {/* FEE */}

                  <p className="text-green-600 font-bold text-lg mt-3">
                    ₹{mentor.hourly_fee}/hour
                  </p>

                  {/* RATING */}

                  <div className="flex items-center gap-2 mt-3">

                    <FaStar className="text-yellow-500" />

                    <span className="font-semibold">
                      {Number(mentor.average).toFixed(1)}
                    </span>

                    <span className="text-gray-500">
                      ({mentor.total} Reviews)
                    </span>

                  </div>

                  {/* VIEW PROFILE */}

                  <button
                    onClick={() =>
                      handleViewProfile(mentor.id)
                    }
                    className="bg-gray-700 hover:bg-gray-800 text-white w-full py-2 rounded-lg mt-5 transition"
                  >
                    View Profile
                  </button>

                  {/* SELECT MENTOR */}

                  <button
                    onClick={() =>
                      handleSelectMentor(mentor.id)
                    }
                    disabled={!selectedService}
                    className={`w-full py-2 rounded-lg mt-3 transition font-semibold ${
                      !selectedService
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : isMentorSelected
                        ? "bg-purple-700 text-white"
                        : "bg-purple-600 hover:bg-purple-700 text-white"
                    }`}
                  >

                    {isMentorSelected
                      ? "✓ Mentor Selected"
                      : "Select Mentor"}

                  </button>

                  {/* BOOK NOW */}

                  <button
                    onClick={() =>
                      handleBookNow(mentor.id)
                    }
                    disabled={
                      !selectedService ||
                      String(selectedMentor) !==
                        String(mentor.id)
                    }
                    className={`w-full py-2 rounded-lg mt-3 transition font-semibold ${
                      selectedService &&
                      String(selectedMentor) ===
                        String(mentor.id)
                        ? "bg-blue-600 hover:bg-blue-700 text-white"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >

                    {selectedService &&
                    String(selectedMentor) ===
                      String(mentor.id)
                      ? "Book Now"
                      : "Select Mentor First"}

                  </button>

                </div>

              );
            })}

          </div>

        )}

      </section>

    </div>
  );
}

export default BookMentor;