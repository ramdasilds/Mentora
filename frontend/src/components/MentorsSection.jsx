import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import RamdasImage from "../assets/Ramdas_image.jpeg";

function MentorsSection() {
  const navigate = useNavigate();

  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);

  // ==========================================
  // LOAD MENTORS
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

        // ==========================================
        // RAMDAS IMAGE
        // ==========================================

        data = data.map((mentor) => {
          const mentorName = (
            mentor.name || ""
          ).trim().toLowerCase();

          if (mentorName === "ramdas patel") {
            return {
              ...mentor,
              profile_image:
                mentor.profile_image || RamdasImage,
            };
          }

          return mentor;
        });

        // ==========================================
        // IF RAMDAS IS NOT IN DATABASE
        // SHOW RAMDAS FOR NOW
        // ==========================================

        const ramdasExists = data.some(
          (mentor) =>
            (mentor.name || "")
              .trim()
              .toLowerCase() === "ramdas patel"
        );

        if (!ramdasExists) {
          data.unshift({
            id: "ramdas-default",
            name: "Ramdas Patel",
            expertise:
              "Python Fullstack Developer",
            experience: 0,
            college: "",
            hourly_fee: 0,
            about:
              "Helping students learn Python, Django, React and full-stack development with practical project-based guidance.",
            profile_image: RamdasImage,
            isDefault: true,
          });
        }

        setMentors(data);

      } catch (error) {
        console.error(
          "Mentors Loading Error:",
          error
        );

        // ==========================================
        // FALLBACK RAMDAS
        // ==========================================

        setMentors([
          {
            id: "ramdas-default",
            name: "Ramdas Patel",
            expertise:
              "Python Fullstack Developer",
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

    loadMentors();
  }, []);

  // ==========================================
  // VIEW PROFILE
  // ==========================================

  const handleViewProfile = (mentor) => {
    // Default Ramdas profile
    if (mentor.isDefault) {
      navigate("/register");
      return;
    }

    // Database mentor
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
            MENTOR CARDS
        ========================================== */}

        <div className="flex flex-wrap justify-center gap-6 mt-10 sm:mt-14 md:mt-16">

          {mentors.map((mentor) => {

            const isRamdas =
              (mentor.name || "")
                .trim()
                .toLowerCase() === "ramdas patel";

            const image =
              isRamdas
                ? RamdasImage
                : mentor.profile_image ||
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
                    "Learn and grow with practical project-based mentoring and career guidance."}

                </p>

                {/* ==========================================
                    EXPERIENCE
                ========================================== */}

                {mentor.experience > 0 && (
                  <p className="text-gray-600 mt-4 text-sm">
                    <strong>
                      Experience:
                    </strong>{" "}
                    {mentor.experience} Years
                  </p>
                )}

                {/* ==========================================
                    SKILLS - RAMDAS
                ========================================== */}

                {isRamdas && (
                  <div className="flex flex-wrap justify-center gap-2 mt-5">

                    <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs sm:text-sm">
                      Python
                    </span>

                    <span className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs sm:text-sm">
                      Django
                    </span>

                    <span className="bg-purple-50 text-purple-600 px-3 py-1 rounded-full text-xs sm:text-sm">
                      React
                    </span>

                    <span className="bg-orange-50 text-orange-600 px-3 py-1 rounded-full text-xs sm:text-sm">
                      MySQL
                    </span>

                  </div>
                )}

                {/* ==========================================
                    BUTTON
                ========================================== */}

                <button
                  onClick={() =>
                    handleViewProfile(mentor)
                  }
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

      </div>

    </section>
  );
}

export default MentorsSection;