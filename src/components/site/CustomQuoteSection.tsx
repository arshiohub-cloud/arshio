import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageSquare, Sparkles } from "lucide-react";
import { useFadeIn } from "@/hooks/use-fade-in";

export function CustomQuoteSection({ secondaryTo }: { secondaryTo?: "/contact" }) {
  const ref = useFadeIn<HTMLDivElement>();

  return (
    <section
      id="custom-quote"
      className="py-20 sm:py-28 bg-transparent border-b border-white/5 relative overflow-hidden"
    >
      {/* Subtle Brand Ambient Glow */}
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[420px] bg-[#27e2c4]/8 blur-[150px] rounded-full pointer-events-none"
      />

      <div ref={ref} className="fade-up max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="relative rounded-3xl bg-[#0b132b]/90 border border-slate-800/90 p-8 sm:p-14 text-center backdrop-blur-xl shadow-[0_25px_80px_-20px_rgba(0,0,0,0.8),0_0_40px_rgba(39,226,196,0.08)] overflow-hidden">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#27e2c4]/30 bg-[#27e2c4]/10 text-[#27e2c4] text-xs font-semibold uppercase tracking-wider mb-5 font-mono">
            <Sparkles className="w-3.5 h-3.5" /> Tailored Solutions &amp; Proposals
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-3xl mx-auto">
            Every Business Is Different.{" "}
            <span className="bg-gradient-to-r from-[#27e2c4] via-[#5eead4] to-[#38bdf8] bg-clip-text text-transparent">
              Let&apos;s Find the Right Solution.
            </span>
          </h2>

          <p className="mt-5 text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Tell us about your business goals and requirements. We&apos;ll recommend the right solution and prepare a tailored proposal.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link
              to="/contact"
              className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2.5 text-sm sm:text-base font-bold text-slate-950 bg-[#27e2c4] hover:bg-[#20dcb8] px-8 py-4 rounded-full shadow-[0_0_30px_rgba(39,226,196,0.3)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              <span>Request a Custom Quote</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            {secondaryTo ? (
              <Link
                to={secondaryTo}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm sm:text-base font-semibold text-white/90 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#27e2c4]/40 backdrop-blur-xl px-7 py-4 rounded-full transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageSquare className="w-4 h-4 text-[#27e2c4]" />
                <span>Contact Arshio</span>
              </Link>
            ) : (
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm sm:text-base font-semibold text-white/90 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#27e2c4]/40 backdrop-blur-xl px-7 py-4 rounded-full transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageSquare className="w-4 h-4 text-[#27e2c4]" />
                <span>Contact Arshio</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
