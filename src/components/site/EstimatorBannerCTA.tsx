import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";

export function EstimatorBannerCTA() {
  return (
    <section className="section-dark py-16 border-b border-[#1E293B] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="bg-[#111C38] rounded-2xl border border-[#1E293B] p-8 sm:p-12 shadow-lg flex flex-col md:flex-row items-center justify-between gap-8 hover:border-[#2DD4BF]/40 transition-colors">
          <div className="space-y-3 text-center md:text-left max-w-2xl">
            <div className="arshio-badge inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Zero-Obligation Strategy Session
            </div>
            <h3 className="text-2xl sm:text-4xl font-bold text-[#F8FAFC] leading-snug">
              Have a Project in Mind? <br />
              <span className="text-[#2DD4BF]">Get a Clear Scope & Proposal.</span>
            </h3>
            <p className="text-[#CBD5E1] text-sm sm:text-base leading-relaxed">
              Tell us about your requirements. Receive a transparent technical roadmap, milestone timeline, and fixed-fee proposal within 24 hours.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <Link
              to="/contact"
              className="arshio-btn-primary px-6 py-3.5 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
            >
              Get Free Proposal <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/pricing"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-[#F8FAFC] bg-[#091124] hover:bg-[#091124]/80 border border-[#1E293B] hover:border-[#2DD4BF]/40 transition-colors"
            >
              View Pricing Tiers
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
