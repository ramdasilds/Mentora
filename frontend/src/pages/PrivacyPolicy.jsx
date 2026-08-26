import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ShieldCheck,
  UserCheck,
  Database,
  CreditCard,
  Lock,
  Mail,
  ArrowLeft,
} from "lucide-react";

function PrivacyPolicy() {
  return (
    <>
      {/* ================================
          SEO
      ================================= */}

      <Helmet>
        <title>
          Privacy Policy | Mentorazone Student Mentorship Platform
        </title>

        <meta
          name="description"
          content="Read Mentorazone's Privacy Policy to understand how we collect, use, protect, and manage personal information, payments, accounts, bookings, and communications."
        />

        <meta
          name="keywords"
          content="Mentorazone privacy policy, student mentorship privacy policy, mentor booking privacy, student data protection, Mentora data privacy"
        />

        <meta
          name="robots"
          content="index, follow"
        />

        <link
          rel="canonical"
          href="https://mentorazone.com/privacy-policy"
        />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Privacy Policy | Mentorazone"
        />

        <meta
          property="og:description"
          content="Learn how Mentorazone collects, uses, protects, and manages user information."
        />

        <meta
          property="og:url"
          content="https://mentorazone.com/privacy-policy"
        />

        <meta
          property="og:type"
          content="website"
        />

        <meta
          property="og:site_name"
          content="Mentorazone"
        />

        {/* Twitter */}
        <meta
          name="twitter:card"
          content="summary"
        />

        <meta
          name="twitter:title"
          content="Privacy Policy | Mentorazone"
        />

        <meta
          name="twitter:description"
          content="Read Mentorazone's Privacy Policy and learn how your information is collected and protected."
        />
      </Helmet>

      <div className="min-h-screen bg-gray-50">

        {/* HERO */}

        <section className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 text-white">

          <div className="max-w-5xl mx-auto px-6 py-20 text-center">

            <div className="flex justify-center mb-6">

              <div className="bg-white/20 p-4 rounded-2xl">

                <ShieldCheck size={48} />

              </div>

            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold">
              Privacy Policy
            </h1>

            <p className="text-blue-100 mt-5 text-lg">
              Your privacy and the security of your personal information
              are important to us.
            </p>

            <p className="text-blue-200 mt-3 text-sm">
              Last Updated: August 2026
            </p>

          </div>

        </section>

        {/* CONTENT */}

        <main className="max-w-5xl mx-auto px-6 py-12">

          {/* INTRODUCTION */}

          <section className="bg-white rounded-2xl shadow-md p-8 mb-8">

            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              1. Introduction
            </h2>

            <p className="text-gray-600 leading-8">
              Welcome to Mentorazone. Mentorazone is a student mentorship platform
              designed to help students connect with mentors, book mentorship
              sessions, access learning resources, and receive educational
              and career guidance.
            </p>

            <p className="text-gray-600 leading-8 mt-4">
              This Privacy Policy explains how Mentorazone collects, uses, stores,
              and protects information when you use our website and services.
            </p>

          </section>

          {/* INFORMATION */}

          <section className="bg-white rounded-2xl shadow-md p-8 mb-8">

            <div className="flex items-center gap-3 mb-5">

              <Database
                className="text-blue-600"
                size={30}
              />

              <h2 className="text-2xl font-bold text-gray-800">
                2. Information We Collect
              </h2>

            </div>

            <p className="text-gray-600 leading-8 mb-4">
              Depending on how you use Mentorazone, we may collect the following
              information:
            </p>

            <ul className="list-disc pl-6 space-y-3 text-gray-600">

              <li>Name and basic profile information</li>

              <li>Email address</li>

              <li>Phone number</li>

              <li>Login and account information</li>

              <li>Mentor or student profile information</li>

              <li>Booking and appointment information</li>

              <li>
                Messages or information submitted through our contact forms
              </li>

              <li>
                Information related to transactions and payments
              </li>

              <li>
                Technical information such as browser, device, and website
                usage information
              </li>

            </ul>

          </section>

          {/* HOW WE USE */}

          <section className="bg-white rounded-2xl shadow-md p-8 mb-8">

            <div className="flex items-center gap-3 mb-5">

              <UserCheck
                className="text-indigo-600"
                size={30}
              />

              <h2 className="text-2xl font-bold text-gray-800">
                3. How We Use Your Information
              </h2>

            </div>

            <p className="text-gray-600 leading-8 mb-4">
              We may use the information collected to:
            </p>

            <ul className="list-disc pl-6 space-y-3 text-gray-600">

              <li>Create and manage user accounts</li>

              <li>Provide mentorship services</li>

              <li>Process mentor bookings</li>

              <li>Process and verify payments</li>

              <li>Provide customer and technical support</li>

              <li>
                Send important account and booking notifications
              </li>

              <li>Improve our website and services</li>

              <li>
                Prevent fraud, misuse, and unauthorized activity
              </li>

              <li>
                Comply with applicable legal requirements
              </li>

            </ul>

          </section>

          {/* PAYMENTS */}

          <section className="bg-white rounded-2xl shadow-md p-8 mb-8">

            <div className="flex items-center gap-3 mb-5">

              <CreditCard
                className="text-green-600"
                size={30}
              />

              <h2 className="text-2xl font-bold text-gray-800">
                4. Payments
              </h2>

            </div>

            <p className="text-gray-600 leading-8">
              Mentorazone may use third-party payment service providers such as
              Razorpay to process online payments. Payment information may be
              processed directly by the payment provider according to its own
              privacy policy and security practices.
            </p>

            <p className="text-gray-600 leading-8 mt-4">
              Mentorazone does not intend to store complete debit card, credit
              card, CVV, or banking credentials on its own servers.
            </p>

          </section>

          {/* DATA SECURITY */}

          <section className="bg-white rounded-2xl shadow-md p-8 mb-8">

            <div className="flex items-center gap-3 mb-5">

              <Lock
                className="text-purple-600"
                size={30}
              />

              <h2 className="text-2xl font-bold text-gray-800">
                5. Data Security
              </h2>

            </div>

            <p className="text-gray-600 leading-8">
              We take reasonable technical and organizational measures to
              protect personal information against unauthorized access,
              alteration, disclosure, or destruction.
            </p>

            <p className="text-gray-600 leading-8 mt-4">
              However, no method of transmission or storage over the internet
              can be guaranteed to be completely secure.
            </p>

          </section>

          {/* DATA SHARING */}

          <section className="bg-white rounded-2xl shadow-md p-8 mb-8">

            <h2 className="text-2xl font-bold text-gray-800 mb-5">
              6. Sharing of Information
            </h2>

            <p className="text-gray-600 leading-8">
              We may share limited information with trusted service providers
              when necessary to operate Mentorazone, process payments, provide
              hosting or infrastructure, deliver communications, or provide
              technical support.
            </p>

            <p className="text-gray-600 leading-8 mt-4">
              We do not intend to sell users' personal information to third
              parties.
            </p>

          </section>

          {/* COOKIES */}

          <section className="bg-white rounded-2xl shadow-md p-8 mb-8">

            <h2 className="text-2xl font-bold text-gray-800 mb-5">
              7. Cookies and Similar Technologies
            </h2>

            <p className="text-gray-600 leading-8">
              Mentorazone may use cookies, local storage, or similar technologies
              to maintain authentication sessions, remember preferences,
              improve functionality, and understand website usage.
            </p>

          </section>

          {/* USER RIGHTS */}

          <section className="bg-white rounded-2xl shadow-md p-8 mb-8">

            <h2 className="text-2xl font-bold text-gray-800 mb-5">
              8. Your Information and Rights
            </h2>

            <p className="text-gray-600 leading-8">
              Depending on applicable law, you may have rights regarding your
              personal information, including requesting access, correction,
              or deletion of certain information.
            </p>

            <p className="text-gray-600 leading-8 mt-4">
              To make a privacy-related request, please contact us using the
              contact details provided below.
            </p>

          </section>

          {/* CHILDREN */}

          <section className="bg-white rounded-2xl shadow-md p-8 mb-8">

            <h2 className="text-2xl font-bold text-gray-800 mb-5">
              9. Children's Privacy
            </h2>

            <p className="text-gray-600 leading-8">
              Mentora is intended to provide educational and mentorship
              services to students and users who are legally permitted to use
              such services. Where required, appropriate parental or guardian
              consent shozoneuld be obtained for minors.
            </p>

          </section>

          {/* CHANGES */}

          <section className="bg-white rounded-2xl shadow-md p-8 mb-8">

            <h2 className="text-2xl font-bold text-gray-800 mb-5">
              10. Changes to This Privacy Policy
            </h2>

            <p className="text-gray-600 leading-8">
              We may update this Privacy Policy from time to time to reflect
              changes in our services, technology, or legal requirements.
              Updated versions will be published on this page with a revised
              "Last Updated" date.
            </p>

          </section>

          {/* CONTACT */}

          <section className="bg-white rounded-2xl shadow-md p-8 mb-8">

            <div className="flex items-center gap-3 mb-5">

              <Mail
                className="text-red-500"
                size={30}
              />

              <h2 className="text-2xl font-bold text-gray-800">
                11. Contact Us
              </h2>

            </div>

            <p className="text-gray-600 leading-8">
              If you have questions about this Privacy Policy or how Mentorazone
              handles your information, you can contact us at:
            </p>

            <div className="mt-5 space-y-2 text-gray-700">

              <p>
                <strong>Mentorazone</strong>
              </p>

              <p>
                Email: mentorazone497@gmail.com
              </p>

              <p>
                Location: Noida, Uttar Pradesh, India
              </p>

              <p>
                Phone: +91 7080344938
              </p>

            </div>

          </section>

          {/* BACK */}

          <div className="text-center mt-10">

            <Link
              to="/"
              className="
                inline-flex
                items-center
                gap-2
                bg-blue-600
                hover:bg-blue-700
                text-white
                px-6
                py-3
                rounded-xl
                font-semibold
                transition
              "
            >
              <ArrowLeft size={18} />
              Back to Home
            </Link>

          </div>

        </main>

      </div>
    </>
  );
}

export default PrivacyPolicy;