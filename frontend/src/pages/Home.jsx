import { Helmet } from "react-helmet-async";

import Hero from "../components/Hero";
import Stats from "../components/Stats";
import AboutSection from "../components/AboutSection";
import Features from "../components/Features";
import HowItWorks from "../components/HowItworks";
import WhyChoose from "../components/WhyChoose";
import MentorsSection from "../components/MentorsSection";
import Testimonials from "../components/Testimonials";
import Pricing from "../components/Pricing";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";

function Home() {
  return (
    <>
      <Helmet>
        <title>Mentorazone | Student Mentorship & Mentor Booking Platform</title>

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
          content="Mentora"
        />
      </Helmet>

      <Hero />
      <Stats />
      <AboutSection />
      <Features />
      <HowItWorks />
      <WhyChoose />
      <MentorsSection />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
    </>
  );
}

export default Home;