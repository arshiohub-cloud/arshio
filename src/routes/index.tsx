import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/site/TopBar";
import { Navbar } from "@/components/site/Navbar";
import { AmbientBackground } from "@/components/site/AmbientBackground";
import { Hero } from "@/components/site/Hero";
import { AIAutomationSection } from "@/components/site/AIAutomationSection";
import { BusinessSoftwareSection } from "@/components/site/BusinessSoftwareSection";
import { DigitalGrowthSection } from "@/components/site/DigitalGrowthSection";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { EstimatorSection } from "@/components/site/EstimatorSection";
import { Process } from "@/components/site/Process";
import { ContactForm } from "@/components/site/ContactForm";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arshio — AI Automation & Business Software Studio" },
      { name: "description", content: "Automate customer conversations, capture more leads, and run your business smarter with practical AI solutions and industry-focused software." },
      { property: "og:title", content: "Arshio — AI Automation & Business Software Studio" },
      { property: "og:description", content: "Practical AI automation, industry-focused business software, and digital growth systems built for measurable business outcomes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen bg-[#070d1e] text-[#F8FAFC] overflow-x-hidden">
      <AmbientBackground />
      <TopBar />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <AIAutomationSection />
        <BusinessSoftwareSection />
        <DigitalGrowthSection />
        <WhyChooseUs />
        <EstimatorSection />
        <Process />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
