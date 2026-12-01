import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { useFadeIn } from "@/hooks/use-fade-in";

const HOME_FAQS = [
  {
    q: "How does Arshio scope and price a project?",
    a: "We use a quote-first model rather than fixed public packages. After reviewing your workflow, channels, and feature requirements, we prepare a tailored proposal with clear scope and milestones.",
  },
  {
    q: "How are AI assistants tailored to our business?",
    a: "Each assistant is configured around your approved product details, FAQs, lead qualification questions, and human handoff rules—with live channel integrations planned around supported APIs.",
  },
  {
    q: "Can you work alongside our existing tools or spreadsheets?",
    a: "Yes. During discovery, we review how your team currently tracks inquiries or operations and plan practical workflow handoffs or integrations where supported.",
  },
  {
    q: "How are delivery expectations, support, and IP ownership handled?",
    a: "Timelines, support scope, confidentiality, and IP ownership terms are defined clearly in your written project agreement before implementation starts.",
  },
];

export function HomeFAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const ref = useFadeIn<HTMLDivElement>();

  return (
    <section
      id="faq"
      className="relative py-20 sm:py-24 bg-transparent border-b border-white/5 overflow-hidden"
    >
      <div ref={ref} className="fade-up relative max-w-4xl mx-auto px-4 sm:px-6">
        <header className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#27e2c4]/30 bg-[#27e2c4]/10 text-[#27e2c4] text-xs font-semibold uppercase tracking-wider mb-4 font-mono">
            <HelpCircle className="w-3.5 h-3.5" /> FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Clear Answers{" "}
            <span className="bg-gradient-to-r from-[#27e2c4] via-[#5eead4] to-[#38bdf8] bg-clip-text text-transparent">
              Before You Start.
            </span>
          </h2>
        </header>

        <div className="space-y-3">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl bg-[#0b132b]/90 border border-slate-800/80 overflow-hidden transition-colors hover:border-[#27e2c4]/30"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-white">{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#27e2c4] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-4">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
