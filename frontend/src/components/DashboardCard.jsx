function DashboardCard({ title, value }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-4 sm:p-5 md:p-6 hover:shadow-xl transition duration-300">

      {/* Title */}
      <h3 className="text-gray-500 text-sm sm:text-base font-medium">
        {title}
      </h3>

      {/* Value */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2 sm:mt-3 md:mt-4 break-words">
        {value}
      </h2>

    </div>
  );
}

export default DashboardCard;