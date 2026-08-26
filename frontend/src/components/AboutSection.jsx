function AboutSection() {
  return (
    <section className="py-14 sm:py-18 md:py-24 bg-gray-50">

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

          {/* LEFT CONTENT */}
          <div>

            <span className="text-blue-600 font-semibold text-sm sm:text-base">
              ABOUT MENTORAZONE
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 sm:mt-4 leading-tight">
              Your Personal Student Success Partner
            </h2>

            <p className="text-gray-600 mt-6 sm:mt-8 text-base sm:text-lg leading-7 sm:leading-8">
              Mentorazone is more than a learning platform.
              We connect students with experienced mentors
              who guide them from college life to career success.
            </p>

            <p className="text-gray-600 mt-5 sm:mt-6 text-base sm:text-lg leading-7 sm:leading-8">
              From choosing the right career path to interview preparation,
              every student receives personal mentorship and continuous
              support.
            </p>

          </div>

          {/* RIGHT CARD */}
          <div className="bg-white shadow-xl rounded-3xl p-6 sm:p-8 md:p-10">

            <h3 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">
              What You'll Get
            </h3>

            <ul className="space-y-4 sm:space-y-5 text-sm sm:text-base">

              <li>✅ Personal Mentor</li>
              <li>✅ Career Roadmap</li>
              <li>✅ Weekly Progress Tracking</li>
              <li>✅ Live Chat Support</li>
              <li>✅ Resume Building</li>
              <li>✅ Internship Guidance</li>
              <li>✅ Mock Interviews</li>

            </ul>

          </div>

        </div>

      </div>

    </section>
  );
}

export default AboutSection;