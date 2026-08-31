const reasons = [
  {
    title: "Experienced Mentors",
    emoji: "👨‍🏫",
  },
  {
    title: "1-to-1 Guidance",
    emoji: "🤝",
  },
  {
    title: "Career Planning",
    emoji: "🎯",
  },
  {
    title: "Interview Preparation",
    emoji: "💼",
  },
  {
    title: "Progress Tracking",
    emoji: "📈",
  },
  {
    title: "Live Chat Support",
    emoji: "💬",
  },
  {
    title: "Resume Review",
    emoji: "📄",
  },
  {
    title: "Placement Assistance",
    emoji: "🚀",
  },
];

function WhyChoose() {
  return (
    <section className="py-14 sm:py-18 md:py-24 bg-blue-700 text-white">

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* HEADING */}
        <div className="text-center">

          <span className="inline-block bg-white/10 border border-white/20 text-blue-100 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Why Mentorazone
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            Why Students Choose Mentorazone
          </h2>

          <p className="mt-4 text-blue-100 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Everything students need to learn, grow, prepare and achieve their
            career goals with confidence.
          </p>

        </div>

        {/* REASONS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-8 sm:mt-10 md:mt-12">

          {reasons.map((item) => (
            <div
              key={item.title}
              className="
                group
                flex
                items-center
                gap-3
                bg-white
                text-gray-800
                rounded-xl
                p-4
                sm:p-5
                shadow-lg
                border
                border-white/10
                hover:bg-blue-600
                hover:text-white
                hover:border-blue-400
                hover:shadow-xl
                hover:-translate-y-1
                transition-all
                duration-300
                cursor-default
              "
            >

              {/* EMOJI */}
              <div
                className="
                  flex
                  items-center
                  justify-center
                  w-10
                  h-10
                  flex-shrink-0
                  rounded-full
                  bg-blue-50
                  text-xl
                  shadow-sm
                  group-hover:bg-white
                  group-hover:scale-105
                  transition-all
                  duration-300
                "
              >
                {item.emoji}
              </div>

              {/* TEXT */}
              <span className="text-sm sm:text-base md:text-lg font-semibold">
                {item.title}
              </span>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default WhyChoose;