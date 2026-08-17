function Stats() {
  const stats = [
    {
      number: "10,000+",
      title: "Students",
    },
    {
      number: "500+",
      title: "Mentors",
    },
    {
      number: "95%",
      title: "Success Rate",
    },
    {
      number: "50+",
      title: "Career Programs",
    },
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">

          {stats.map((item, index) => (
            <div
              key={index}
              className="
                text-center
                bg-white
                shadow-md
                hover:shadow-xl
                rounded-2xl
                p-4
                sm:p-6
                md:p-8
                transition-all
                duration-300
                hover:-translate-y-1
              "
            >
              <h2
                className="
                  text-2xl
                  sm:text-3xl
                  md:text-4xl
                  font-bold
                  text-blue-600
                "
              >
                {item.number}
              </h2>

              <p
                className="
                  mt-2
                  sm:mt-3
                  text-sm
                  sm:text-base
                  text-gray-600
                "
              >
                {item.title}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Stats;