const reviews = [
  {
    name: "Aarav",
    review:
      "Mentorazone helped me get my first internship. My mentor guided me throughout.",
  },
  {
    name: "Sneha",
    review:
      "The weekly mentorship sessions improved my confidence and interview skills.",
  },
  {
    name: "Rohit",
    review:
      "Best mentorship platform for students who need career guidance.",
  },
];

function Testimonials() {
  return (
    <section className="py-14 sm:py-18 md:py-24 bg-white">

      {/* HEADING */}
      <div className="text-center px-4">

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
          Student Success Stories
        </h2>

        <p className="text-gray-500 mt-3 sm:mt-5 text-sm sm:text-base md:text-lg">
          See what students are saying about their Mentorazone journey.
        </p>

      </div>

      {/* REVIEWS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 sm:mt-14 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">

        {reviews.map((item) => (
          <div
            key={item.name}
            className="shadow-lg rounded-2xl p-6 sm:p-7 md:p-8 hover:shadow-2xl hover:-translate-y-1 transition duration-300"
          >

            {/* STARS */}
            <h3 className="text-lg sm:text-xl font-bold">
              ⭐⭐⭐⭐⭐
            </h3>

            {/* REVIEW */}
            <p className="text-gray-600 mt-5 sm:mt-6 text-sm sm:text-base leading-7">
              "{item.review}"
            </p>

            {/* NAME */}
            <h4 className="font-bold mt-5 sm:mt-6 text-base sm:text-lg">
              {item.name}
            </h4>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Testimonials;