function Topbar({ user }) {
  return (
    <div
      className="
        bg-white
        shadow
        relative
        z-20
        mt-20
        md:mt-0
        px-4
        sm:px-5
        md:px-8
        py-4
        md:py-5
      "
    >
      <div
        className="
          flex
          flex-col
          sm:flex-row
          sm:items-center
          sm:justify-between
          gap-3
        "
      >
        {/* Dashboard Title */}
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
          Student Dashboard
        </h2>

        {/* Welcome User */}
        <div className="text-base sm:text-lg text-gray-600">
          Welcome,
          <span className="font-bold ml-1 text-gray-900">
            {user?.first_name ||
              user?.username ||
              "Student"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Topbar;