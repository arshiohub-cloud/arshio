import { createFileRoute, Link } from "@tanstack/react-router";
import { TopBar } from "@/components/site/TopBar";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { AmbientBackground } from "@/components/site/AmbientBackground";
import { usePageMeta } from "@/lib/use-page-meta";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
});

function PrivacyPage() {
  usePageMeta({
    title: "Privacy Policy | Arshio",
    description:
      "How Arshio collects, uses, and protects inquiry and client communication data.",
    canonicalUrl: "https://arshio.com/privacy",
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
            <ShieldCheck className="w-3.5 h-3.5" /> Privacy Policy
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
            Privacy Policy
          </h1>

          <div className="space-y-6 text-sm sm:text-base text-slate-300 leading-relaxed bg-[#0b132b]/90 border border-slate-800/80 rounded-3xl p-6 sm:p-10">
            <section>
              <h2 className="text-lg font-bold text-white mb-2">1. Information You Share</h2>
              <p>
                When you submit an inquiry or request a product demo on Arshio, we collect the contact details you provide—such as your name, email address, optional phone number, subject, and project message—solely to review your request and respond.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white mb-2">2. How We Use Inquiry Data</h2>
              <p>
                Inquiry data is used exclusively for consultation follow-ups, preparing tailored project proposals, and communicating with you regarding Arshio&apos;s AI automation services and business software products. We do not sell your contact details to third parties.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-white mb-2">3. Access &amp; Updates</h2>
              <p>
                If you would like your inquiry record updated or removed, please contact us through the{" "}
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
