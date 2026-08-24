import { useEffect, useState } from "react";
import {
  FaGraduationCap,
  FaCode,
  FaUsers,
  FaChartLine,
  FaRocket,
  FaAward,
  FaHandsHelping,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import api from "../api/axios";

function Services() {
  const navigate = useNavigate();

  const [activeCategory, setActiveCategory] = useState("all");
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  // ==========================================
  // SEO
  // ==========================================

  const pageTitle =
    "Mentorship Services | Career, Technical & Academic Guidance | Mentora";

  const pageDescription =
    "Explore Mentora's mentorship services including career guidance, technical mentoring, academic support, interview preparation, project guidance and personalized learning.";

  const pageUrl = "https://mentorazone.com/services";

  // ==========================================
  // SERVICE CATEGORIES
  // ==========================================

  const categories = [
    { id: "all", label: "All Services" },
    { id: "academic", label: "Academic" },
    { id: "career", label: "Career Guidance" },
    { id: "technical", label: "Technical" },
    { id: "personal", label: "Personal" },
  ];

  // ==========================================
  // LOAD SERVICES FROM BACKEND
  // ==========================================

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const response = await api.get("services/");

      console.log("Services Data:", response.data);

      setServices(response.data);
    } catch (error) {
      console.error("Services Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // FILTER SERVICES
  // ==========================================

  const filteredServices =
    activeCategory === "all"
      ? services
      : services.filter(
          (service) => service.category === activeCategory
        );

  // ==========================================
  // BOOK NOW
  // ==========================================

  const handleBookNow = (service) => {
    if (!service || !service.id) {
      alert("Service information is missing.");
      return;
    }

    navigate(`/booking/1?service=${service.id}`);
  };

  // ==========================================
  // SERVICE CARD
  // ==========================================

  const ServiceCard = ({ service }) => {
    const colorClasses = {
      academic: "hover:border-blue-500",
      career: "hover:border-purple-500",
      technical: "hover:border-green-500",
      personal: "hover:border-orange-500",
    };

    const buttonColors = {
      academic: "bg-blue-600 hover:bg-blue-700",
      career: "bg-purple-600 hover:bg-purple-700",
      technical: "bg-green-600 hover:bg-green-700",
      personal: "bg-orange-600 hover:bg-orange-700",
    };

    const icons = {
      academic: (
        <FaGraduationCap className="text-5xl text-blue-600" />
      ),
      career: (
        <FaChartLine className="text-5xl text-purple-600" />
      ),
      technical: (
        <FaCode className="text-5xl text-green-600" />
      ),
      personal: (
        <FaHandsHelping className="text-5xl text-orange-600" />
      ),
    };

    const features = [
      `${service.duration} minutes session`,
      "Expert mentor guidance",
      "Personalized support",
      "Progress tracking",
    ];

    return (
      <article
        className={`bg-white rounded-2xl shadow-lg p-8 border-2 border-transparent ${
          colorClasses[service.category] ||
          "hover:border-blue-500"
        } transition-all duration-300 hover:shadow-2xl hover:-translate-y-2`}
      >
        {/* ICON */}

        <div className="mb-6">
          {icons[service.category] || (
            <FaRocket className="text-5xl text-blue-600" />
          )}
        </div>

        {/* TITLE */}

        <h2 className="text-2xl font-bold mb-3">
          {service.name}
        </h2>

        {/* CATEGORY */}

        <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium mb-4 capitalize">
          {service.category}
        </span>

        {/* DESCRIPTION */}

        <p className="text-gray-600 mb-5 leading-7">
          {service.description}
        </p>

        {/* FEATURES */}

        <ul className="space-y-2 mb-6">
          {features.map((feature, index) => (
            <li
              key={index}
              className="flex items-start gap-2 text-gray-700"
            >
              <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />

              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* MENTORS */}

        <div className="mb-5">
          <p className="text-sm font-semibold text-gray-700 mb-2">
            Available Mentors
          </p>

          {service.mentors &&
          service.mentors.length > 0 ? (
            <p className="text-sm text-gray-600">
              {service.mentors.length} mentor
              {service.mentors.length > 1
                ? "s"
                : ""}{" "}
              available
            </p>
          ) : (
            <p className="text-sm text-gray-400">
              Mentor information unavailable
            </p>
          )}
        </div>

        {/* PRICE + BUTTON */}

        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
          <div>
            <span className="text-2xl font-bold text-blue-600">
              ₹{service.price}
            </span>

            <p className="text-xs text-gray-500 mt-1">
              per session
            </p>
          </div>

          <button
            onClick={() => handleBookNow(service)}
            className={`${
              buttonColors[service.category] ||
              "bg-blue-600 hover:bg-blue-700"
            } text-white px-6 py-2 rounded-xl font-semibold transition flex items-center gap-2 hover:scale-105`}
          >
            Book Now

            <FaArrowRight className="text-sm" />
          </button>
        </div>
      </article>
    );
  };

  // ==========================================
  // STAT CARD
  // ==========================================

  const StatCard = ({
    icon: Icon,
    number,
    label,
    color,
  }) => (
    <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
      <Icon
        className={`text-4xl text-${color}-600 mx-auto mb-3`}
      />

      <div className="text-2xl font-bold">
        {number}
      </div>

      <div className="text-gray-600 mt-1">
        {label}
      </div>
    </div>
  );

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <>
        <Helmet>
          <title>{pageTitle}</title>

          <meta
            name="description"
            content={pageDescription}
          />

          <link
            rel="canonical"
            href={pageUrl}
          />
        </Helmet>

        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-3">
              Loading Services...
            </div>

            <p className="text-gray-500">
              Please wait
            </p>
          </div>
        </div>
      </>
    );
  }

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <>
      {/* ======================================
          SEO
      ====================================== */}

      <Helmet>
        <title>{pageTitle}</title>

        <meta
          name="description"
          content={pageDescription}
        />

        <meta
          name="robots"
          content="index, follow"
        />

        <link
          rel="canonical"
          href={pageUrl}
        />

        {/* OPEN GRAPH */}

        <meta
          property="og:title"
          content="Mentorship Services | Mentora"
        />

        <meta
          property="og:description"
          content={pageDescription}
        />

        <meta
          property="og:url"
          content={pageUrl}
        />

        <meta
          property="og:type"
          content="website"
        />

        <meta
          property="og:site_name"
          content="Mentora"
        />

        {/* TWITTER */}

        <meta
          name="twitter:card"
          content="summary_large_image"
        />

        <meta
          name="twitter:title"
          content="Mentorship Services | Mentora"
        />

        <meta
          name="twitter:description"
          content={pageDescription}
        />
      </Helmet>

      <main className="bg-gray-50">

        {/* ======================================
            HERO
        ====================================== */}

        <section className="bg-gradient-to-r from-blue-700 to-purple-700 text-white py-20">
          <div className="max-w-5xl mx-auto text-center px-6">

            <h1 className="text-5xl font-bold mb-6">
              Mentorship Services
            </h1>

            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-8">
              Explore Mentora's academic, career, technical and
              personal mentorship services designed to help students
              build skills, prepare for interviews, complete projects
              and achieve their career goals.
            </p>

          </div>
        </section>

        {/* ======================================
            STATISTICS
        ====================================== */}

        <section className="py-16 bg-white">

          <div className="max-w-7xl mx-auto px-6">

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

              <StatCard
                icon={FaUsers}
                number="10,000+"
                label="Students Mentored"
                color="blue"
              />

              <StatCard
                icon={FaGraduationCap}
                number="500+"
                label="Expert Mentors"
                color="purple"
              />

              <StatCard
                icon={FaCode}
                number="200+"
                label="Skills Covered"
                color="green"
              />

              <StatCard
                icon={FaAward}
                number="95%"
                label="Success Rate"
                color="orange"
              />

            </div>

          </div>

        </section>

        {/* ======================================
            CATEGORY FILTER
        ====================================== */}

        <section className="py-12">

          <div className="max-w-7xl mx-auto px-6">

            <div className="text-center mb-8">

              <h2 className="text-3xl font-bold">
                Explore Our Mentorship Services
              </h2>

              <p className="text-gray-600 mt-3">
                Choose the type of guidance that matches your
                learning and career goals.
              </p>

            </div>

            <div className="flex flex-wrap justify-center gap-4">

              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() =>
                    setActiveCategory(category.id)
                  }
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    activeCategory === category.id
                      ? "bg-blue-600 text-white shadow-lg scale-105"
                      : "bg-white text-gray-700 hover:bg-gray-100 hover:scale-105"
                  }`}
                >
                  {category.label}
                </button>
              ))}

            </div>

          </div>

        </section>

        {/* ======================================
            SERVICES GRID
        ====================================== */}

        <section className="pb-24">

          <div className="max-w-7xl mx-auto px-6">

            {filteredServices.length === 0 ? (

              <div className="bg-white rounded-2xl shadow p-12 text-center">

                <FaRocket className="text-5xl text-gray-300 mx-auto mb-5" />

                <h2 className="text-2xl font-bold text-gray-700">
                  No Services Available
                </h2>

                <p className="text-gray-500 mt-2">
                  There are currently no active services
                  in this category.
                </p>

              </div>

            ) : (

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                {filteredServices.map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                  />
                ))}

              </div>

            )}

          </div>

        </section>

        {/* ======================================
            WHY CHOOSE US
        ====================================== */}

        <section className="py-24 bg-white">

          <div className="max-w-7xl mx-auto px-6">

            <div className="text-center mb-12">

              <h2 className="text-4xl font-bold">
                Why Choose Mentora?
              </h2>

              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                Get practical guidance and personalized support
                from experienced mentors.
              </p>

            </div>

            <div className="grid md:grid-cols-3 gap-8">

              <div className="text-center p-8 rounded-2xl hover:shadow-xl transition-shadow">

                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">

                  <FaHandsHelping className="text-3xl text-blue-600" />

                </div>

                <h3 className="text-xl font-bold mb-3">
                  Expert Mentors
                </h3>

                <p className="text-gray-600 leading-7">
                  Learn from experienced professionals with
                  practical knowledge in their respective fields.
                </p>

              </div>

              <div className="text-center p-8 rounded-2xl hover:shadow-xl transition-shadow">

                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">

                  <FaChartLine className="text-3xl text-purple-600" />

                </div>

                <h3 className="text-xl font-bold mb-3">
                  Personalized Learning
                </h3>

                <p className="text-gray-600 leading-7">
                  Get personalized guidance based on your
                  learning objectives, skills and career goals.
                </p>

              </div>

              <div className="text-center p-8 rounded-2xl hover:shadow-xl transition-shadow">

                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">

                  <FaRocket className="text-3xl text-green-600" />

                </div>

                <h3 className="text-xl font-bold mb-3">
                  Career Success
                </h3>

                <p className="text-gray-600 leading-7">
                  Build practical skills, prepare for interviews
                  and move closer to your career goals.
                </p>

              </div>

            </div>

          </div>

        </section>

        {/* ======================================
            CTA
        ====================================== */}

        <section className="bg-gradient-to-r from-blue-700 to-purple-700 text-white py-24">

          <div className="max-w-5xl mx-auto text-center px-6">

            <h2 className="text-5xl font-bold mb-6">
              Ready to Transform Your Career?
            </h2>

            <p className="text-xl text-gray-200 mb-10">
              Connect with experienced mentors and start your
              personalized learning journey with Mentora.
            </p>

            <div className="flex justify-center gap-4 flex-wrap">

              <button
                onClick={() => navigate("/register")}
                className="bg-white text-blue-700 px-8 py-4 rounded-xl text-lg font-bold hover:scale-105 transition-transform"
              >
                Get Started Now
              </button>

              <button
                onClick={() => navigate("/book-mentor")}
                className="bg-white text-blue-700 px-8 py-4 rounded-xl text-lg font-bold hover:scale-105 transition-transform"
              >
                Find Mentor
              </button>

            </div>

          </div>

        </section>

      </main>
    </>
  );
}

export default Services;