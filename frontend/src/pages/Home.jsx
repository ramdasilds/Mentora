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