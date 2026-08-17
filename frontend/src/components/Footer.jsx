function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-10 sm:py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-center sm:text-left">

          {/* Brand */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-blue-400">
              Mentora
            </h2>

            <p className="mt-3 text-gray-400 leading-6">
              Guidance • Mentorship • Success
            </p>

            <p className="mt-3 text-sm text-gray-500 max-w-sm mx-auto sm:mx-0">
              Empowering students with the right mentorship and guidance
              to achieve their career goals.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-2 text-gray-400">
              <a
                href="/"
                className="hover:text-blue-400 transition"
              >
                Home
              </a>

              <a
                href="/mentors"
                className="hover:text-blue-400 transition"
              >
                Mentors
              </a>

              <a
                href="/services"
                className="hover:text-blue-400 transition"
              >
                Services
              </a>

              <a
                href="/contact"
                className="hover:text-blue-400 transition"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Contact
            </h3>

            <div className="text-gray-400 space-y-2">

              <p>
                📧 mentorazone497@gmail.com
              </p>

              <p>
                📞 +91 70803 44938
              </p>

              <p>
                📍 India
              </p>

            </div>
          </div>

        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800">

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-5">

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center">

            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} Mentora. All Rights Reserved.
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