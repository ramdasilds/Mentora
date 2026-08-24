import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../assets/mentora_logo.png";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, isAuthenticated, logout } = useContext(AuthContext);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isRegistered = user?.isRegistered || false;

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================= HEADER ================= */}

        <div className="h-20 flex items-center justify-between">

          {/* LOGO */}

          <Link
            to="/"
            onClick={closeMobileMenu}
            className="flex items-center gap-2 flex-shrink-0"
          >
            <img
              src={logo}
              alt="Mentora"
              className="h-10 sm:h-12 w-auto"
            />

            <span className="text-xl sm:text-2xl font-bold text-blue-600">
              Mentorazone
            </span>
          </Link>

          {/* ================= DESKTOP MENU ================= */}

          <div className="hidden lg:flex items-center gap-6 xl:gap-8 text-[16px] xl:text-[17px] font-semibold">

            {/* HOME */}

            <Link
              to="/"
              className="relative group text-gray-700 hover:text-blue-600 transition"
            >
              Home
              <span className="absolute left-0 -bottom-1 h-[3px] w-0 bg-blue-600 rounded-full transition-all duration-300 group-hover:w-full"></span>
            </Link>

            {/* ABOUT */}

            <Link
              to="/about"
              className="relative group text-gray-700 hover:text-blue-600 transition"
            >
              About
              <span className="absolute left-0 -bottom-1 h-[3px] w-0 bg-blue-600 rounded-full transition-all duration-300 group-hover:w-full"></span>
            </Link>

            {/* SERVICES */}

            <Link
              to="/services"
              className="relative group text-gray-700 hover:text-blue-600 transition"
            >
              Services
              <span className="absolute left-0 -bottom-1 h-[3px] w-0 bg-blue-600 rounded-full transition-all duration-300 group-hover:w-full"></span>
            </Link>

            {/* MENTORS */}

            {isAuthenticated && isRegistered ? (
              <Link
                to="/mentors"
                className="relative group text-blue-600 hover:text-blue-700 transition"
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
                className="relative group text-orange-600 hover:text-orange-700 transition"
              >
                Book Mentor
              </Link>
            )}

            {/* CONTACT */}

            <Link
              to="/contact"
              className="relative group text-gray-700 hover:text-blue-600 transition"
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

          {/* ================= DESKTOP AUTH ================= */}

          <div className="hidden lg:flex items-center gap-3">

            {!isAuthenticated ? (
              <>
                <Link
                  to="/login"
                  className="border-2 border-blue-600 text-blue-600 px-5 py-2 rounded-xl font-semibold hover:bg-blue-600 hover:text-white transition"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-5 py-2 rounded-xl font-semibold hover:scale-105 hover:shadow-lg transition"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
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
                      className="bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded-full whitespace-nowrap"
                    >
                      Complete Registration
                    </Link>
                  )}

                </div>

                <button
                  onClick={logout}
                  className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl font-semibold transition"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* ================= MOBILE BUTTON ================= */}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X size={28} />
            ) : (
              <Menu size={28} />
            )}
          </button>

        </div>

        {/* ================= MOBILE MENU ================= */}

        {mobileMenuOpen && (
          <div className="lg:hidden border-t bg-white pb-5">

            <div className="flex flex-col gap-1 pt-4">

              {/* HOME */}

              <Link
                to="/"
                onClick={closeMobileMenu}
                className="px-4 py-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-semibold"
              >
                Home
              </Link>

              {/* ABOUT */}

              <Link
                to="/about"
                onClick={closeMobileMenu}
                className="px-4 py-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-semibold"
              >
                About
              </Link>

              {/* SERVICES */}

              <Link
                to="/services"
                onClick={closeMobileMenu}
                className="px-4 py-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-semibold"
              >
                Services
              </Link>

              {/* MENTORS */}

              {isAuthenticated && isRegistered ? (
                <Link
                  to="/mentors"
                  onClick={closeMobileMenu}
                  className="px-4 py-3 rounded-lg text-blue-600 hover:bg-blue-50 font-semibold"
                >
                  Mentors
                </Link>
              ) : (
                <div
                  className="px-4 py-3 rounded-lg text-gray-400 cursor-not-allowed"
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
                  className="px-4 py-3 rounded-lg text-orange-600 hover:bg-orange-50 font-semibold"
                >
                  Book Mentor
                </Link>
              )}

              {/* CONTACT */}

              <Link
                to="/contact"
                onClick={closeMobileMenu}
                className="px-4 py-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-semibold"
              >
                Contact
              </Link>

              {/* DASHBOARD */}

              {isAuthenticated && isRegistered && (
                <Link
                  to="/student-dashboard"
                  onClick={closeMobileMenu}
                  className="px-4 py-3 rounded-lg text-purple-600 hover:bg-purple-50 font-semibold"
                >
                  Dashboard
                </Link>
              )}

              {/* ================= MOBILE AUTH ================= */}

              <div className="border-t mt-3 pt-4 px-4">

                {!isAuthenticated ? (
                  <div className="flex flex-col sm:flex-row gap-3">

                    <Link
                      to="/login"
                      onClick={closeMobileMenu}
                      className="w-full text-center border-2 border-blue-600 text-blue-600 px-5 py-3 rounded-xl font-semibold hover:bg-blue-600 hover:text-white transition"
                    >
                      Login
                    </Link>

                    <Link
                      to="/register"
                      onClick={closeMobileMenu}
                      className="w-full text-center bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-5 py-3 rounded-xl font-semibold"
                    >
                      Register
                    </Link>

                  </div>
                ) : (
                  <div className="space-y-3">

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
                          className="bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded-full whitespace-nowrap"
                        >
                          Complete Registration
                        </Link>
                      )}

                    </div>

                    <button
                      onClick={() => {
                        logout();
                        closeMobileMenu();
                      }}
                      className="w-full bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-xl font-semibold transition"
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
  );
}

export default Navbar;