import { useState, useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Eye } from "lucide-react";
import logo from "../assets/mentora_logo.png";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, isAuthenticated, logout } = useContext(AuthContext);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // ==========================================
  // VISITOR COUNT
  // ==========================================

  const [visitorCount, setVisitorCount] = useState(0);

  useEffect(() => {
    const fetchVisitorCount = async () => {
      try {
        const response = await api.get("visitors/count/");
        setVisitorCount(response.data.count);
      } catch (error) {
        console.error("Visitor Count Error:", error);
      }
    };

    fetchVisitorCount();
  }, []);

  // ==========================================
  // REGISTERED CHECK
  // ==========================================

  const isRegistered = user?.isRegistered || false;

  // ==========================================
  // CLOSE MOBILE MENU
  // ==========================================

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* =====================================================
          RUNNING NAVBAR ANIMATION
      ===================================================== */}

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

      <nav className="bg-white shadow-md sticky top-0 z-50">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* =================================================
              DESKTOP HEADER
          ================================================= */}

          <div className="h-20 flex items-center justify-between gap-4">

            {/* ================= LOGO ================= */}

            <Link
              to="/"
              onClick={closeMobileMenu}
              className="flex items-center gap-2 flex-shrink-0"
            >
              <img
                src={logo}
                alt="Mentorazone"
                className="h-10 sm:h-12 w-auto"
              />

              <span className="text-xl sm:text-2xl font-bold text-blue-600 whitespace-nowrap">
                Mentorazone
              </span>
            </Link>

            {/* =================================================
                DESKTOP RUNNING MENU
            ================================================= */}

            <div
              className="
                hidden
                lg:block
                flex-1
                overflow-hidden
                mx-3
                xl:mx-5
              "
            >

              <div
                className="
                  mentorazone-running-menu
                  flex
                  items-center
                  justify-center
                  gap-8
                  whitespace-nowrap
                  text-[16px]
                  xl:text-[17px]
                  font-semibold
                  w-max
                "
              >

                {/* HOME */}

                <Link
                  to="/"
                  className="text-gray-700 hover:text-blue-600 transition"
                >
                  Home
                </Link>

                {/* ABOUT */}

                <Link
                  to="/about"
                  className="text-gray-700 hover:text-blue-600 transition"
                >
                  About
                </Link>

                {/* SERVICES */}

                <Link
                  to="/services"
                  className="text-gray-700 hover:text-blue-600 transition"
                >
                  Services
                </Link>

                {/* MENTORS */}

                {isAuthenticated && isRegistered ? (
                  <Link
                    to="/mentors"
                    className="text-blue-600 hover:text-blue-700 transition"
                  >
                    Mentors
                  </Link>
                ) : (
                  <span
                    className="text-gray-400 cursor-not-allowed"
                    title="Please register to view mentors"
                  >
                    Mentors
                  </span>
                )}

                {/* BOOK MENTOR */}

                {isAuthenticated && isRegistered && (
                  <Link
                    to="/book-mentor"
                    className="text-orange-600 hover:text-orange-700 transition"
                  >
                    Book Mentor
                  </Link>
                )}

                {/* CONTACT */}

                <Link
                  to="/contact"
                  className="text-gray-700 hover:text-blue-600 transition"
                >
                  Contact
                </Link>

                {/* DASHBOARD */}

                {isAuthenticated && isRegistered && (
                  <Link
                    to="/student-dashboard"
                    className="text-purple-600 hover:text-purple-700 transition"
                  >
                    Dashboard
                  </Link>
                )}

              </div>

            </div>

            {/* =================================================
                DESKTOP RIGHT SIDE
            ================================================= */}

            <div className="hidden lg:flex items-center gap-3 flex-shrink-0">

              {/* ================= VISITOR COUNT ================= */}

              <div
                className="
                  flex
                  items-center
                  gap-1.5
                  bg-blue-50
                  border
                  border-blue-100
                  text-blue-700
                  px-3
                  py-2
                  rounded-xl
                  text-sm
                  font-semibold
                  whitespace-nowrap
                "
                title="Total unique visitors"
              >

                <Eye size={17} />

                <span>
                  Visitors:
                </span>

                <span className="font-bold">
                  {visitorCount !== null
                    ? visitorCount.toLocaleString()
                    : "..."}
                </span>

              </div>

              {/* ================= AUTH ================= */}

              {!isAuthenticated ? (
                <>
                  {/* LOGIN */}

                  <Link
                    to="/login"
                    className="
                      border-2
                      border-blue-600
                      text-blue-600
                      px-5
                      py-2
                      rounded-xl
                      font-semibold
                      hover:bg-blue-600
                      hover:text-white
                      transition
                      whitespace-nowrap
                    "
                  >
                    Login
                  </Link>

                  {/* REGISTER */}

                  <Link
                    to="/register"
                    className="
                      bg-gradient-to-r
                      from-blue-600
                      to-indigo-700
                      text-white
                      px-5
                      py-2
                      rounded-xl
                      font-semibold
                      hover:scale-105
                      hover:shadow-lg
                      transition
                      whitespace-nowrap
                    "
                  >
                    Register
                  </Link>
                </>
              ) : (
                <>
                  {/* USER */}

                  <div className="flex items-center gap-2">

                    <span className="text-sm text-gray-600 max-w-[120px] truncate">
                      {user?.name || user?.username}
                    </span>

                    {isRegistered ? (
                      <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full whitespace-nowrap">
                        ✓ Verified
                      </span>
                    ) : (
                      <Link
                        to="/register"
                        state={{ fromBooking: true }}
                        className="
                          bg-yellow-100
                          text-yellow-700
                          text-xs
                          px-2
                          py-1
                          rounded-full
                          whitespace-nowrap
                        "
                      >
                        Complete Registration
                      </Link>
                    )}

                  </div>

                  {/* LOGOUT */}

                  <button
                    onClick={logout}
                    className="
                      bg-red-600
                      hover:bg-red-700
                      text-white
                      px-5
                      py-2
                      rounded-xl
                      font-semibold
                      transition
                      whitespace-nowrap
                    "
                  >
                    Logout
                  </button>
                </>
              )}

            </div>

            {/* =================================================
                MOBILE BUTTON
            ================================================= */}

            <button
              onClick={() =>
                setMobileMenuOpen(!mobileMenuOpen)
              }
              className="
                lg:hidden
                p-2
                rounded-lg
                hover:bg-gray-100
                transition
                flex-shrink-0
              "
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X size={28} />
              ) : (
                <Menu size={28} />
              )}
            </button>

          </div>

          {/* =================================================
              MOBILE MENU
          ================================================= */}

          {mobileMenuOpen && (
            <div className="lg:hidden border-t bg-white pb-5">

              <div className="flex flex-col gap-1 pt-4">

                {/* HOME */}

                <Link
                  to="/"
                  onClick={closeMobileMenu}
                  className="
                    px-4
                    py-3
                    rounded-lg
                    text-gray-700
                    hover:bg-blue-50
                    hover:text-blue-600
                    font-semibold
                  "
                >
                  Home
                </Link>

                {/* ABOUT */}

                <Link
                  to="/about"
                  onClick={closeMobileMenu}
                  className="
                    px-4
                    py-3
                    rounded-lg
                    text-gray-700
                    hover:bg-blue-50
                    hover:text-blue-600
                    font-semibold
                  "
                >
                  About
                </Link>

                {/* SERVICES */}

                <Link
                  to="/services"
                  onClick={closeMobileMenu}
                  className="
                    px-4
                    py-3
                    rounded-lg
                    text-gray-700
                    hover:bg-blue-50
                    hover:text-blue-600
                    font-semibold
                  "
                >
                  Services
                </Link>

                {/* MENTORS */}

                {isAuthenticated && isRegistered ? (
                  <Link
                    to="/mentors"
                    onClick={closeMobileMenu}
                    className="
                      px-4
                      py-3
                      rounded-lg
                      text-blue-600
                      hover:bg-blue-50
                      font-semibold
                    "
                  >
                    Mentors
                  </Link>
                ) : (
                  <div
                    className="
                      px-4
                      py-3
                      rounded-lg
                      text-gray-400
                      cursor-not-allowed
                    "
                    title="Please register to view mentors"
                  >
                    Mentors
                  </div>
                )}

                {/* BOOK MENTOR */}

                {isAuthenticated && isRegistered && (
                  <Link
                    to="/book-mentor"
                    onClick={closeMobileMenu}
                    className="
                      px-4
                      py-3
                      rounded-lg
                      text-orange-600
                      hover:bg-orange-50
                      font-semibold
                    "
                  >
                    Book Mentor
                  </Link>
                )}

                {/* CONTACT */}

                <Link
                  to="/contact"
                  onClick={closeMobileMenu}
                  className="
                    px-4
                    py-3
                    rounded-lg
                    text-gray-700
                    hover:bg-blue-50
                    hover:text-blue-600
                    font-semibold
                  "
                >
                  Contact
                </Link>

                {/* DASHBOARD */}

                {isAuthenticated && isRegistered && (
                  <Link
                    to="/student-dashboard"
                    onClick={closeMobileMenu}
                    className="
                      px-4
                      py-3
                      rounded-lg
                      text-purple-600
                      hover:bg-purple-50
                      font-semibold
                    "
                  >
                    Dashboard
                  </Link>
                )}

                {/* =================================================
                    MOBILE VISITOR
                ================================================= */}

                <div className="border-t mt-3 pt-4 px-4">

                  <div
                    className="
                      flex
                      items-center
                      justify-center
                      gap-2
                      bg-blue-50
                      border
                      border-blue-100
                      text-blue-700
                      px-4
                      py-3
                      rounded-xl
                      font-semibold
                      mb-4
                    "
                  >

                    <Eye size={18} />

                    <span>
                      Visitors:
                    </span>

                    <span className="font-bold">
                      {visitorCount !== null
                        ? visitorCount.toLocaleString()
                        : "..."}
                    </span>

                  </div>

                  {/* =================================================
                      MOBILE AUTH
                  ================================================= */}

                  {!isAuthenticated ? (
                    <div className="flex flex-col sm:flex-row gap-3">

                      {/* LOGIN */}

                      <Link
                        to="/login"
                        onClick={closeMobileMenu}
                        className="
                          w-full
                          text-center
                          border-2
                          border-blue-600
                          text-blue-600
                          px-5
                          py-3
                          rounded-xl
                          font-semibold
                          hover:bg-blue-600
                          hover:text-white
                          transition
                        "
                      >
                        Login
                      </Link>

                      {/* REGISTER */}

                      <Link
                        to="/register"
                        onClick={closeMobileMenu}
                        className="
                          w-full
                          text-center
                          bg-gradient-to-r
                          from-blue-600
                          to-indigo-700
                          text-white
                          px-5
                          py-3
                          rounded-xl
                          font-semibold
                        "
                      >
                        Register
                      </Link>

                    </div>
                  ) : (
                    <div className="space-y-3">

                      {/* USER */}

                      <div className="flex items-center justify-between gap-3">

                        <span className="text-gray-700 font-medium truncate">
                          {user?.name || user?.username}
                        </span>

                        {isRegistered ? (
                          <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full whitespace-nowrap">
                            ✓ Verified
                          </span>
                        ) : (
                          <Link
                            to="/register"
                            state={{ fromBooking: true }}
                            onClick={closeMobileMenu}
                            className="
                              bg-yellow-100
                              text-yellow-700
                              text-xs
                              px-2
                              py-1
                              rounded-full
                              whitespace-nowrap
                            "
                          >
                            Complete Registration
                          </Link>
                        )}

                      </div>

                      {/* LOGOUT */}

                      <button
                        onClick={() => {
                          logout();
                          closeMobileMenu();
                        }}
                        className="
                          w-full
                          bg-red-600
                          hover:bg-red-700
                          text-white
                          px-5
                          py-3
                          rounded-xl
                          font-semibold
                          transition
                        "
                      >
                        Logout
                      </button>

                    </div>
                  )}

                </div>

              </div>

            </div>
          )}

        </div>

      </nav>
    </>
  );
}

export default Navbar;