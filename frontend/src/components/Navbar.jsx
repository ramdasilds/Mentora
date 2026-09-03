import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
import mentoraLogo from "../assets/mentora_logo.png";

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visitorCount, setVisitorCount] = useState(0);

  const isRegistered = user?.isRegistered || false;

  // =========================
  // Visitor Count
  // =========================
  useEffect(() => {
    const fetchVisitorCount = async () => {
      try {
        const response = await api.get("visitors/count/");
        setVisitorCount(response.data.count || 0);
      } catch (error) {
        console.error("Visitor count error:", error);
      }
    };

    fetchVisitorCount();
  }, []);

  // =========================
  // Close Mobile Menu
  // =========================
  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // =========================
  // Logout
  // =========================
  const handleLogout = () => {
    logout();
    closeMobileMenu();
    navigate("/");
  };

  // =====================================================
  // PREMIUM DESKTOP NAV STYLE
  // =====================================================
  const desktopNavClass = ({ isActive }) =>
    `
      relative
      inline-flex
      items-center
      px-3
      py-2
      rounded-xl
      font-bold
      text-sm
      transition-all
      duration-300
      ease-out
      transform
      ${
        isActive
          ? `
            text-blue-900
            bg-blue-100
            shadow-lg
            -translate-y-0.5
          `
          : `
            text-gray-700
            hover:text-blue-900
            hover:bg-blue-200
            hover:shadow-xl
            hover:-translate-y-1
          `
      }
    `;

  // =====================================================
  // PREMIUM MOBILE NAV STYLE
  // =====================================================
  const mobileNavClass = ({ isActive }) =>
  `
    flex
    items-center
    px-4
    py-3
    rounded-xl
    font-bold
    transition-all
    duration-200
    ease-out
    transform
    ${
      isActive
        ? `
          bg-blue-200
          text-blue-900
          shadow-xl
          -translate-y-1
        `
        : `
          text-gray-700
          hover:bg-blue-200
          hover:text-blue-900
          hover:shadow-xl
          hover:-translate-y-1
          active:bg-blue-300
          active:text-blue-950
          active:shadow-2xl
          active:-translate-y-1
        `
    }
  `;

  return (
    <>
      {/* =====================================================
          PREMIUM MAIN NAVBAR
      ====================================================== */}
      <nav
        className="
          bg-white/95
          backdrop-blur-md
          shadow-lg
          border-b
          border-gray-100
          sticky
          top-0
          z-50
        "
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex justify-between items-center h-20">

            {/* =================================================
                PREMIUM LOGO
            ================================================= */}
            <Link
              to="/"
              className="
                flex
                items-center
                gap-2
                flex-shrink-0
                group
                transition-all
                duration-300
                hover:-translate-y-1
                hover:drop-shadow-lg
              "
            >
              <img
                src={mentoraLogo}
                alt="MentoraZone Logo"
                className="
                  h-11
                  w-11
                  object-contain
                  transition-all
                  duration-300
                  group-hover:scale-110
                "
              />

              <div
                className="
                  text-2xl
                  font-extrabold
                  tracking-tight
                  text-blue-600
                  transition-all
                  duration-300
                  group-hover:text-blue-800
                "
              >
                Mentora
                <span className="text-gray-800">
                  Zone
                </span>
              </div>
            </Link>

            {/* =================================================
                DESKTOP MENU
            ================================================= */}
            <div className="hidden md:flex items-center gap-2">

              {/* HOME */}
              <NavLink
                to="/"
                end
                className={desktopNavClass}
              >
                Home
              </NavLink>

              {/* ABOUT */}
              <NavLink
                to="/about"
                className={desktopNavClass}
              >
                About
              </NavLink>

              {/* SERVICES */}
              <NavLink
                to="/services"
                className={desktopNavClass}
              >
                Services
              </NavLink>

              {/* MENTORS */}
              <NavLink
                to="/mentors"
                className={desktopNavClass}
              >
                Mentors
              </NavLink>

              {/* =================================================
                  BOOK MENTOR
                  LOGIN + REGISTRATION REQUIRED
              ================================================== */}
              {isAuthenticated && isRegistered ? (
                <NavLink
                  to="/book-mentor"
                  className={desktopNavClass}
                >
                  Book Mentor
                </NavLink>
              ) : (
                <span
                  className="
                    inline-flex
                    items-center
                    px-3
                    py-2
                    rounded-xl
                    text-sm
                    font-bold
                    text-gray-400
                    cursor-not-allowed
                  "
                  title="Please login and complete registration to book a mentor"
                >
                  Book Mentor
                </span>
              )}

              {/* CONTACT */}
              <NavLink
                to="/contact"
                className={desktopNavClass}
              >
                Contact
              </NavLink>

              {/* DASHBOARD */}
              {isAuthenticated && isRegistered && (
                <NavLink
                  to="/student-dashboard"
                  className={desktopNavClass}
                >
                  Dashboard
                </NavLink>
              )}
            </div>

            {/* =================================================
                DESKTOP RIGHT SIDE
            ================================================= */}
            <div className="hidden md:flex items-center gap-3">

              {/* Visitor Count */}
              <div
                className="
                  px-3
                  py-2
                  rounded-xl
                  bg-gray-50
                  border
                  border-gray-100
                  text-xs
                  font-bold
                  text-gray-500
                  shadow-sm
                "
              >
                Visitors:{" "}
                <span className="text-blue-700">
                  {visitorCount}
                </span>
              </div>

              {/* NOT LOGGED IN */}
              {!isAuthenticated ? (
                <>
                  {/* LOGIN */}
                  <Link
                    to="/login"
                    className="
                      px-3
                      py-2
                      rounded-xl
                      text-blue-700
                      font-bold
                      transition-all
                      duration-300
                      hover:text-blue-900
                      hover:bg-blue-200
                      hover:shadow-xl
                      hover:-translate-y-1
                    "
                  >
                    Login
                  </Link>

                  {/* REGISTER */}
                  <Link
                    to="/register"
                    className="
                      px-5
                      py-2.5
                      rounded-xl
                      bg-blue-700
                      text-white
                      font-bold
                      shadow-md
                      transition-all
                      duration-300
                      hover:bg-blue-900
                      hover:shadow-xl
                      hover:-translate-y-1
                      active:translate-y-0
                    "
                  >
                    Register
                  </Link>
                </>
              ) : (
                <>
                  {/* USER NAME */}
                  <div
                    className="
                      flex
                      items-center
                      gap-2
                      px-3
                      py-2
                      rounded-xl
                      bg-gray-50
                      shadow-sm
                    "
                  >
                    <span className="font-bold text-gray-700">
                      {user?.first_name ||
                        user?.username ||
                        user?.email}
                    </span>

                    {isRegistered && (
                      <span
                        className="text-green-600 text-sm font-bold"
                        title="Registration completed"
                      >
                        ✓
                      </span>
                    )}
                  </div>

                  {/* COMPLETE REGISTRATION */}
                  {!isRegistered && (
                    <Link
                      to="/register"
                      state={{ fromBooking: true }}
                      className="
                        px-3
                        py-2
                        rounded-xl
                        text-orange-700
                        font-bold
                        transition-all
                        duration-300
                        hover:text-orange-900
                        hover:bg-orange-100
                        hover:shadow-xl
                        hover:-translate-y-1
                      "
                    >
                      Complete Registration
                    </Link>
                  )}

                  {/* LOGOUT */}
                  <button
                    onClick={handleLogout}
                    className="
                      px-3
                      py-2
                      rounded-xl
                      text-red-700
                      font-bold
                      transition-all
                      duration-300
                      hover:text-red-900
                      hover:bg-red-100
                      hover:shadow-xl
                      hover:-translate-y-1
                    "
                  >
                    Logout
                  </button>
                </>
              )}
            </div>

            {/* =================================================
                MOBILE MENU BUTTON
            ================================================= */}
            <button
              onClick={() =>
                setMobileMenuOpen(!mobileMenuOpen)
              }
              className="
                md:hidden
                w-11
                h-11
                flex
                items-center
                justify-center
                rounded-xl
                bg-gray-50
                text-gray-700
                text-2xl
                font-bold
                shadow-md
                transition-all
                duration-300
                hover:bg-blue-200
                hover:text-blue-900
                hover:shadow-xl
                hover:-translate-y-1
              "
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* =====================================================
            MOBILE MENU
        ====================================================== */}
        {mobileMenuOpen && (
          <div
            className="
              md:hidden
              bg-white
              border-t
              border-gray-100
              shadow-xl
            "
          >
            <div className="px-4 py-5 flex flex-col gap-2">

              {/* HOME */}
              <NavLink
                to="/"
                end
                onClick={closeMobileMenu}
                className={mobileNavClass}
              >
                Home
              </NavLink>

              {/* ABOUT */}
              <NavLink
                to="/about"
                onClick={closeMobileMenu}
                className={mobileNavClass}
              >
                About
              </NavLink>

              {/* SERVICES */}
              <NavLink
                to="/services"
                onClick={closeMobileMenu}
                className={mobileNavClass}
              >
                Services
              </NavLink>

              {/* MENTORS */}
              <NavLink
                to="/mentors"
                onClick={closeMobileMenu}
                className={mobileNavClass}
              >
                Mentors
              </NavLink>

              {/* BOOK MENTOR */}
              {isAuthenticated && isRegistered ? (
                <NavLink
                  to="/book-mentor"
                  onClick={closeMobileMenu}
                  className={mobileNavClass}
                >
                  Book Mentor
                </NavLink>
              ) : (
                <div
                  className="
                    px-4
                    py-3
                    rounded-xl
                    text-gray-400
                    font-bold
                    cursor-not-allowed
                  "
                  title="Please login and complete registration to book a mentor"
                >
                  Book Mentor
                </div>
              )}

              {/* CONTACT */}
              <NavLink
                to="/contact"
                onClick={closeMobileMenu}
                className={mobileNavClass}
              >
                Contact
              </NavLink>

              {/* DASHBOARD */}
              {isAuthenticated && isRegistered && (
                <NavLink
                  to="/student-dashboard"
                  onClick={closeMobileMenu}
                  className={mobileNavClass}
                >
                  Dashboard
                </NavLink>
              )}

              {/* =================================================
                  VISITOR COUNT
              ================================================= */}
              <div
                className="
                  px-4
                  py-3
                  mt-3
                  rounded-xl
                  bg-gray-50
                  border
                  border-gray-100
                  text-sm
                  font-bold
                  text-gray-500
                  shadow-sm
                "
              >
                Visitors:{" "}
                <span className="text-blue-700">
                  {visitorCount}
                </span>
              </div>

              {/* =================================================
                  MOBILE AUTH
              ================================================= */}
              {!isAuthenticated ? (
                <div className="flex flex-col gap-2 pt-2">

                  {/* LOGIN */}
                  <Link
                    to="/login"
                    onClick={closeMobileMenu}
                    className="
                      px-4
                      py-3
                      rounded-xl
                      text-blue-700
                      font-bold
                      hover:text-blue-900
                      hover:bg-blue-200
                      hover:shadow-xl
                      hover:-translate-y-1
                      transition-all
                      duration-300
                    "
                  >
                    Login
                  </Link>

                  {/* REGISTER */}
                  <Link
                    to="/register"
                    onClick={closeMobileMenu}
                    className="
                      px-4
                      py-3
                      rounded-xl
                      bg-blue-700
                      text-white
                      font-bold
                      text-center
                      shadow-md
                      hover:bg-blue-900
                      hover:shadow-xl
                      hover:-translate-y-1
                      transition-all
                      duration-300
                    "
                  >
                    Register
                  </Link>

                </div>
              ) : (
                <div className="pt-3 mt-2 border-t border-gray-100">

                  {/* USER */}
                  <div
                    className="
                      px-4
                      py-3
                      rounded-xl
                      bg-gray-50
                      shadow-sm
                    "
                  >
                    <div className="font-bold text-gray-700">
                      {user?.first_name ||
                        user?.username ||
                        user?.email}
                    </div>

                    {isRegistered && (
                      <div className="text-sm text-green-600 mt-1 font-bold">
                        ✓ Registration completed
                      </div>
                    )}
                  </div>

                  {/* COMPLETE REGISTRATION */}
                  {!isRegistered && (
                    <Link
                      to="/register"
                      state={{ fromBooking: true }}
                      onClick={closeMobileMenu}
                      className="
                        block
                        px-4
                        py-3
                        mt-2
                        rounded-xl
                        text-orange-700
                        font-bold
                        hover:text-orange-900
                        hover:bg-orange-100
                        hover:shadow-xl
                        hover:-translate-y-1
                        transition-all
                        duration-300
                      "
                    >
                      Complete Registration
                    </Link>
                  )}

                  {/* LOGOUT */}
                  <button
                    onClick={handleLogout}
                    className="
                      w-full
                      text-left
                      px-4
                      py-3
                      mt-2
                      rounded-xl
                      text-red-700
                      font-bold
                      hover:text-red-900
                      hover:bg-red-100
                      hover:shadow-xl
                      hover:-translate-y-1
                      transition-all
                      duration-300
                    "
                  >
                    Logout
                  </button>

                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* =====================================================
          PREMIUM RUNNING ANNOUNCEMENT
      ====================================================== */}
      <div
        className="
          overflow-hidden
          bg-gradient-to-r
          from-blue-800
          via-blue-700
          to-indigo-800
          text-white
          shadow-md
        "
      >
        <div
          className="
            mentorazone-running-menu
            whitespace-nowrap
            py-2.5
            text-base
            font-extrabold
            tracking-wide
          "
        >
          🚀 Welcome to MentoraZone &nbsp; | &nbsp;
          Connect with Expert Mentors &nbsp; | &nbsp;
          Learn • Grow • Succeed &nbsp; | &nbsp;
          Book Your Mentor Today &nbsp; | &nbsp;
          🚀 Welcome to MentoraZone
        </div>
      </div>

      {/* =====================================================
          RUNNING MENU CSS
      ====================================================== */}
      <style>
        {`
          @keyframes mentorazone-navbar-scroll {
            0% {
              transform: translateX(100%);
            }

            100% {
              transform: translateX(-100%);
            }
          }

          .mentorazone-running-menu {
            animation: mentorazone-navbar-scroll 22s linear infinite;
            will-change: transform;
          }

          .mentorazone-running-menu:hover {
            animation-play-state: paused;
          }

          .mentorazone-running-menu:active {
            animation-play-state: paused;
          }

          @media (prefers-reduced-motion: reduce) {
            .mentorazone-running-menu {
              animation: none;
              transform: none;
            }
          }
        `}
      </style>
    </>
  );
};

export default Navbar;