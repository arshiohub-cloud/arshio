import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/site/TopBar";
import { Navbar } from "@/components/site/Navbar";
import { EstimatorSection } from "@/components/site/EstimatorSection";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/estimator")({
  head: () => ({
    meta: [
      { title: "Scope & Investment Guide — Arshio Digital Agency" },
      { name: "description", content: "Explore transparent project scope, timelines, and starting investments for Custom ERP Software, Web Development, Mobile Apps, and UI/UX." },
    ],
  }),
  component: EstimatorPage,
});

function EstimatorPage() {
  return (
    <div className="relative min-h-screen bg-[#070d1e] overflow-x-hidden">
      <TopBar />
      <Navbar />
      <main>
        <EstimatorSection />
      </main>
      <Footer />
    </div>
  );
}
