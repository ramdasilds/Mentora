import {
  FaUsers,
  FaStar,
  FaLaptopCode,
  FaHandshake,
  FaAward,
  FaRocket,
  FaChalkboardTeacher,
  FaBullseye,
  FaEye,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";

import founderImage from "../assets/Ramdas_image.jpeg";
import narendraImage from "../assets/narendra_team.jpeg";
import saurabhImage from "../assets/saurabh_team.jpeg";
import ayushImage from "../assets/ayush_team.jpeg";
import shivdasImage from "../assets/shivdas_team.jpeg";

function About() {
  const navigate = useNavigate();

  return (
    <>
      {/* =====================================================
          SEO
      ====================================================== */}

      <Helmet>
        <title>About Mentorazone | Student Mentorship Platform</title>

        <meta
          name="description"
          content="Learn about Mentorazone, a student mentorship platform connecting learners with experienced mentors for career guidance, project support, interview preparation, and professional growth."
        />

        <meta
          name="keywords"
          content="about Mentorazone, student mentorship platform, mentor platform, career guidance, student mentor, mentorship India"
        />

        <meta
          name="author"
          content="Mentorazone"
        />

        <meta
          name="robots"
          content="index, follow"
        />

        <link
          rel="canonical"
          href="https://mentorazone.com/about"
        />

        <meta
          property="og:title"
          content="About Mentorazone | Student Mentorship Platform"
        />

        <meta
          property="og:description"
          content="Learn how Mentorazone helps students connect with experienced mentors and build successful careers."
        />

        <meta
          property="og:url"
          content="https://mentorazone.com/about"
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

      <div className="bg-slate-50 text-gray-800">

        {/* =====================================================
            HERO SECTION
        ====================================================== */}

        <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 text-white">

          {/* Background Glow */}
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-cyan-300/20 rounded-full blur-3xl" />

          <div className="absolute top-1/2 -right-32 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

          <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-blue-300/20 rounded-full blur-3xl" />

          <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-14 items-center">

            {/* LEFT */}

            <div>

              <span className="inline-flex items-center gap-2 bg-white/15 border border-white/20 backdrop-blur-sm px-5 py-2 rounded-full text-sm font-semibold">
                🚀 India's Smart Mentorship Platform
              </span>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mt-7">
                About
                <span className="block text-cyan-200">
                  Mentorazone
                </span>
              </h1>

              <p className="text-lg md:text-xl text-blue-50 leading-8 mt-7 max-w-xl">
                Mentorazone is an online mentorship platform that connects students
                with experienced mentors to help them build skills, prepare for
                interviews, complete projects, and achieve career success.
              </p>

              <div className="flex flex-wrap gap-4 mt-9">

                <button
                  onClick={() => navigate("/book-mentor")}
                  className="
                    bg-white
                    text-blue-700
                    px-7
                    py-3.5
                    rounded-xl
                    font-bold
                    shadow-xl
                    hover:scale-105
                    transition
                    duration-300
                    flex
                    items-center
                    gap-2
                  "
                >
                  Find Mentor
                  <FaArrowRight />
                </button>

                <button
                  onClick={() =>
                    document
                      .getElementById("our-story")
                      ?.scrollIntoView({
                        behavior: "smooth",
                      })
                  }
                  className="
                    border
                    border-white/70
                    px-7
                    py-3.5
                    rounded-xl
                    font-semibold
                    hover:bg-white
                    hover:text-blue-700
                    transition
                    duration-300
                  "
                >
                  Learn More
                </button>

              </div>

            </div>

            {/* RIGHT */}

            <div className="relative">

              <div className="absolute -inset-4 bg-white/10 rounded-[2rem] blur-xl" />

              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                alt="Students learning together"
                className="
                  relative
                  w-full
                  h-[350px]
                  md:h-[430px]
                  object-cover
                  rounded-[2rem]
                  shadow-2xl
                  border
                  border-white/20
                "
              />

              {/* Floating Card */}

              <div className="
                absolute
                -bottom-6
                -left-5
                md:-left-8
                bg-white
                text-gray-800
                rounded-2xl
                shadow-2xl
                px-5
                py-4
                flex
                items-center
                gap-3
              ">

                <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                  <FaChalkboardTeacher />
                </div>

                <div>
                  <p className="font-bold">
                    Expert Mentors
                  </p>

                  <p className="text-xs text-gray-500">
                    Learn from professionals
                  </p>
                </div>

              </div>

            </div>

          </div>
        </section>


        {/* =====================================================
            OUR STORY
        ====================================================== */}

        <section
          id="our-story"
          className="max-w-7xl mx-auto px-6 py-20 md:py-24"
        >

          <div className="grid md:grid-cols-2 gap-14 lg:gap-20 items-center">

            {/* IMAGE */}

            <div className="relative">

              <div className="
                absolute
                -top-5
                -left-5
                w-32
                h-32
                bg-blue-100
                rounded-3xl
                -z-10
              " />

              <img
                src="https://images.unsplash.com/photo-1529070538774-1843cb3265df"
                alt="Students and mentor"
                className="
                  w-full
                  h-[380px]
                  object-cover
                  rounded-3xl
                  shadow-xl
                "
              />

              <div className="
                absolute
                -bottom-5
                -right-5
                bg-blue-600
                text-white
                rounded-2xl
                px-6
                py-5
                shadow-xl
              ">

                <p className="text-3xl font-extrabold">
                  1:1
                </p>

                <p className="text-sm">
                  Personal Mentorship
                </p>

              </div>

            </div>


            {/* CONTENT */}

            <div>

              <span className="text-blue-600 font-bold uppercase tracking-wider text-sm">
                Our Story
              </span>

              <h2 className="text-4xl md:text-5xl font-extrabold mt-3 mb-7">
                Helping Students
                <span className="text-blue-600">
                  {" "}Build Better Careers
                </span>
              </h2>

              <p className="text-gray-600 leading-8 mb-5">
                Mentorazone was created with one simple mission: every student
                deserves access to the right mentor.
              </p>

              <p className="text-gray-600 leading-8 mb-5">
                Many students struggle to find proper career guidance,
                interview preparation, project support, and real industry
                exposure. Mentorazone bridges this gap by connecting learners
                with verified mentors from different domains.
              </p>

              <p className="text-gray-600 leading-8">
                Whether you're preparing for placements, building projects,
                improving coding skills, or planning your career, Mentorazone
                helps you learn directly from experts.
              </p>

              <div className="grid grid-cols-2 gap-5 mt-8">

                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-blue-600 text-xl" />
                  <span className="font-semibold">
                    Expert Guidance
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-blue-600 text-xl" />
                  <span className="font-semibold">
                    Career Support
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-blue-600 text-xl" />
                  <span className="font-semibold">
                    Project Support
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-blue-600 text-xl" />
                  <span className="font-semibold">
                    Interview Prep
                  </span>
                </div>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            MISSION & VISION
        ====================================================== */}

        <section className="bg-white py-20 md:py-24">

          <div className="max-w-7xl mx-auto px-6">

            <div className="text-center mb-14">

              <span className="text-blue-600 font-bold uppercase tracking-wider text-sm">
                What Drives Us
              </span>

              <h2 className="text-4xl md:text-5xl font-extrabold mt-3">
                Our Mission & Vision
              </h2>

            </div>


            <div className="grid md:grid-cols-2 gap-8">

              {/* MISSION */}

              <div className="
                bg-blue-50
                border
                border-blue-100
                rounded-3xl
                p-8
                md:p-10
                hover:-translate-y-2
                transition
                duration-300
                shadow-sm
              ">

                <div className="
                  w-16
                  h-16
                  bg-blue-600
                  text-white
                  rounded-2xl
                  flex
                  items-center
                  justify-center
                  text-3xl
                  mb-6
                ">
                  <FaBullseye />
                </div>

                <h2 className="text-3xl font-bold mb-4">
                  Our Mission
                </h2>

                <p className="text-gray-600 leading-8">
                  To make quality mentorship affordable and accessible for
                  every student by connecting them with experienced mentors,
                  practical learning, interview preparation, project guidance
                  and career support.
                </p>

              </div>


              {/* VISION */}

              <div className="
                bg-cyan-50
                border
                border-cyan-100
                rounded-3xl
                p-8
                md:p-10
                hover:-translate-y-2
                transition
                duration-300
                shadow-sm
              ">

                <div className="
                  w-16
                  h-16
                  bg-cyan-600
                  text-white
                  rounded-2xl
                  flex
                  items-center
                  justify-center
                  text-3xl
                  mb-6
                ">
                  <FaEye />
                </div>

                <h2 className="text-3xl font-bold mb-4">
                  Our Vision
                </h2>

                <p className="text-gray-600 leading-8">
                  To become India's most trusted mentorship platform where
                  millions of students learn directly from industry experts
                  and build successful careers.
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            WHY CHOOSE MENTORA
        ====================================================== */}

        <section className="bg-slate-100 py-20 md:py-24">

          <div className="max-w-7xl mx-auto px-6">

            <div className="text-center mb-14">

              <span className="text-blue-600 font-bold uppercase tracking-wider text-sm">
                Why Mentorazone
              </span>

              <h2 className="text-4xl md:text-5xl font-extrabold mt-3">
                Why Choose Mentorazone?
              </h2>

              <p className="text-gray-600 mt-4 text-lg">
                Everything you need to learn from industry experts.
              </p>

            </div>


            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

              {[
                {
                  icon: <FaChalkboardTeacher />,
                  title: "Expert Mentors",
                  text: "Learn directly from experienced professionals working in different industries.",
                  color: "text-blue-600",
                  bg: "bg-blue-50",
                },
                {
                  icon: <FaLaptopCode />,
                  title: "Live Project Support",
                  text: "Build real-world projects with practical guidance from experienced mentors.",
                  color: "text-green-600",
                  bg: "bg-green-50",
                },
                {
                  icon: <FaAward />,
                  title: "Career Growth",
                  text: "Prepare for interviews, placements and your next career opportunity.",
                  color: "text-purple-600",
                  bg: "bg-purple-50",
                },
                {
                  icon: <FaHandshake />,
                  title: "Personal Guidance",
                  text: "Get personalized career advice based on your goals and learning journey.",
                  color: "text-orange-500",
                  bg: "bg-orange-50",
                },
                {
                  icon: <FaRocket />,
                  title: "Fast Learning",
                  text: "Focus on practical skills and learn exactly what the industry demands.",
                  color: "text-red-500",
                  bg: "bg-red-50",
                },
                {
                  icon: <FaStar />,
                  title: "Quality Experience",
                  text: "A student-focused platform designed around quality mentorship and support.",
                  color: "text-yellow-500",
                  bg: "bg-yellow-50",
                },
              ].map((item, index) => (

                <div
                  key={index}
                  className="
                    bg-white
                    rounded-2xl
                    shadow-md
                    p-8
                    border
                    border-gray-100
                    hover:-translate-y-2
                    hover:shadow-xl
                    transition
                    duration-300
                  "
                >

                  <div
                    className={`w-14 h-14 ${item.bg} ${item.color} rounded-xl flex items-center justify-center text-2xl mb-6`}
                  >
                    {item.icon}
                  </div>

                  <h3 className="text-xl font-bold mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 leading-7">
                    {item.text}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </section>


        {/* =====================================================
            IMPACT
        ====================================================== */}

        <section className="relative overflow-hidden bg-gradient-to-r from-blue-700 to-cyan-600 text-white py-20">

          <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl" />

          <div className="relative max-w-7xl mx-auto px-6">

            <div className="text-center mb-14">

              <h2 className="text-4xl md:text-5xl font-extrabold">
                Our Impact
              </h2>

              <p className="text-blue-100 mt-4">
                Building a stronger learning community.
              </p>

            </div>


            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

              <div>
                <FaUsers className="text-4xl mx-auto mb-4" />

                <h2 className="text-4xl md:text-5xl font-extrabold">
                  1000+
                </h2>

                <p className="mt-2 text-blue-100">
                  Students
                </p>
              </div>

              <div>
                <FaChalkboardTeacher className="text-4xl mx-auto mb-4" />

                <h2 className="text-4xl md:text-5xl font-extrabold">
                  100+
                </h2>

                <p className="mt-2 text-blue-100">
                  Mentors
                </p>
              </div>

              <div>
                <FaAward className="text-4xl mx-auto mb-4" />

                <h2 className="text-4xl md:text-5xl font-extrabold">
                  5000+
                </h2>

                <p className="mt-2 text-blue-100">
                  Sessions
                </p>
              </div>

              <div>
                <FaStar className="text-4xl mx-auto mb-4 text-yellow-300" />

                <h2 className="text-4xl md:text-5xl font-extrabold">
                  4.9★
                </h2>

                <p className="mt-2 text-blue-100">
                  Average Rating
                </p>
              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            OUR TEAM
        ====================================================== */}

        <section className="py-20 md:py-24 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-14">

      <span className="text-blue-600 font-bold uppercase tracking-wider text-sm">
        The People Behind Mentorazone
      </span>

      <h2 className="text-4xl md:text-5xl font-extrabold mt-3">
        Meet Our Team
      </h2>

      <p className="text-gray-600 mt-4">
        Passionate people building the future of mentorship.
      </p>

    </div>


    {/* TEAM MEMBERS */}

    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">


      {/* =================================================
          RAMDAS PATEL
      ================================================== */}

      <div
        className="
          bg-white
          rounded-3xl
          shadow-lg
          p-8
          text-center
          border
          border-gray-100
          hover:-translate-y-2
          hover:shadow-xl
          transition
          duration-300
        "
      >

        <img
          src={founderImage}
          className="
            w-36
            h-36
            rounded-full
            mx-auto
            mb-6
            object-cover
            object-top
            border-4
            border-blue-100
            shadow-lg
          "
          alt="Ramdas Patel - Founder of Mentorazone"
        />

        <h3 className="text-2xl font-bold">
          Ramdas Patel
        </h3>

        <p className="text-blue-600 font-semibold mt-2">
          Founder & Full Stack Developer
        </p>

        <p className="text-gray-500 text-sm mt-4 leading-6">
          Building Mentorazone to help students access practical
          mentorship and career guidance.
        </p>

      </div>
      <div
        className="
          bg-white
          rounded-3xl
          shadow-lg
          p-8
          text-center
          border
          border-gray-100
          hover:-translate-y-2
          hover:shadow-xl
          transition
          duration-300
        "
      >

        <img
          src={narendraImage}
          className="
            w-36
            h-36
            rounded-full
            mx-auto
            mb-6
            object-cover
            object-top
            border-4
            border-blue-100
            shadow-lg
          "
          alt="Narendra - Environment, Forest & Climate Change Department"
        />

        <h3 className="text-2xl font-bold">
          SI Narendra Patel
        </h3>

        <p className="text-blue-600 font-semibold mt-2">
                  Environment, Forest & Climate Change Department
        </p>

        <p className="text-gray-500 text-sm mt-4 leading-6">
         Dedicated law enforcement Sub-Inspector mentoring aspirants in competitive exam preparation, physical training, and disciplined career building.
        </p>

      </div>  
      {/* =================================================
          SAURABH SHARMA
      ================================================== */}

      <div
        className="
          bg-white
          rounded-3xl
          shadow-lg
          p-8
          text-center
          border
          border-gray-100
          hover:-translate-y-2
          hover:shadow-xl
          transition
          duration-300
        "
      >

        <img
          src={saurabhImage}
          className="
            w-36
            h-36
            rounded-full
            mx-auto
            mb-6
            object-cover
            object-top
            border-4
            border-blue-100
            shadow-lg
          "
          alt="Saurabh Sharma - Web Developer"
        />

        <h3 className="text-2xl font-bold">
          Saurabh Sharma
        </h3>

        <p className="text-blue-600 font-semibold mt-2">
          Web Developer
        </p>

        <p className="text-gray-500 text-sm mt-4 leading-6">
          Contributing to the development of Mentorazone and
          creating a better digital experience for students.
        </p>

      </div>


      {/* =================================================
          AYUSH
      ================================================== */}

      <div
        className="
          bg-white
          rounded-3xl
          shadow-lg
          p-8
          text-center
          border
          border-gray-100
          hover:-translate-y-2
          hover:shadow-xl
          transition
          duration-300
        "
      >

        <img
          src={ayushImage}
          className="
            w-36
            h-36
            rounded-full
            mx-auto
            mb-6
            object-cover
            border-4
            border-cyan-100
            shadow-lg
          "
          alt="Ayush - Full Stack Developer"
        />

        <h3 className="text-2xl font-bold">
          Ayush Saini
        </h3>

        <p className="text-blue-600 font-semibold mt-2">
          Full Stack Developer
        </p>

        <p className="text-gray-500 text-sm mt-4 leading-6">
          Working on full stack development and helping build
          scalable and user-friendly solutions for Mentorazone.
        </p>

      </div>


      {/* =================================================
          SHIVDAS
      ================================================== */}

      <div
        className="
          bg-white
          rounded-3xl
          shadow-lg
          p-8
          text-center
          border
          border-gray-100
          hover:-translate-y-2
          hover:shadow-xl
          transition
          duration-300
        "
      >

        <img
          src={shivdasImage}
          className="
            w-36
            h-36
            rounded-full
            mx-auto
            mb-6
            object-cover
            object-top
            border-4
            border-green-100
            shadow-lg
          "
          alt="Shivdas - Athletics"
        />

        <h3 className="text-2xl font-bold">
          Shivdas Patel
        </h3>

        <p className="text-blue-600 font-semibold mt-2">
          Sports & Athletics
        </p>

        <p className="text-gray-500 text-sm mt-4 leading-6">
          Dedicated sports mentor guiding athletes in physical training, mental toughness, discipline, and competitive athletic success.
        </p>
      </div>
    </div>
  </div>
</section>

        {/* =====================================================
            CORE VALUES
        ====================================================== */}

        <section className="bg-slate-100 py-20 md:py-24">

          <div className="max-w-7xl mx-auto px-6">

            <div className="text-center mb-14">

              <span className="text-blue-600 font-bold uppercase tracking-wider text-sm">
                What We Believe
              </span>

              <h2 className="text-4xl md:text-5xl font-extrabold mt-3">
                Our Core Values
              </h2>

              <p className="text-gray-600 mt-4">
                Principles that guide everything we do.
              </p>

            </div>


            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">

              {[
                {
                  emoji: "🎓",
                  title: "Student First",
                  text: "Every decision is made keeping students' growth in mind.",
                },
                {
                  emoji: "🤝",
                  title: "Trust",
                  text: "We believe in transparent and reliable mentorship.",
                },
                {
                  emoji: "💡",
                  title: "Innovation",
                  text: "We continuously improve the learning experience.",
                },
                {
                  emoji: "🚀",
                  title: "Excellence",
                  text: "We focus on delivering high-quality mentorship and outcomes.",
                },
              ].map((item, index) => (

                <div
                  key={index}
                  className="
                    bg-white
                    rounded-2xl
                    shadow-md
                    p-8
                    text-center
                    hover:-translate-y-2
                    hover:shadow-xl
                    transition
                    duration-300
                  "
                >

                  <div className="text-5xl mb-5">
                    {item.emoji}
                  </div>

                  <h3 className="text-xl font-bold mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 leading-7">
                    {item.text}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </section>


        {/* =====================================================
            FAQ
        ====================================================== */}

        <section className="py-20 md:py-24">

          <div className="max-w-5xl mx-auto px-6">

            <div className="text-center mb-14">

              <span className="text-blue-600 font-bold uppercase tracking-wider text-sm">
                Need Help?
              </span>

              <h2 className="text-4xl md:text-5xl font-extrabold mt-3">
                Frequently Asked Questions
              </h2>

            </div>


            <div className="space-y-5">

              <div className="bg-white border border-gray-100 shadow-md rounded-2xl p-6 hover:shadow-lg transition">

                <h3 className="font-bold text-xl mb-2">
                  How do I book a mentor?
                </h3>

                <p className="text-gray-600 leading-7">
                  Simply browse mentors, choose one based on your interests,
                  select a service, complete the payment, and schedule your
                  session.
                </p>

              </div>


              <div className="bg-white border border-gray-100 shadow-md rounded-2xl p-6 hover:shadow-lg transition">

                <h3 className="font-bold text-xl mb-2">
                  Is payment secure?
                </h3>

                <p className="text-gray-600 leading-7">
                  Yes. Mentorazone uses Razorpay for secure online payments.
                </p>

              </div>


              <div className="bg-white border border-gray-100 shadow-md rounded-2xl p-6 hover:shadow-lg transition">

                <h3 className="font-bold text-xl mb-2">
                  Can I contact my mentor directly?
                </h3>

                <p className="text-gray-600 leading-7">
                  Yes. Once your booking is confirmed, you can connect with
                  your mentor through the available communication options.
                </p>

              </div>


              <div className="bg-white border border-gray-100 shadow-md rounded-2xl p-6 hover:shadow-lg transition">

                <h3 className="font-bold text-xl mb-2">
                  Can I become a mentor?
                </h3>

                <p className="text-gray-600 leading-7">
                  Yes. Professionals can register as mentors and share
                  their expertise with students through Mentorazone.
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            FINAL CTA
        ====================================================== */}

        <section className="
          relative
          overflow-hidden
          bg-gradient-to-r
          from-blue-700
          via-blue-600
          to-cyan-500
          py-20
          md:py-24
          text-white
        ">

          <div className="absolute -top-32 -left-32 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

          <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl" />


          <div className="relative max-w-5xl mx-auto text-center px-6">

            <h2 className="text-4xl md:text-6xl font-extrabold">
              Ready To Start Learning?
            </h2>

            <p className="text-lg md:text-xl text-blue-50 mt-6 max-w-2xl mx-auto leading-8">
              Connect with experienced mentors and take your skills,
              projects and career to the next level.
            </p>

            <div className="flex justify-center gap-4 mt-9 flex-wrap">

              <button
                onClick={() => navigate("/book-mentor")}
                className="
                  bg-white
                  text-blue-700
                  px-8
                  py-4
                  rounded-xl
                  font-bold
                  shadow-xl
                  hover:scale-105
                  transition
                  duration-300
                  flex
                  items-center
                  gap-2
                "
              >
                Find Mentor
                <FaArrowRight />
              </button>


              <button
                onClick={() => navigate("/register")}
                className="
                  border
                  border-white
                  px-8
                  py-4
                  rounded-xl
                  font-semibold
                  hover:bg-white
                  hover:text-blue-700
                  transition
                  duration-300
                "
              >
                Become Mentor
              </button>

            </div>

          </div>

        </section>

      </div>
    </>
  );
}

export default About;