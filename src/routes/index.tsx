import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/site/TopBar";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { AIAutomationSection } from "@/components/site/AIAutomationSection";
import { BusinessSoftwareSection } from "@/components/site/BusinessSoftwareSection";
import { WhoWeHelpSection } from "@/components/site/WhoWeHelpSection";
import { DemosShowcaseSection } from "@/components/site/DemosShowcaseSection";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { Process } from "@/components/site/Process";
import { HomeFAQSection } from "@/components/site/HomeFAQSection";
import { ContactForm } from "@/components/site/ContactForm";
import { Footer } from "@/components/site/Footer";
import { AmbientBackground } from "@/components/site/AmbientBackground";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arshio | AI Automation & Business Software" },
      { name: "description", content: "Arshio helps growing businesses automate customer communication, capture leads, and streamline operations with practical AI automation and business software." },
      { property: "og:title", content: "Arshio | AI Automation & Business Software" },
      { property: "og:description", content: "Arshio helps growing businesses automate customer communication, capture leads, and streamline operations with practical AI automation and business software." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen bg-[#070d1e] text-white overflow-hidden">
      {/* Universal Floating Ambient Mesh Gradient Aurora */}
      <AmbientBackground />

      {/* Main Content Wrapper */}
      <div className="relative z-10">
        <TopBar />
        <Navbar />
        <main>
          <Hero />
          <AIAutomationSection />
          <BusinessSoftwareSection />
          <WhoWeHelpSection />
          <DemosShowcaseSection />
          <WhyChooseUs />
          <Process />
          <HomeFAQSection />
          <ContactForm />
        </main>
        <Footer />
      </div>
    </div>
  );
}
