import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";

import Hero from "../components/Hero";
import Stats from "../components/Stats";
import AboutSection from "../components/AboutSection";
import Features from "../components/Features";
import HowItWorks from "../components/HowItworks";
import WhyChoose from "../components/WhyChoose";
import Testimonials from "../components/Testimonials";
import Pricing from "../components/Pricing";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";
import api from "../api/axios";

function Home() {
  const [announcements, setAnnouncements] = useState([]);
  useEffect(() => {
    const loadAnnouncements = async () => {
      try {
        const response = await api.get(
          "announcements/"
        );
        setAnnouncements(
          Array.isArray(response.data)
            ? response.data
            : []
        );

      } catch (error) {

        console.error(
          "Announcements API Error:",
          error
        );

      }

    };

    loadAnnouncements();

  }, []);


  return (
    <>

      {/* ================================================= */}
      {/* SEO */}
      {/* ================================================= */}

      <Helmet>

        <title>
          Mentorazone | Student Mentorship & Mentor Booking Platform
        </title>

        <meta
          name="description"
          content="Mentorazone helps students connect with experienced mentors, book mentorship sessions, get career guidance, track progress, and access useful learning resources."
        />

        <meta
          name="keywords"
          content="student mentorship, mentor booking, career guidance, online mentors, student mentor platform, Mentora"
        />

        <link
          rel="canonical"
          href="https://mentorazone.com/"
        />

        <meta
          property="og:title"
          content="Mentorazone | Student Mentorship & Mentor Booking Platform"
        />

        <meta
          property="og:description"
          content="Connect with experienced mentors, book mentorship sessions, track progress, and get guidance with Mentora."
        />

        <meta
          property="og:url"
          content="https://mentorazone.com/"
        />

        <meta
          property="og:type"
          content="website"
        />

        <meta
          property="og:site_name"
          content="Mentorazone"
        />
      </Helmet>
      <Hero />
      {announcements.length > 0 && (

        <section className="py-12 bg-gray-50">

          <div className="max-w-7xl mx-auto px-4">

            <div className="text-center mb-8">

              <p className="text-red-600 font-semibold text-sm uppercase tracking-wide">
                Latest Updates
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
                News & Special Offers
              </h2>
              <p className="text-gray-500 mt-3">
                Stay updated with the latest news, announcements and offers from Mentorazone.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

              {announcements.map((announcement) => (
                <div
                  key={announcement.id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition"
                >
                  {/* IMAGE */}
                  {announcement.image && (

                    <img
                      src={announcement.image}
                      alt={announcement.title}
                      className="w-full h-52 object-cover"
                    />

                  )}


                  <div className="p-6">

                    {/* TYPE */}

                    <div className="flex items-center justify-between mb-3">

                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          announcement.announcement_type === "offer"
                            ? "bg-green-100 text-green-700"
                            : announcement.announcement_type === "announcement"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {announcement.announcement_type === "offer"
                          ? "Special Offer"
                          : announcement.announcement_type === "announcement"
                          ? "Announcement"
                          : "News"}
                      </span>
                      {announcement.discount && (

                        <span className="text-green-600 font-bold">
                          {announcement.discount}
                        </span>

                      )}

                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {announcement.title}
                    </h3>

                    <p className="text-gray-600 text-sm leading-6">
                      {announcement.description}
                    </p>
                    {announcement.offer_code && (
                      <div className="mt-5">
                        <p className="text-xs text-gray-500 mb-1">
                          Offer Code
                        </p>
                        <div className="inline-flex items-center px-4 py-2 rounded-lg bg-gray-100 border border-dashed border-gray-300">
                          <span className="font-bold text-gray-800 tracking-wider">
                            {announcement.offer_code}
                          </span>
                        </div>
                      </div>
                    )}
                    {announcement.end_date && (

                      <p className="text-xs text-gray-400 mt-4">
                        Offer valid until{" "}
                        {new Date(
                          announcement.end_date
                        ).toLocaleDateString("en-IN")}
                      </p>

                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      <Stats />
      <AboutSection />
      <Features />
      <HowItWorks />
      <WhyChoose />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
    </>
  );
}


export default Home;