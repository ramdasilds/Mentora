import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function MentorsSection() {
  const navigate = useNavigate();

  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);

  // ==========================================
  // LOAD REGISTERED MENTORS FROM DATABASE
  // ==========================================

  useEffect(() => {
    const loadMentors = async () => {
      try {
        const response = await api.get("mentors/");

        let data = response.data;

        // DRF pagination support
        if (response.data?.results) {
          data = response.data.results;
        }

        // Make sure data is an array
        if (!Array.isArray(data)) {
          data = [];
        }

        setMentors(data);

      } catch (error) {
        console.error("Mentors Loading Error:", error);

        // No dummy mentor
        setMentors([]);

      } finally {
        setLoading(false);
      }
    };

    loadMentors();
  }, []);

  // ==========================================
  // VIEW PROFILE
  // ==========================================

  const handleViewProfile = (mentor) => {
    navigate(`/mentor/${mentor.id}`);
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <section className="py-14 sm:py-18 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <div className="text-center">

            <span className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Expert Guidance
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
              Meet Our Mentors
            </h2>

            <div className="mt-10 flex justify-center">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
            </div>

          </div>

        </div>
      </section>
    );
  }

  return (
    <section className="py-14 sm:py-18 md:py-24 bg-gray-50">

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* ==========================================
            HEADING
        ========================================== */}

        <div className="text-center">

          <span className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Expert Guidance
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-gray-900">
            Meet Our Mentors
          </h2>

          <p className="text-gray-500 mt-3 sm:mt-5 text-sm sm:text-base md:text-lg">
            Learn and grow with practical guidance from experienced mentors.
          </p>

        </div>

        {/* ==========================================
            NO MENTORS
        ========================================== */}

        {mentors.length === 0 ? (

          <div className="text-center mt-12">

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 max-w-xl mx-auto">

              <h3 className="text-xl sm:text-2xl font-bold text-gray-800">
                No mentors available yet
              </h3>

              <p className="text-gray-500 mt-3">
                Our mentors will appear here after they complete their
                registration.
              </p>

            </div>

          </div>

        ) : (

          /* ==========================================
              MENTOR CARDS
          ========================================== */

          <div className="flex flex-wrap justify-center gap-6 mt-10 sm:mt-14 md:mt-16">

            {mentors.map((mentor) => {

              const image =
                mentor.profile_image ||
                "https://via.placeholder.com/300x300?text=Mentor";

              return (
                <div
                  key={mentor.id}
                  className="
                    w-full
                    max-w-md
                    bg-white
                    rounded-2xl
                    shadow-lg
                    p-6
                    sm:p-8
                    text-center
                    border
                    border-gray-100
                    hover:-translate-y-2
                    hover:shadow-2xl
                    transition
                    duration-300
                  "
                >

                  {/* ==========================================
                      PROFILE IMAGE
                  ========================================== */}

                  <div className="flex justify-center">

                    <img
                      src={image}
                      alt={mentor.name || "Mentor"}
                      className="
                        w-28
                        h-28
                        sm:w-32
                        sm:h-32
                        rounded-full
                        object-cover
                        border-4
                        border-blue-100
                        shadow-md
                      "
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://via.placeholder.com/300x300?text=Mentor";
                      }}
                    />

                  </div>

                  {/* ==========================================
                      NAME
                  ========================================== */}

                  <h3 className="text-2xl sm:text-3xl font-bold mt-5 sm:mt-6 text-gray-900">
                    {mentor.name || "Mentor"}
                  </h3>

                  {/* ==========================================
                      EXPERTISE
                  ========================================== */}

                  <p className="text-blue-600 font-semibold mt-2 text-sm sm:text-base">
                    {mentor.expertise || "Professional Mentor"}
                  </p>

                  {/* ==========================================
                      DESCRIPTION
                  ========================================== */}

                  <p className="text-gray-500 mt-4 text-sm sm:text-base leading-relaxed">
                    {mentor.about ||
                      "Learn and grow with practical mentoring and career guidance."}
                  </p>

                  {/* ==========================================
                      EXPERIENCE
                  ========================================== */}

                  {mentor.experience > 0 && (
                    <p className="text-gray-600 mt-4 text-sm">
                      <strong>Experience:</strong>{" "}
                      {mentor.experience} Years
                    </p>
                  )}

                  {/* ==========================================
                      COLLEGE
                  ========================================== */}

                  {mentor.college && (
                    <p className="text-gray-500 mt-2 text-sm">
                      <strong>College:</strong>{" "}
                      {mentor.college}
                    </p>
                  )}

                  {/* ==========================================
                      HOURLY FEE
                  ========================================== */}

                  {mentor.hourly_fee && (
                    <p className="text-green-600 font-semibold mt-3">
                      ₹{mentor.hourly_fee} / hour
                    </p>
                  )}

                  {/* ==========================================
                      BUTTON
                  ========================================== */}

                  <button
                    onClick={() => handleViewProfile(mentor)}
                    className="
                      mt-7
                      w-full
                      bg-blue-600
                      text-white
                      px-6
                      py-3
                      rounded-xl
                      hover:bg-blue-700
                      transition
                      duration-300
                      font-semibold
                    "
                  >
                    View Profile
                  </button>

                </div>
              );
            })}

          </div>

        )}

      </div>

    </section>
  );
}

export default MentorsSection;