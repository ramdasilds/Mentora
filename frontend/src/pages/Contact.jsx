import { useEffect, useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaWhatsapp,
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";
import api from "../api/axios";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // ==========================================
  // SEO
  // ==========================================

  useEffect(() => {
    document.title =
      "Contact Mentorazone | Student Mentorship & Career Guidance";

    const description =
      "Contact Mentorazone for student mentorship, career guidance, technical support, mentor booking, and learning assistance. Our team is here to help students achieve their career goals.";

    let metaDescription = document.querySelector(
      'meta[name="description"]'
    );

    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }

    metaDescription.setAttribute("content", description);

    // Canonical URL
    let canonical = document.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute(
      "href",
      `${window.location.origin}/contact`
    );
  }, []);

  // ==========================================
  // FORM CHANGE
  // ==========================================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================================
  // SUBMIT CONTACT FORM
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    setShowSuccess(false);
    setErrorMessage("");

    try {
      const token =
        localStorage.getItem("accessToken") ||
        localStorage.getItem("token");

      const response = await api.post(
        "contact/create/",
        formData,
        {
          headers: token
            ? {
                Authorization: `Bearer ${token}`,
              }
            : {},
        }
      );

      console.log("Contact Response:", response.data);

      setShowSuccess(true);

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });

      setTimeout(() => {
        setShowSuccess(false);
      }, 5000);
    } catch (error) {
      console.log(
        "Contact Error:",
        error.response?.data || error
      );

      if (error.response?.status === 401) {
        setErrorMessage(
          "Please login first to send a message."
        );
      } else if (error.response?.status === 400) {
        const errors = error.response?.data;

        const errorMsg = Object.values(errors)
          .flat()
          .join(", ");

        setErrorMessage(errorMsg);
      } else {
        setErrorMessage(
          "Failed to send message. Please try again."
        );
      }

      setTimeout(() => {
        setErrorMessage("");
      }, 5000);
    } finally {
      setIsLoading(false);
    }
  };

  // ==========================================
  // CONTACT CARD
  // ==========================================

  const ContactCard = ({
  icon: Icon,
  title,
  content,
  iconColor,
}) => (
  <div
    className="
      group
      bg-white
      rounded-2xl
      shadow-lg
      p-8
      text-center
      border
      border-gray-100

      hover:bg-gradient-to-br
      hover:from-blue-300
      hover:to-indigo-700
      hover:border-blue-300
      hover:shadow-2xl
      hover:-translate-y-2

      transition-all
      duration-300
    "
  >
    <Icon
      className={`
        text-5xl
        ${iconColor}
        mx-auto
        mb-5
        group-hover:text-white
        group-hover:scale-110
        transition-all
        duration-300
      `}
      aria-hidden="true"
    />

    <h2
      className="
        text-xl
        font-bold
        mb-3
        text-gray-900
        group-hover:text-white
        transition-colors
        duration-300
      "
    >
      {title}
    </h2>

    <p
      className="
        text-gray-600
        group-hover:text-blue-50
        transition-colors
        duration-300
      "
    >
      {content}
    </p>
  </div>
);

  // ==========================================
  // SOCIAL BUTTON
  // ==========================================

  const SocialButton = ({
    href,
    bgColor,
    icon: Icon,
    text,
  }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Mentorazone ${text}`}
      className={`${bgColor} text-white px-6 py-4 rounded-xl hover:scale-105 transition-transform duration-300 flex items-center gap-2`}
    >
      <Icon
        className="text-2xl"
        aria-hidden="true"
      />

      {text}
    </a>
  );

  return (
    <main className="bg-gray-50">

      {/* ======================================
          HERO SECTION
      ====================================== */}

      <section
        className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 text-white"
        aria-labelledby="contact-heading"
      >
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">

          <h1
            id="contact-heading"
            className="text-5xl md:text-6xl font-extrabold"
          >
            Contact MentoraZone
          </h1>

          <p className="text-xl text-gray-200 mt-6 max-w-3xl mx-auto">
            Have questions about student mentorship, career
            guidance, mentor booking, or our learning services?
            Contact the Mentorazone team and we will be happy to
            help you.
          </p>

        </div>
      </section>


      {/* ======================================
          CONTACT INFORMATION
      ====================================== */}

      <section
        className="py-20"
        aria-labelledby="contact-information"
      >
        <div className="max-w-7xl mx-auto px-6">

          <h2
            id="contact-information"
            className="text-4xl font-bold text-center mb-12"
          >
            Get in Touch With MentoraZone
          </h2>

          <div className="grid md:grid-cols-4 gap-8">

            <ContactCard
              icon={FaPhoneAlt}
              title="Phone"
              content="+91 7080344938"
              iconColor="text-blue-600"
            />

            <ContactCard
              icon={FaEnvelope}
              title="Email"
              content="info@mentorazone.com"
              iconColor="text-red-500"
            />

            <ContactCard
              icon={FaMapMarkerAlt}
              title="Address"
              content="Noida, Uttar Pradesh, India"
              iconColor="text-green-600"
            />

            <ContactCard
              icon={FaClock}
              title="Working Hours"
              content="Monday - Saturday | 9:00 AM - 7:00 PM"
              iconColor="text-purple-600"
            />

          </div>
        </div>
      </section>


      {/* ======================================
          CONTACT FORM
      ====================================== */}

      <section
        className="pb-24"
        aria-labelledby="send-message"
      >
        <div className="max-w-5xl mx-auto px-6">

          <div className="bg-white rounded-3xl shadow-xl p-10">

            <h2
              id="send-message"
              className="text-4xl font-bold mb-4 text-center"
            >
              Send Us a Message
            </h2>

            <p className="text-gray-600 text-center mb-8">
              Contact Mentorazone for mentorship, career guidance,
              technical support, or any other queries.
            </p>


            {/* SUCCESS */}

            {showSuccess && (
              <div
                className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-xl mb-6"
                role="alert"
              >
                <p>
                  ✅ Message sent successfully!
                </p>
              </div>
            )}


            {/* ERROR */}

            {errorMessage && (
              <div
                className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl mb-6"
                role="alert"
              >
                <p>
                  ❌ {errorMessage}
                </p>
              </div>
            )}


            <form
              onSubmit={handleSubmit}
              className="grid md:grid-cols-2 gap-6"
            >

              {/* NAME */}

              <div>
                <label
                  htmlFor="name"
                  className="block font-semibold text-gray-700 mb-2"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  required
                />
              </div>


              {/* EMAIL */}

              <div>
                <label
                  htmlFor="email"
                  className="block font-semibold text-gray-700 mb-2"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  required
                />
              </div>


              {/* PHONE */}

              <div>
                <label
                  htmlFor="phone"
                  className="block font-semibold text-gray-700 mb-2"
                >
                  Phone Number
                </label>

                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  required
                />
              </div>


              {/* SUBJECT */}

              <div>
                <label
                  htmlFor="subject"
                  className="block font-semibold text-gray-700 mb-2"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  type="text"
                  name="subject"
                  placeholder="Enter message subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  required
                />
              </div>


              {/* MESSAGE */}

              <div className="md:col-span-2">

                <label
                  htmlFor="message"
                  className="block font-semibold text-gray-700 mb-2"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  required
                />

              </div>


              {/* SUBMIT */}

              <button
                type="submit"
                disabled={isLoading}
                className={`bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl md:col-span-2 text-lg font-bold transition ${
                  isLoading
                    ? "opacity-50 cursor-not-allowed"
                    : ""
                }`}
              >
                {isLoading
                  ? "Sending..."
                  : "Send Message"}
              </button>

            </form>

          </div>
        </div>
      </section>


      {/* ======================================
          LOCATION
      ====================================== */}

      <section
        className="pb-24"
        aria-labelledby="our-location"
      >
        <div className="max-w-7xl mx-auto px-6">

          <h2
            id="our-location"
            className="text-4xl font-bold text-center mb-10"
          >
            MentoraZone Location
          </h2>

          <div className="rounded-3xl overflow-hidden shadow-xl">

            <iframe
              title="Mentorazone office location in Noida, Uttar Pradesh, India"
              src="https://www.google.com/maps?q=Noida,India&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

          </div>

        </div>
      </section>


      {/* ======================================
          SOCIAL MEDIA
      ====================================== */}

      <section
        className="pb-24"
        aria-labelledby="connect-with-us"
      >
        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2
            id="connect-with-us"
            className="text-4xl font-bold mb-10"
          >
            Connect With MentoraZone
          </h2>

          <div className="flex justify-center gap-6 flex-wrap">

            <SocialButton
              href="https://wa.me/917080344938"
              bgColor="bg-green-500 hover:bg-green-600"
              icon={FaWhatsapp}
              text="WhatsApp"
            />

            <SocialButton
              href="https://www.linkedin.com/in/ramdasilds-patel-292882373/"
              bgColor="bg-blue-700 hover:bg-blue-800"
              icon={FaLinkedin}
              text="LinkedIn"
            />

            <SocialButton
              href="https://github.com/ramdasilds"
              bgColor="bg-black hover:bg-gray-800"
              icon={FaGithub}
              text="GitHub"
            />

            <SocialButton
              href="https://www.instagram.com/mentorazone?stkn=ajh4b3k0dGxvcG9n"
              bgColor="bg-pink-600 hover:bg-pink-700"
              icon={FaInstagram}
              text="Instagram"
            />
              <SocialButton
              href="https://www.instagram.com/mentorazone?stkn=ajh4b3k0dGxvcG9n"
              bgColor="bg-blue-700 hover:bg-blue-800"
              icon={FaFacebook }
              text="Facebook"
            />

          </div>

        </div>
      </section>


      {/* ======================================
          FAQ
      ====================================== */}

      <section
        className="bg-white py-24"
        aria-labelledby="faq-heading"
      >
        <div className="max-w-5xl mx-auto px-6">

          <h2
            id="faq-heading"
            className="text-4xl font-bold text-center mb-12"
          >
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">

            <article className="bg-gray-100 p-6 rounded-xl hover:shadow-lg transition-shadow">

              <h3 className="font-bold text-xl mb-2">
                How can I book a mentor on Mentorazone?
              </h3>

              <p className="text-gray-600">
                Register on Mentorazone, browse available mentors,
                select a mentor and service, complete the payment,
                and book your mentorship session.
              </p>

            </article>


            <article className="bg-gray-100 p-6 rounded-xl hover:shadow-lg transition-shadow">

              <h3 className="font-bold text-xl mb-2">
                Can I become a mentor on Mentorazone?
              </h3>

              <p className="text-gray-600">
                Yes. You can apply through the Become Mentor page.
                Our team will review your application and contact
                you regarding the next steps.
              </p>

            </article>


            <article className="bg-gray-100 p-6 rounded-xl hover:shadow-lg transition-shadow">

              <h3 className="font-bold text-xl mb-2">
                What services does Mentorazone provide?
              </h3>

              <p className="text-gray-600">
                Mentorazone provides academic guidance, career
                mentorship, technical guidance, interview
                preparation, and personalized student support.
              </p>

            </article>


            <article className="bg-gray-100 p-6 rounded-xl hover:shadow-lg transition-shadow">

              <h3 className="font-bold text-xl mb-2">
                Is online payment secure?
              </h3>

              <p className="text-gray-600">
                Yes. Online payments for Mentorazone services are
                securely processed through Razorpay.
              </p>

            </article>

          </div>

        </div>
      </section>


      {/* ======================================
          FINAL CTA
      ====================================== */}

      <section className="bg-gradient-to-r from-blue-700 to-purple-700 text-white py-24">

        <div className="max-w-5xl mx-auto text-center px-6">

          <h2 className="text-5xl font-bold">
            Need Immediate Help?
          </h2>

          <p className="text-xl mt-6">
            Chat directly with the Mentorazone support team on WhatsApp.
          </p>

          <button
            onClick={() =>
              window.open(
                "https://wa.me/917080344938",
                "_blank"
              )
            }
            aria-label="Chat with Mentorazone support on WhatsApp"
            className="bg-green-500 hover:bg-green-600 px-8 py-4 rounded-xl mt-10 text-xl font-bold transition-transform hover:scale-105"
          >
            <FaWhatsapp
              className="inline mr-2"
              aria-hidden="true"
            />

            Chat on WhatsApp
          </button>

        </div>

      </section>

    </main>
  );
}

export default Contact;