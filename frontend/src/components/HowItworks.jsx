const steps = [
  {
    number: "01",
    title: "Create Account",
    desc: "Sign up and complete your student profile.",
  },
  {
    number: "02",
    title: "Choose Mentor",
    desc: "Find the best mentor according to your goals.",
  },
  {
    number: "03",
    title: "Start Learning",
    desc: "Attend mentorship sessions and complete tasks.",
  },
  {
    number: "04",
    title: "Achieve Success",
    desc: "Track your progress and achieve your career goals.",
  },
];

function HowItWorks() {
  return (
    <section className="py-14 sm:py-18 md:py-24 bg-white">

      {/* HEADING */}
      <div className="text-center px-4">

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
          How Mentorazone Works
        </h2>

        <p className="text-gray-500 mt-3 sm:mt-5 text-sm sm:text-base md:text-lg">
          Four simple steps to transform your future.
        </p>

      </div>

      {/* STEPS */}
      <div className="max-w-7xl mx-auto mt-10 sm:mt-14 md:mt-20 px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 md:gap-8">

        {steps.map((step) => (
          <div
            key={step.number}
            className="border rounded-2xl p-6 sm:p-7 md:p-8 text-center hover:shadow-xl hover:-translate-y-1 transition duration-300"
          >

            {/* NUMBER */}
            <h2 className="text-4xl sm:text-5xl font-bold text-blue-600">
              {step.number}
            </h2>

            {/* TITLE */}
            <h3 className="text-xl sm:text-2xl font-semibold mt-4 sm:mt-5">
              {step.title}
            </h3>

            {/* DESCRIPTION */}
            <p className="text-gray-500 mt-3 sm:mt-4 text-sm sm:text-base leading-6">
              {step.desc}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default HowItWorks;