import Navbar from "@/components/Navbar";
import UnifiedScrollExperience from "@/components/UnifiedScrollExperience";
import BrandIntro from "@/components/BrandIntro";
import SelectedWork from "@/components/SelectedWork";
import ServicePackages from "@/components/ServicePackages";
import ZywoApproach from "@/components/ZywoApproach";
import AboutSection from "@/components/AboutSection";
import TeamSection from "@/components/TeamSection";
import ClientMarquee from "@/components/ClientMarquee";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-zywo-white text-zywo-navy">
      <Navbar />

      <UnifiedScrollExperience />

      <BrandIntro />

      <SelectedWork />

      <div className="bg-zywo-mist py-14 md:py-20">
        <div className="page-shell">
          <ServicePackages overview />
        </div>
      </div>

      <ZywoApproach />

      <AboutSection />

      <TeamSection />

      <ClientMarquee />

      <TestimonialsSection />

      <ContactSection />

      <Footer />
    </main>
  );
}
