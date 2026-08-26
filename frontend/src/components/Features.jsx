import {
  FaUserGraduate,
  FaComments,
  FaChartLine,
  FaBookOpen,
} from "react-icons/fa";

const features = [
  {
    icon: <FaUserGraduate size={40} />,
    title: "Personal Mentor",
    desc: "Get your own dedicated mentor.",
  },
  {
    icon: <FaComments size={40} />,
    title: "Live Chat",
    desc: "Connect anytime with your mentor.",
  },
  {
    icon: <FaChartLine size={40} />,
    title: "Progress Tracking",
    desc: "Track your learning journey.",
  },
  {
    icon: <FaBookOpen size={40} />,
    title: "Career Guidance",
    desc: "Plan your future with experts.",
  },
];

function Features() {
  return (
    <section className="py-14 sm:py-18 md:py-24 bg-white">

      {/* HEADING */}
      <div className="text-center mb-10 sm:mb-12 md:mb-16 px-4">

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
          Why Choose Mentorazone?
        </h2>

        <p className="text-gray-500 mt-3 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base md:text-lg">
          Everything you need to grow your skills, build your career,
          and achieve your goals.
        </p>

      </div>

      {/* FEATURES */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 md:gap-8 px-4 sm:px-6">

        {features.map((item, index) => (
          <div
            key={index}
            className="shadow-lg rounded-xl p-6 sm:p-7 md:p-8 text-center hover:shadow-2xl hover:-translate-y-1 transition duration-300"
          >

            {/* ICON */}
            <div className="text-blue-600 mb-4 sm:mb-5 flex justify-center">
              {item.icon}
            </div>

            {/* TITLE */}
            <h3 className="text-xl sm:text-2xl font-semibold mb-2 sm:mb-3">
              {item.title}
            </h3>

            {/* DESCRIPTION */}
            <p className="text-gray-500 text-sm sm:text-base leading-6">
              {item.desc}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Features;