import { useState } from 'react';
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaWhatsapp,
  FaLinkedin,
  FaGithub,
  FaInstagram
} from "react-icons/fa";
import api from "../api/axios";

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // ✅ UPDATED: Real API call with authentication
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setShowSuccess(false);
    setErrorMessage('');

    try {
      // Get token from localStorage
      const token = localStorage.getItem('token'); // or 'accessToken' whatever you're using
      
      // Send request with Authorization header
      const response = await api.post("contact/create/", formData, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      console.log('Response:', response.data); // For debugging

      // Success
      setShowSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      // Hide success message after 5 seconds
      setTimeout(() => setShowSuccess(false), 5000);

    } catch (error) {
      console.log('Error details:', error.response?.data);
      
      // Handle different error cases
      if (error.response?.status === 401) {
        setErrorMessage('❌ Please login first to send message.');
      } else if (error.response?.status === 400) {
        // Validation errors
        const errors = error.response?.data;
        const errorMsg = Object.values(errors).flat().join(', ');
        setErrorMessage(`❌ ${errorMsg}`);
      } else {
        setErrorMessage('❌ Failed to send message. Please try again.');
      }
      
      setTimeout(() => setErrorMessage(''), 5000);
    } finally {
      setIsLoading(false);
    }
  };

  // Contact Card Component
  const ContactCard = ({ icon: Icon, title, content, iconColor }) => (
    <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300">
      <Icon className={`text-5xl ${iconColor} mx-auto mb-5`} />
      <h2 className="text-xl font-bold mb-3">{title}</h2>
      <p className="text-gray-600" dangerouslySetInnerHTML={{ __html: content }} />
    </div>
  );

  // Social Media Button Component
  const SocialButton = ({ href, bgColor, icon: Icon, text }) => (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`${bgColor} text-white px-6 py-4 rounded-xl hover:scale-105 transition-transform duration-300 flex items-center gap-2`}
    >
      <Icon className="text-2xl" />
      {text}
    </a>
  );

  return (
    <div className="bg-gray-50">
      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold">
            Contact Us
          </h1>
          <p className="text-xl text-gray-200 mt-6 max-w-3xl mx-auto">
            We'd love to hear from you. Whether you have a question, need support,
            or want to become a mentor, our team is always ready to help.
          </p>
        </div>
      </section>

      {/* CONTACT INFO */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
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
              content="mentorazone497@gmail.com"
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
              content="Mon - Sat<br />9:00 AM - 7:00 PM"
              iconColor="text-purple-600"
            />
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="pb-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-white rounded-3xl shadow-xl p-10">
            <h2 className="text-4xl font-bold mb-8 text-center">
              Send us a Message
            </h2>
            
            {/* Success Message */}
            {showSuccess && (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-xl mb-6">
                <p>✅ Message sent successfully!</p>
              </div>
            )}
            
            {/* Error Message */}
            {errorMessage && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl mb-6">
                <p>❌ {errorMessage}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                required
              />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                required
              />
              <textarea
                name="message"
                rows="6"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
                className="border rounded-xl p-4 md:col-span-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                required
              ></textarea>
              <button
                type="submit"
                disabled={isLoading}
                className={`bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl md:col-span-2 text-lg font-bold transition ${
                  isLoading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isLoading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* GOOGLE MAP */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-10">
            Our Location
          </h2>
          <div className="rounded-3xl overflow-hidden shadow-xl">
            <iframe
              title="Mentora Location"
              src="https://www.google.com/maps?q=Noida,India&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      {/* SOCIAL MEDIA */}
      <section className="pb-24">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-10">
            Connect With Us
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
              href="https://www.instagram.com/mentora497?igsh=ajh4b3k0dGxvcG9n"
              bgColor="bg-pink-600 hover:bg-pink-700"
              icon={FaInstagram}
              text="Instagram"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-24">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            <div className="bg-gray-100 p-6 rounded-xl hover:shadow-lg transition-shadow">
              <h3 className="font-bold text-xl mb-2">
                How can I book a mentor?
              </h3>
              <p className="text-gray-600">
                Simply register, browse mentors, select one, complete payment, and book your session.
              </p>
            </div>
            <div className="bg-gray-100 p-6 rounded-xl hover:shadow-lg transition-shadow">
              <h3 className="font-bold text-xl mb-2">
                Can I become a mentor?
              </h3>
              <p className="text-gray-600">
                Yes. Apply through our Become Mentor page and our team will review your application.
              </p>
            </div>
            <div className="bg-gray-100 p-6 rounded-xl hover:shadow-lg transition-shadow">
              <h3 className="font-bold text-xl mb-2">
                Is online payment secure?
              </h3>
              <p className="text-gray-600">
                Yes. All payments are processed securely using Razorpay.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-700 to-purple-700 text-white py-24">
        <div className="max-w-5xl mx-auto text-center px-6">
          <h2 className="text-5xl font-bold">
            Need Immediate Help?
          </h2>
          <p className="text-xl mt-6">
            Chat directly with our support team on WhatsApp.
          </p>
          <button
            onClick={() =>
              window.open(
                "https://wa.me/917080344938",
                "_blank"
              )
            }
            className="bg-green-500 hover:bg-green-600 px-8 py-4 rounded-xl mt-10 text-xl font-bold transition-transform hover:scale-105"
          >
            <FaWhatsapp className="inline mr-2" />
            Chat on WhatsApp
          </button>
        </div>
      </section>
    </div>
  );
}

export default Contact;