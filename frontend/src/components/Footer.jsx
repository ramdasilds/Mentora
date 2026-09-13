import { Link } from "react-router-dom";
import {
  FaWhatsapp,
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaFacebook, 
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">

      {/* =========================
          MAIN FOOTER
      ========================= */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center sm:text-left">

          {/* =========================
              BRAND
          ========================= */}
          <div>

            <Link
              to="/"
              aria-label="Mentorazone Home"
              className="inline-block text-2xl sm:text-3xl font-bold text-blue-400 hover:text-blue-300 transition"
            >
              MentoraZone
            </Link>

            <p className="mt-3 text-gray-400 leading-6">
              Guidance • Mentorship • Success
            </p>

            <p className="mt-4 text-sm text-gray-500 leading-6 max-w-sm mx-auto sm:mx-0">
              Mentorazone is a student mentorship platform that helps students
              connect with mentors, book mentorship sessions, access learning
              resources, and get career and educational guidance.
            </p>

            {/* =========================
                SOCIAL MEDIA
            ========================= */}
            <div className="flex justify-center sm:justify-start gap-3 mt-6">

              <a
                href="https://wa.me/917080344938"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mentorazone WhatsApp"
                className="bg-green-600 hover:bg-green-700 p-3 rounded-lg transition"
              >
                <FaWhatsapp size={18} />
              </a>

              <a
                href="https://www.linkedin.com/in/ramdasilds-patel-292882373/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mentorazone LinkedIn"
                className="bg-blue-700 hover:bg-blue-800 p-3 rounded-lg transition"
              >
                <FaLinkedin size={18} />
              </a>

              <a
                href="https://github.com/ramdasilds"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mentorazone GitHub"
                className="bg-gray-800 hover:bg-gray-700 p-3 rounded-lg transition"
              >
                <FaGithub size={18} />
              </a>

              <a
                href="https://www.instagram.com/mentorazone?stkn=ajh4b3k0dGxvcG9n"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mentorazone Instagram"
                className="bg-pink-600 hover:bg-pink-700 p-3 rounded-lg transition"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61593208703944"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mentorazone facebook"
                className="bg-blue-700 hover:bg-blue-800 p-3 rounded-lg transition"
              >
                <FaFacebook  size={18} />
              </a>

            </div>

          </div>

          {/* =========================
              QUICK LINKS
          ========================= */}
          <div>

            <h2 className="text-lg font-semibold mb-5">
              Quick Links
            </h2>

            <nav
              aria-label="Quick Links"
              className="flex flex-col gap-3 text-gray-400"
            >

              <Link
                to="/"
                className="hover:text-blue-400 transition"
              >
                Home
              </Link>

              <Link
                to="/about"
                className="hover:text-blue-400 transition"
              >
                About Us
              </Link>

              <Link
                to="/mentors"
                className="hover:text-blue-400 transition"
              >
                Find a Mentor
              </Link>

              <Link
                to="/services"
                className="hover:text-blue-400 transition"
              >
                Mentorship Services
              </Link>

              <Link
                to="/resources"
                className="hover:text-blue-400 transition"
              >
                Learning Resources
              </Link>

              <Link
                to="/contact"
                className="hover:text-blue-400 transition"
              >
                Contact Us
              </Link>

            </nav>

          </div>

          {/* =========================
              STUDENT
          ========================= */}
          <div>

            <h2 className="text-lg font-semibold mb-5">
              Student
            </h2>

            <nav
              aria-label="Student Links"
              className="flex flex-col gap-3 text-gray-400"
            >

              <Link
                to="/book-mentor"
                className="hover:text-blue-400 transition"
              >
                Book a Mentor
              </Link>

              <Link
                to="/register"
                className="hover:text-blue-400 transition"
              >
                Student Registration
              </Link>

              <Link
                to="/login"
                className="hover:text-blue-400 transition"
              >
                Student Login
              </Link>

              <Link
                to="/contact"
                className="hover:text-blue-400 transition"
              >
                Support
              </Link>

              <a
                href="https://wa.me/917080344938"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Support"
                className="hover:text-green-400 transition"
              >
                WhatsApp Support
              </a>

            </nav>

          </div>

          {/* =========================
              LEGAL + CONTACT
          ========================= */}
          <div>

            <h2 className="text-lg font-semibold mb-5">
              Legal & Contact
            </h2>

            {/* Legal Links */}
            <nav
              aria-label="Legal Links"
              className="flex flex-col gap-3 text-gray-400 mb-6"
            >

              <Link
                to="/privacy-policy"
                className="hover:text-blue-400 transition"
              >
                Privacy Policy
              </Link>

              <Link
                to="/terms-conditions"
                className="hover:text-blue-400 transition"
              >
                Terms & Conditions
              </Link>

              <Link
                to="/refund-policy"
                className="hover:text-blue-400 transition"
              >
                Refund Policy
              </Link>

            </nav>

            {/* Contact Information */}
            <address className="space-y-3 text-sm text-gray-400 not-italic">

              <div className="flex items-start justify-center sm:justify-start gap-3">

                <FaEnvelope
                  className="text-red-400 mt-1 shrink-0"
                  aria-hidden="true"
                />

                <a
                  href="mailto:info@mentorazone.com"
                  className="hover:text-white transition break-all"
                >
                  info@mentorazone.com
                </a>

              </div>

              <div className="flex items-center justify-center sm:justify-start gap-3">

                <FaPhoneAlt
                  className="text-green-400 shrink-0"
                  aria-hidden="true"
                />

                <a
                  href="tel:+917080344938"
                  className="hover:text-white transition"
                >
                  +91 70803 44938
                </a>

              </div>

              <div className="flex items-center justify-center sm:justify-start gap-3">

                <FaMapMarkerAlt
                  className="text-blue-400 shrink-0"
                  aria-hidden="true"
                />

                <span>
                  Noida, Uttar Pradesh, India
                </span>

              </div>

            </address>

          </div>

        </div>

      </div>

      {/* =========================
          BOTTOM
      ========================= */}
      <div className="border-t border-gray-800">

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-5">

          <div className="flex flex-col lg:flex-row items-center justify-between gap-3 text-center">

            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} Mentorazone. All Rights Reserved.
            </p>

            <p className="text-sm text-gray-500">
              ❤️ Developed by Ramdas Patel
            </p>

            <p className="text-sm text-gray-500">
              Made with ❤️ for Students
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;