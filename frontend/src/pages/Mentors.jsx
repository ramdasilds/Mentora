import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import RamdasImage from "../assets/Ramdas_image.jpeg";

import {
  FaSearch,
  FaUserGraduate,
  FaStar,
  FaBookOpen,
  FaRupeeSign,
} from "react-icons/fa";

function Mentors() {
  const navigate = useNavigate();

  const [mentors, setMentors] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // =====================================================
  // BACKEND URL
  // =====================================================

  const BACKEND_URL = "https://mentora-backend-rl2k.onrender.com";

  // =====================================================
  // SEO
  // =====================================================

  useEffect(() => {
    document.title = "Expert Mentors | Mentorazone";

    const description =
      "Find experienced mentors on Mentorazone. Learn from verified industry professionals, improve your skills, prepare for interviews, build projects and grow your career.";

    let metaDescription = document.querySelector(
      'meta[name="description"]'
    );

    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }

    metaDescription.setAttribute("content", description);

    let canonical = document.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute(
      "href",
      "https://mentorazone.com/mentors"
    );

    return () => {
      document.title =
        "Mentorazone | Student Mentorship Platform";
    };
  }, []);

  // =====================================================
  // LOAD MENTORS
  // =====================================================

  useEffect(() => {
    loadMentors();
  }, []);

  const loadMentors = async () => {
    try {
      const res = await api.get("mentors/");

      let mentorData = res.data;

      // DRF pagination support
      if (res.data?.results) {
        mentorData = res.data.results;
      }

      if (!Array.isArray(mentorData)) {
        mentorData = [];
      }

      // =================================================
      // NORMALIZE IMAGE URL
      // =================================================

      mentorData = mentorData.map((mentor) => {
        const name = (mentor.name || "")
          .trim()
          .toLowerCase();

        let image = mentor.profile_image;

        // -------------------------------------------------
        // RAMDAS LOCAL IMAGE FALLBACK
        // -------------------------------------------------

        if (name === "ramdas patel" && !image) {
          image = RamdasImage;
        }

        // -------------------------------------------------
        // IMAGE URL HANDLING
        // -------------------------------------------------

        if (image && typeof image === "string") {
          image = image.trim();

          /*
           * Cloudinary / external URL
           *
           * Example:
           * https://res.cloudinary.com/...
           *
           * Keep it exactly as received.
           */

          if (
            image.startsWith("https://") ||
            image.startsWith("http://") ||
            image.startsWith("blob:") ||
            image.startsWith("data:")
          ) {
            // Keep original URL
          }

          /*
           * Django media path
           *
           * Example:
           * mentors/profile.jpg
           */

          else {
            image =
              `${BACKEND_URL}/media/${image.replace(
                /^\/+/,
                ""
              )}`;
          }
        }

        return {
          ...mentor,
          profile_image: image,
        };
      });

      // =================================================
      // RAMDAS FALLBACK
      // =================================================

      const ramdasExists = mentorData.some(
        (mentor) =>
          (mentor.name || "")
            .trim()
            .toLowerCase() === "ramdas patel"
      );

      if (!ramdasExists) {
        mentorData.unshift({
          id: "ramdas-default",
          name: "Ramdas Patel",
          expertise: "Python Fullstack Developer",
          experience: 0,
          college: "",
          hourly_fee: 0,
          about:
            "Helping students learn Python, Django, React and full-stack development with practical project-based guidance.",
          profile_image: RamdasImage,
          isDefault: true,
        });
      }

      console.log("Mentors API:", mentorData);

      setMentors(mentorData);
    } catch (err) {
      console.log(
        "Failed to load mentors:",
        err.response?.data || err
      );

      // =================================================
      // FALLBACK
      // =================================================

      setMentors([
        {
          id: "ramdas-default",
          name: "Ramdas Patel",
          expertise: "Python Fullstack Developer",
          experience: 0,
          college: "",
          hourly_fee: 0,
          about:
            "Helping students learn Python, Django, React and full-stack development with practical project-based guidance.",
          profile_image: RamdasImage,
          isDefault: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // SEARCH
  // =====================================================

  const filteredMentors = mentors.filter((mentor) => {
    const searchText = search.toLowerCase();

    return (
      (mentor.name || "")
        .toLowerCase()
        .includes(searchText) ||
      (mentor.expertise || "")
        .toLowerCase()
        .includes(searchText) ||
      (mentor.college || "")
        .toLowerCase()
        .includes(searchText)
    );
  });

  // =====================================================
  // IMAGE ERROR
  // =====================================================

  const handleImageError = (e, mentor) => {
    const name = (mentor?.name || "")
      .trim()
      .toLowerCase();

    console.log(
      "Mentor image failed:",
      e.currentTarget.src
    );

    // -------------------------------------------------
    // RAMDAS LOCAL FALLBACK
    // -------------------------------------------------

    if (name === "ramdas patel") {
      e.currentTarget.src = RamdasImage;
      return;
    }

    // -------------------------------------------------
    // DEFAULT PLACEHOLDER
    // -------------------------------------------------

    e.currentTarget.style.display = "none";

    const parent = e.currentTarget.parentElement;

    if (parent) {
      parent.classList.add(
        "flex",
        "items-center",
        "justify-center",
        "bg-gray-200"
      );

      parent.innerHTML = `
        <div class="text-center text-gray-500">
          <div class="text-6xl mb-3">👤</div>
          <p class="font-semibold">Mentor</p>
        </div>
      `;
    }
  };

  // =====================================================
  // VIEW PROFILE
  // =====================================================

  const handleViewProfile = (mentor) => {
    if (mentor.isDefault) {
      navigate("/register");
      return;
    }

    navigate(`/mentor/${mentor.id}`);
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <section className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 text-white">
          <div className="max-w-7xl mx-auto px-6 py-24 text-center">
            <h1 className="text-5xl md:text-6xl font-bold">
              Meet Our Expert Mentors
            </h1>

            <p className="text-xl mt-6 text-gray-200 max-w-3xl mx-auto">
              Find experienced and verified mentors on
              Mentorazone.
            </p>

            <div className="flex justify-center mt-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-white"></div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // =====================================================
  // MAIN
  // =====================================================

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* =====================================================
          HERO
      ====================================================== */}

      <section className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">

          <h1 className="text-5xl md:text-6xl font-bold">
            Meet Our Expert Mentors
          </h1>

          <p className="text-xl mt-6 text-gray-200 max-w-3xl mx-auto">
            Find experienced and verified mentors on
            Mentorazone. Learn directly from industry
            professionals, improve your skills, prepare for
            interviews and accelerate your career.
          </p>

          <div className="relative max-w-2xl mx-auto mt-12">

            <FaSearch className="absolute left-5 top-5 text-gray-500 text-xl" />

            <input
              type="text"
              placeholder="Search Mentor..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              aria-label="Search mentors"
              className="w-full pl-14 pr-6 py-5 rounded-2xl text-gray-800 text-lg shadow-lg outline-none focus:ring-4 focus:ring-blue-300"
            />

          </div>
        </div>
      </section>

      {/* =====================================================
          STATS
      ====================================================== */}

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-4 gap-8">

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <h2 className="text-5xl font-bold text-blue-700">
                {mentors.length}+
              </h2>

              <p className="mt-3 text-gray-600">
                Expert Mentors
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <h2 className="text-5xl font-bold text-green-600">
                1000+
              </h2>

              <p className="mt-3 text-gray-600">
                Sessions Completed
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <h2 className="text-5xl font-bold text-purple-600">
                500+
              </h2>

              <p className="mt-3 text-gray-600">
                Students
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <h2 className="text-5xl font-bold text-yellow-500">
                4.9★
              </h2>

              <p className="mt-3 text-gray-600">
                Average Rating
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* =====================================================
          MENTOR CARDS
      ====================================================== */}

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">

          {filteredMentors.length === 0 ? (

            <div className="bg-white rounded-3xl shadow-lg p-12 text-center">

              <FaSearch className="text-5xl text-gray-300 mx-auto mb-5" />

              <h2 className="text-2xl font-bold text-gray-700">
                No mentors found
              </h2>

              <p className="text-gray-500 mt-3">
                Try searching with a different mentor name.
              </p>

            </div>

          ) : (

            <div className="grid md:grid-cols-3 gap-8">

              {filteredMentors.map((mentor) => {

                const isRamdas =
                  (mentor.name || "")
                    .trim()
                    .toLowerCase() === "ramdas patel";

                // =================================================
                // FINAL IMAGE
                // =================================================

                let mentorImage =
                  mentor.profile_image;

                if (isRamdas && !mentorImage) {
                  mentorImage = RamdasImage;
                }

                return (

                  <article
                    key={mentor.id}
                    className="bg-white rounded-3xl shadow-xl overflow-hidden hover:-translate-y-2 transition duration-300"
                  >

                    {/* =================================================
                        IMAGE
                    ================================================= */}

                    <div className="w-full h-72 bg-gray-200 overflow-hidden">

                      {mentorImage ? (

                        <img
                          src={mentorImage}
                          alt={`${
                            mentor.name ||
                            "Mentorazone Mentor"
                          } - Expert Mentor`}
                          title={`${
                            mentor.name ||
                            "Mentorazone Mentor"
                          } - Mentorazone`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={(e) =>
                            handleImageError(
                              e,
                              mentor
                            )
                          }
                          className="w-full h-full object-cover object-top"
                        />

                      ) : (

                        <div className="w-full h-full flex items-center justify-center bg-gray-200">

                          <div className="text-center text-gray-500">

                            <div className="text-6xl mb-3">
                              👤
                            </div>

                            <p className="font-semibold">
                              Mentor
                            </p>

                          </div>

                        </div>

                      )}

                    </div>

                    {/* =================================================
                        DETAILS
                    ================================================= */}

                    <div className="p-7">

                      <h2 className="text-2xl font-bold">
                        {mentor.name ||
                          "Mentorazone Mentor"}
                      </h2>

                      <p className="text-blue-600 font-semibold mt-2">
                        {mentor.expertise ||
                          "Professional Mentor"}
                      </p>

                      <div className="mt-5 space-y-3">

                        <p className="flex items-center gap-3">
                          <FaUserGraduate className="text-blue-600" />

                          {mentor.college ||
                            "Experienced Professional"}
                        </p>

                        <p className="flex items-center gap-3">
                          <FaBookOpen className="text-green-600" />

                          {mentor.experience || 0} Years
                          Experience
                        </p>

                        <p className="flex items-center gap-3">
                          <FaRupeeSign className="text-purple-600" />

                          ₹ {mentor.hourly_fee || 0} /
                          Session
                        </p>

                        <p className="flex items-center gap-3">
                          <FaStar className="text-yellow-500" />

                          {mentor.average_rating || 4.9}

                          {" "}

                          (
                          {mentor.total_reviews || 120}
                          {" "}
                          Reviews)
                        </p>

                      </div>

                      <div className="flex gap-4 mt-8">

                        <button
                          onClick={() =>
                            handleViewProfile(
                              mentor
                            )
                          }
                          className="w-full bg-gray-700 hover:bg-gray-800 text-white py-3 rounded-xl transition"
                        >
                          View Profile
                        </button>

                      </div>

                    </div>

                  </article>

                );
              })}

            </div>

          )}

        </div>
      </section>

      {/* =====================================================
          WHY CHOOSE OUR MENTORS
      ====================================================== */}

      <section className="bg-white py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-14">
            Why Choose Our Mentors?
          </h2>

          <div className="grid md:grid-cols-4 gap-8">

            <div className="bg-gray-50 rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition">

              <div className="text-5xl mb-5">
                🎓
              </div>

              <h3 className="text-2xl font-bold mb-3">
                Verified Experts
              </h3>

              <p className="text-gray-600">
                Learn from carefully verified professionals
                and experienced mentors.
              </p>

            </div>

            <div className="bg-gray-50 rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition">

              <div className="text-5xl mb-5">
                💼
              </div>

              <h3 className="text-2xl font-bold mb-3">
                Industry Experience
              </h3>

              <p className="text-gray-600">
                Get practical guidance from mentors working
                in different industries and companies.
              </p>

            </div>

            <div className="bg-gray-50 rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition">

              <div className="text-5xl mb-5">
                ⭐
              </div>

              <h3 className="text-2xl font-bold mb-3">
                High Ratings
              </h3>

              <p className="text-gray-600">
                Learn from mentors through successful
                mentorship sessions and valuable reviews.
              </p>

            </div>

            <div className="bg-gray-50 rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition">

              <div className="text-5xl mb-5">
                📈
              </div>

              <h3 className="text-2xl font-bold mb-3">
                Career Growth
              </h3>

              <p className="text-gray-600">
                Build skills, crack interviews and accelerate
                your career with expert guidance.
              </p>

            </div>

          </div>
        </div>

      </section>

      {/* =====================================================
          BECOME MENTOR
      ====================================================== */}

      <section className="bg-gradient-to-r from-indigo-700 to-blue-700 text-white py-24">

        <div className="max-w-5xl mx-auto text-center px-6">

          <h2 className="text-5xl font-bold">
            Want to Inspire Students?
          </h2>

          <p className="text-xl mt-6 text-gray-200">
            Share your knowledge and help students achieve
            their dreams by becoming a mentor on Mentorazone.
          </p>

          <button
            onClick={() =>
              navigate("/register")
            }
            className="bg-white text-blue-700 font-bold px-10 py-4 rounded-xl mt-10 hover:scale-105 transition"
          >
            Become a Mentor
          </button>

        </div>

      </section>

      {/* =====================================================
          FINAL CTA
      ====================================================== */}

      <section className="py-24">

        <div className="max-w-6xl mx-auto px-6">

          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 rounded-3xl text-white p-16 text-center shadow-2xl">

            <h2 className="text-5xl font-bold">
              Ready to Find Your Mentor?
            </h2>

            <p className="text-xl mt-6 text-gray-200">
              Connect with expert mentors and start your
              learning journey today.
            </p>

            <div className="flex flex-wrap justify-center gap-5 mt-10">

              <button
                onClick={() =>
                  navigate("/book-mentor")
                }
                className="bg-white text-blue-700 font-bold px-8 py-4 rounded-xl hover:scale-105 transition"
              >
                Find Mentor
              </button>

              <button
                onClick={() =>
                  window.open(
                    "https://wa.me/917080344938",
                    "_blank"
                  )
                }
                className="bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-4 rounded-xl transition"
              >
                WhatsApp
              </button>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Mentors;