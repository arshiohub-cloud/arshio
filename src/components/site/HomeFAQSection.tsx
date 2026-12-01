import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { useFadeIn } from "@/hooks/use-fade-in";

const HOME_FAQS = [
  {
    q: "How does Arshio price AI automation and business software projects?",
    a: "We follow a quote-first model rather than rigid public packages. After reviewing your workflow, channels, and feature scope, we provide a tailored proposal with clear deliverables and milestones.",
  },
  {
    q: "Are the four business software products connected to each other?",
    a: "No. E-commerce + POS, Parlour / Salon Management, Real Estate ERP, and Manufacturing ERP are four independent software platforms. Each is deployed for its own business use case with no shared database or forced bundle.",
  },
  {
    q: "Can we test a product demo before committing?",
    a: "Yes. When a public demo URL is published for a product, you can launch it directly from the product card or product page. Otherwise, you can request a guided walkthrough tailored to your workflow.",
  },
  {
    q: "How do WhatsApp and Messenger AI integrations work?",
    a: "We configure the assistant around your product catalog, FAQs, lead qualification questions, and human handoff rules. Live messaging channel connections depend on supported APIs and client-specific account setup.",
  },
  {
    q: "How are IP ownership and confidentiality handled?",
    a: "All intellectual property rights, custom deliverables, and confidentiality terms are clearly defined in your project agreement before development begins.",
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
