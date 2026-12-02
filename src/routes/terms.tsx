import { createFileRoute, Link } from "@tanstack/react-router";
import { TopBar } from "@/components/site/TopBar";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { AmbientBackground } from "@/components/site/AmbientBackground";
import { usePageMeta } from "@/lib/use-page-meta";
import { ArrowLeft, FileText } from "lucide-react";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
});

function TermsPage() {
  usePageMeta({
    title: "Terms of Service | Arshio",
    description:
      "General terms governing website use, project proposals, and independent software engagements with Arshio.",
    canonicalUrl: "https://arshio.com/terms",
  });

  return (
    <div className="relative min-h-screen bg-[#070d1e] text-white overflow-hidden">
      <AmbientBackground />
      <div className="relative z-10">
        <TopBar />
        <Navbar />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-[#27e2c4] transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Home
            </Link>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#27e2c4]/30 bg-[#27e2c4]/10 text-[#27e2c4] text-xs font-mono font-semibold uppercase tracking-wider mb-5">
            <FileText className="w-3.5 h-3.5" /> Terms of Service
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
            Terms of Service
          </h1>

          <div className="space-y-6 text-sm sm:text-base text-slate-300 leading-relaxed bg-[#0b132b]/90 border border-slate-800/80 rounded-3xl p-6 sm:p-10">
            <section>
              <h2 className="text-lg font-bold text-white mb-2">1. Website &amp; Demonstrations</h2>
              <p>
                Information, illustrative AI conversation previews, and sample architectures presented on this website are provided for informational purposes. Live third-party integrations depend on supported APIs and client-specific configuration.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white mb-2">2. Quote-First Engagements</h2>
              <p>
                All AI automation implementations, custom engineering, and business software deployments are governed by a written project proposal and agreement defining exact scope, milestones, support terms, and intellectual property rights.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white mb-2">3. Contact</h2>
              <p>
                For questions regarding these terms or an active proposal, please reach out via our{" "}
                <Link to="/contact" className="text-[#27e2c4] hover:underline font-semibold">
                  Contact page
                </Link>
                .
              </p>
            </section>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
