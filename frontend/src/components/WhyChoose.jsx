const reasons = [
  "Experienced Mentors",
  "1-to-1 Guidance",
  "Career Planning",
  "Interview Preparation",
  "Progress Tracking",
  "Live Chat Support",
  "Resume Review",
  "Placement Assistance",
];

function WhyChoose() {
  return (
    <section className="py-14 sm:py-18 md:py-24 bg-blue-700 text-white">

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* HEADING */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center leading-tight">
          Why Students Choose Mentorazone
        </h2>

        {/* REASONS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mt-10 sm:mt-14 md:mt-20">

          {reasons.map((item) => (
            <div
              key={item}
              className="bg-white text-gray-800 rounded-xl p-5 sm:p-6 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition duration-300 text-sm sm:text-base md:text-lg font-medium"
            >
              <span className="mr-2">✅</span>
              {item}
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default WhyChoose;