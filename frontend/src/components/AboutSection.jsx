const benefits = [
  {
    title: "Personal Mentor",
    emoji: "👨‍🏫",
  },
  {
    title: "Career Roadmap",
    emoji: "🗺️",
  },
  {
    title: "Weekly Progress Tracking",
    emoji: "📈",
  },
  {
    title: "Live Chat Support",
    emoji: "💬",
  },
  {
    title: "Resume Building",
    emoji: "📄",
  },
  {
    title: "Internship Guidance",
    emoji: "🎓",
  },
  {
    title: "Mock Interviews",
    emoji: "🎤",
  },
];

function AboutSection() {
  return (
    <section className="py-14 sm:py-18 md:py-24 bg-gray-50 hover:bg-blue-200 transition-all duration-500">

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

          {/* LEFT CONTENT */}
          <div>

            <span
              className="
                inline-block
                bg-blue-100
                text-blue-600
                px-4
                py-2
                rounded-full
                font-semibold
                text-xs
                sm:text-sm
              "
            >
              ABOUT MENTORAZONE
            </span>

            <h2
              className="
                text-3xl
                sm:text-4xl
                md:text-5xl
                font-bold
                mt-4
                leading-tight
                text-gray-900
              "
            >
              Your Personal Student Success Partner
            </h2>

            <p
              className="
                text-gray-600
                mt-6
                text-base
                sm:text-lg
                leading-7
                sm:leading-8
              "
            >
              Mentorazone is more than a learning platform. We connect
              students with experienced mentors who guide them from college
              life to career success.
            </p>

            <p
              className="
                text-gray-600
                mt-5
                text-base
                sm:text-lg
                leading-7
                sm:leading-8
              "
            >
              From choosing the right career path to interview preparation,
              every student receives personal mentorship and continuous
              support.
            </p>

          </div>

          {/* RIGHT CARD */}
          <div
            className="
              bg-white
              shadow-xl
              rounded-3xl
              p-6
              sm:p-8
              md:p-10
              border
              border-gray-100
            "
          >

            <h3
              className="
                text-2xl
                sm:text-3xl
                font-bold
                mb-6
                sm:mb-8
                text-gray-900
              "
            >
              What You'll Get
            </h3>

            <div className="space-y-2.5 sm:space-y-3">

              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="
                    group
                    flex
                    items-center
                    gap-3
                    rounded-xl
                    p-3
                    sm:p-3.5
                    bg-gray-50
                    border
                    border-gray-100

                    hover:bg-gradient-to-r
                    hover:from-blue-600
                    hover:to-indigo-600

                    hover:border-blue-600
                    hover:text-white
                    hover:shadow-lg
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

                      bg-blue-100

                      text-xl

                      group-hover:bg-white
                      group-hover:shadow-md
                      group-hover:scale-110

                      transition-all
                      duration-300
                    "
                  >
                    {benefit.emoji}
                  </div>

                  {/* TEXT */}
                  <span
                    className="
                      font-semibold
                      text-sm
                      sm:text-base
                      text-gray-800
                      group-hover:text-white
                      transition-colors
                      duration-300
                    "
                  >
                    {benefit.title}
                  </span>

                </div>
              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default AboutSection;