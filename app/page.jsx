import CarListingSection from "@/components/Carlistingsection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import HowItWorksSection from "@/components/Howitworkssection";
import Navbar from "@/components/Navbar";
import TestimonialSection from "@/components/Testimonialsection";
import WhyRent from "@/components/WhyRent";
import CtaSection from "@/components/CtaSection";

export default function Home() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <WhyRent />
      <HowItWorksSection />
      <CarListingSection />
      <TestimonialSection />
      <CtaSection />
      <Footer />
    </div>
  );
}
