import { Link, useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-700 text-white overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 md:py-20 lg:py-24">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 lg:gap-16 items-center">

          {/* ================= LEFT ================= */}

          <div className="text-center md:text-left">

            {/* Badge */}

            <span className="inline-block bg-white/20 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm">
              🚀 India's Student Mentorship Platform
            </span>

            {/* Heading */}

            <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold mt-6 sm:mt-8 leading-tight">

              Every Student
              <br />

              Deserves a
              <span className="text-yellow-300">
                {" "}Great Mentor.
              </span>

            </h1>

            {/* Description */}

            <p className="mt-6 sm:mt-8 text-base sm:text-lg text-gray-200 leading-7 sm:leading-8 max-w-2xl mx-auto md:mx-0">

              Mentorazone connects students with verified mentors for
              career guidance, skill development, interview preparation,
              progress tracking, and continuous support.

            </p>

            {/* Buttons */}

            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-3 sm:gap-4 mt-8 sm:mt-10">

              <Link
                to="/register"
                className="w-full sm:w-auto text-center bg-white text-blue-700 font-semibold px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl hover:scale-105 hover:shadow-lg transition duration-300"
              >
                Get Started
              </Link>

              <button
                onClick={() => navigate("/book-mentor")}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl font-semibold transition duration-300 hover:scale-105"
              >
                Find Mentor
              </button>

            </div>

          </div>

          {/* ================= RIGHT ================= */}

          <div className="w-full max-w-xl mx-auto md:max-w-none">

            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 md:p-8 shadow-2xl">

              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
                Student Progress
              </h2>

              <div className="mt-6 sm:mt-8 space-y-5 sm:space-y-6">

                {/* Career Guidance */}

                <div>

                  <div className="flex justify-between items-center text-gray-700 text-sm sm:text-base">

                    <span>Career Guidance</span>

                    <span className="font-semibold">
                      90%
                    </span>

                  </div>

                  <div className="bg-gray-200 h-2.5 sm:h-3 rounded-full mt-2">

                    <div className="bg-blue-600 h-2.5 sm:h-3 rounded-full w-[90%]"></div>

                  </div>

                </div>

                {/* Coding */}

                <div>

                  <div className="flex justify-between items-center text-gray-700 text-sm sm:text-base">

                    <span>Coding</span>

                    <span className="font-semibold">
                      75%
                    </span>

                  </div>

                  <div className="bg-gray-200 h-2.5 sm:h-3 rounded-full mt-2">

                    <div className="bg-green-500 h-2.5 sm:h-3 rounded-full w-[75%]"></div>

                  </div>

                </div>

                {/* Interview */}

                <div>

                  <div className="flex justify-between items-center text-gray-700 text-sm sm:text-base">

                    <span>Interview</span>

                    <span className="font-semibold">
                      60%
                    </span>

                  </div>

                  <div className="bg-gray-200 h-2.5 sm:h-3 rounded-full mt-2">

                    <div className="bg-orange-500 h-2.5 sm:h-3 rounded-full w-[60%]"></div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;