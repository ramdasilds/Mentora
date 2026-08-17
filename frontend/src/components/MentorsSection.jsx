import { useNavigate } from "react-router-dom";
import RamdasImage from "../assets/Ramdas_image.jpeg";

const mentor = {
  name: "Ramdas Patel",
  role: "Python Fullstack Developer",
};

function MentorsSection() {
  const navigate = useNavigate();

  return (
    <section className="py-14 sm:py-18 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* HEADING */}
        <div className="text-center">
          <span className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Expert Guidance
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-gray-900">
            Meet Our Mentor
          </h2>

          <p className="text-gray-500 mt-3 sm:mt-5 text-sm sm:text-base md:text-lg">
            Learn and grow with practical guidance from an experienced developer.
          </p>
        </div>

        {/* MENTOR CARD */}
        <div className="flex justify-center mt-10 sm:mt-14 md:mt-16">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 sm:p-8 text-center border border-gray-100 hover:-translate-y-2 hover:shadow-2xl transition duration-300">

            {/* PROFILE IMAGE */}
            <div className="flex justify-center">
              <img
                src={RamdasImage}
                alt="Ramdas Patel"
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-blue-100 shadow-md"
              />
            </div>

            {/* NAME */}
            <h3 className="text-2xl sm:text-3xl font-bold mt-5 sm:mt-6 text-gray-900">
              {mentor.name}
            </h3>

            {/* ROLE */}
            <p className="text-blue-600 font-semibold mt-2 text-sm sm:text-base">
              {mentor.role}
            </p>

            {/* DESCRIPTION */}
            <p className="text-gray-500 mt-4 text-sm sm:text-base leading-relaxed">
              Helping students learn Python, Django, React and full-stack
              development with practical project-based guidance.
            </p>

            {/* SKILLS */}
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

            {/* BUTTON */}
            <button
              onClick={() => navigate("/register")}
              className="mt-7 w-full bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition duration-300 font-semibold"
            >
              View Profile
            </button>

          </div>
        </div>

      </div>
    </section>
  );
}

export default MentorsSection;