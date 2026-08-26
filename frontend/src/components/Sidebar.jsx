import { Link } from "react-router-dom";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import {
  Menu,
  X,
  LayoutDashboard,
  User,
  CalendarDays,
  TrendingUp,
  BookOpen,
  Settings,
} from "lucide-react";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMobileMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* =========================================
          MOBILE TOP BAR
      ========================================= */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-blue-700 text-white h-16 flex items-center justify-between px-4 shadow-md">

        <h1 className="text-2xl font-bold">
          Mentorazone
        </h1>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-lg hover:bg-blue-600 transition"
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <X size={28} />
          ) : (
            <Menu size={28} />
          )}
        </button>

      </div>

      {/* =========================================
          MOBILE OVERLAY
      ========================================= */}
      {isOpen && (
        <div
          onClick={closeMobileMenu}
          className="md:hidden fixed inset-0 bg-black/50 z-40"
        />
      )}

      {/* =========================================
          SIDEBAR
      ========================================= */}
      <aside
        className={`
          fixed
          top-0
          left-0
          z-50
          h-screen
          w-64
          bg-blue-700
          text-white
          p-6
          shadow-xl
          transform
          transition-transform
          duration-300
          overflow-y-auto

          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }

          md:translate-x-0
          md:block
        `}
      >

        {/* =========================================
            LOGO
        ========================================= */}
        <div className="flex items-center justify-between mb-10">

          <h1 className="text-3xl font-bold text-center w-full">
            Mentorazone
          </h1>

          {/* Mobile close button */}
          <button
            onClick={closeMobileMenu}
            className="md:hidden absolute right-4 top-5 p-1 hover:bg-blue-600 rounded"
          >
            <X size={22} />
          </button>

        </div>

        {/* =========================================
            NAVIGATION
        ========================================= */}
        <nav className="flex flex-col gap-2">

          {/* Dashboard */}
          <Link
            to="/student-dashboard"
            onClick={closeMobileMenu}
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-600 hover:text-yellow-300 transition"
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </Link>

          {/* Profile */}
          <Link
            to="/profile"
            onClick={closeMobileMenu}
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-600 hover:text-yellow-300 transition"
          >
            <User size={20} />
            <span>My Profile</span>
          </Link>

          {/* Book Mentor */}
          <Link
            to="/book-mentor"
            onClick={closeMobileMenu}
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-600 hover:text-yellow-300 transition"
          >
            <span className="text-xl">👨‍🏫</span>
            <span>Book Mentor</span>
          </Link>

          {/* My Bookings */}
          <Link
            to="/my-bookings"
            onClick={closeMobileMenu}
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-600 hover:text-yellow-300 transition"
          >
            <CalendarDays size={20} />
            <span>My Bookings</span>
          </Link>

          {/* WhatsApp */}
          <a
            href="https://wa.me/917080344938?text=Hello%20Mentor,%20I%20need%20help%20regarding%20Mentora."
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMobileMenu}
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-600 hover:text-green-300 transition"
          >
            <FaWhatsapp className="text-green-400 text-2xl" />
            <span>WhatsApp Chat</span>
          </a>

          {/* Progress */}
          <Link
            to="/progress"
            onClick={closeMobileMenu}
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-600 hover:text-yellow-300 transition"
          >
            <TrendingUp size={20} />
            <span>Progress</span>
          </Link>

          {/* Resources */}
          <Link
            to="/resources"
            onClick={closeMobileMenu}
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-600 hover:text-yellow-300 transition"
          >
            <BookOpen size={20} />
            <span>Resources</span>
          </Link>

          {/* Settings */}
          <Link
            to="/settings"
            onClick={closeMobileMenu}
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-600 hover:text-yellow-300 transition"
          >
            <Settings size={20} />
            <span>Settings</span>
          </Link>

        </nav>

      </aside>
    </>
  );
}

export default Sidebar;