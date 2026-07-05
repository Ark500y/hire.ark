import { Hero } from "@/components/hero";
import { AboutSection, ServicesSection, PortfolioSection, ContactSection } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <ContactSection />
    </>
  );
}
