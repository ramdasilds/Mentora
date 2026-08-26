import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="bg-blue-700 text-white py-16 sm:py-20 md:py-24">

      <div className="max-w-5xl mx-auto text-center px-4 sm:px-6">

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
          Start Your Journey With Mentorazone
        </h2>

        {/* Description */}
        <p className="mt-5 sm:mt-6 text-base sm:text-lg md:text-xl text-blue-100 leading-7 sm:leading-8 max-w-3xl mx-auto">
          Find the right mentor and achieve your career goals faster.
        </p>

        {/* Button */}
        <Link
          to="/register"
          className="inline-block mt-8 sm:mt-10 bg-white text-blue-700 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-sm sm:text-base hover:bg-blue-50 hover:scale-105 transition duration-300"
        >
          Join Mentorazone
        </Link>

      </div>

    </section>
  );
}

export default CTA;