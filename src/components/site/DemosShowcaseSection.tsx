import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bot,
  CalendarCheck,
  ExternalLink,
  Layers,
  MessageSquare,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { usePublishedProducts } from "@/lib/products-cms";
import { useFadeIn } from "@/hooks/use-fade-in";

const AI_DEMOS = [
  {
    id: "whatsapp",
    label: "WhatsApp & Messenger AI",
    icon: MessageSquare,
    channel: "WhatsApp / Messenger Flow",
    messages: [
      {
        sender: "Customer",
        text: "Hi, do you have the Salon Management software, and can we see a demo?",
      },
      {
        sender: "Arshio AI",
        text: "Yes! Our Parlour / Salon Management system handles appointment booking, staff scheduling, and billing. Would you like to request a guided walkthrough for your branch?",
      },
      {
        sender: "Customer",
        text: "Yes, we have 2 branches in Dhaka. Can someone contact us tomorrow?",
      },
      {
        sender: "Arshio AI",
        text: "Got it — I've noted 2 branches and your Dhaka location and flagged this for our product specialist with a human handoff.",
      },
    ],
    extracted: [
      "Intent: Product Demo Request",
      "Product: Parlour Management",
      "Scale: 2 Branches • Handoff: Sales Team",
    ],
  },
  {
    id: "lead",
    label: "AI Lead & Booking Flow",
    icon: CalendarCheck,
    channel: "Inquiry Qualification Flow",
    messages: [
      {
        sender: "Visitor",
        text: "We want to automate incoming Facebook leads and appointment requests.",
      },
      {
        sender: "Arshio AI",
        text: "We can configure an AI Lead & Appointment Assistant tailored to your services. Roughly how many inquiries does your team handle weekly?",
      },
      {
        sender: "Visitor",
        text: "Around 150–200 inquiries a week across Messenger and our website.",
      },
      {
        sender: "Arshio AI",
        text: "Thanks! I've structured your inquiry summary and queued a consultation slot request for our automation team.",
      },
    ],
    extracted: [
      "Intent: AI Lead Automation",
      "Volume: 150–200 / week",
      "Channels: Messenger + Web • Status: Qualified",
    ],
  },
];

export function DemosShowcaseSection() {
  const [activeAiIdx, setActiveAiIdx] = useState(0);
  const { products, loading, error } = usePublishedProducts();
  const ref = useFadeIn<HTMLDivElement>();
  const activeDemo = AI_DEMOS[activeAiIdx];

  return (
    <section
      id="demos"
      className="relative py-20 sm:py-28 bg-transparent border-b border-white/5 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#27e2c4]/5 blur-[160px] rounded-full pointer-events-none"
      />

      <div ref={ref} className="fade-up relative max-w-7xl mx-auto px-4 sm:px-6">
        <header className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#27e2c4]/30 bg-[#27e2c4]/10 text-[#27e2c4] text-xs font-semibold uppercase tracking-wider mb-4 font-mono">
            <Sparkles className="w-3.5 h-3.5" /> PRODUCT DEMOS &amp; PREVIEWS
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            See How the Systems{" "}
            <span className="bg-gradient-to-r from-[#27e2c4] via-[#5eead4] to-[#38bdf8] bg-clip-text text-transparent">
              Work in Practice.
            </span>
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Explore an illustrative AI assistant conversation alongside live demo access or guided walkthroughs for our four independent software products.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Illustrative AI Conversation Preview */}
          <div className="lg:col-span-6 rounded-3xl bg-[#0b132b]/90 border border-slate-800/80 p-4 sm:p-7 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between gap-3 flex-wrap mb-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300 bg-amber-400/10 border border-amber-400/25 px-2.5 py-1 rounded-md">
                  <Bot className="w-3.5 h-3.5" /> Illustrative Demonstration
                </div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {AI_DEMOS.map((demo, idx) => (
                    <button
                      key={demo.id}
                      type="button"
                      onClick={() => setActiveAiIdx(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        activeAiIdx === idx
                          ? "bg-[#27e2c4] text-slate-950 font-bold"
                          : "bg-white/5 text-slate-300 hover:text-white"
                      }`}
                    >
                      {demo.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-xs font-mono text-slate-400 mb-3">{activeDemo.channel}</div>

              <div className="space-y-3 bg-[#070d1e] border border-slate-800/90 rounded-2xl p-3.5 sm:p-5">
                {activeDemo.messages.map((m, i) => {
                  const isAi = m.sender === "Arshio AI";
                  return (
                    <div
                      key={i}
                      className={`flex flex-col ${isAi ? "items-start" : "items-end"}`}
                    >
                      <span className="text-[10px] font-mono text-slate-400 mb-1">
                        {m.sender}
                      </span>
                      <div
                        className={`max-w-[92%] sm:max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                          isAi
                            ? "bg-[#131f37] border border-[#27e2c4]/25 text-slate-100"
                            : "bg-[#27e2c4]/15 border border-[#27e2c4]/30 text-white"
                        }`}
                      >
                        {m.text}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/10 space-y-3">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#27e2c4] mb-2">
                  <UserCheck className="w-3.5 h-3.5" /> Structured Lead Output (Example)
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeDemo.extracted.map((chip) => (
                    <span
                      key={chip}
                      className="text-xs text-slate-200 bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Illustrative conversation only. Live WhatsApp or Messenger connections depend on supported APIs and client-specific configuration.
              </p>
            </div>
          </div>

          {/* Right: Software Product Demo Access (CMS-driven) */}
          <div className="lg:col-span-6 rounded-3xl bg-[#0b132b]/90 border border-slate-800/80 p-6 sm:p-7 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between gap-2 flex-wrap mb-5">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#27e2c4] bg-[#27e2c4]/10 border border-[#27e2c4]/25 px-2.5 py-1 rounded-md">
                  <Layers className="w-3.5 h-3.5" /> Software Demos &amp; Walkthroughs
                </div>
                <Link
                  to="/portfolio"
                  className="text-xs font-semibold text-slate-300 hover:text-[#27e2c4] transition-colors whitespace-nowrap"
                >
                  Sample Builds →
                </Link>
              </div>

              {loading ? (
                <div className="space-y-3">
                  {[1, 2, 3, 4].map((n) => (
                    <div
                      key={n}
                      className="h-20 rounded-2xl bg-[#070d1e]/80 border border-slate-800 animate-pulse"
                    />
                  ))}
                </div>
              ) : error ? (
                <div className="rounded-2xl bg-[#070d1e] border border-slate-800 p-6 text-center space-y-3">
                  <p className="text-sm text-slate-300">
                    Product demo links are temporarily unavailable ({error}).
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-xs font-bold text-slate-950 bg-[#27e2c4] px-4 py-2 rounded-lg"
                  >
                    Request Guided Demo <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {products.map((p) => {
                    const demoHref = p.demo_url?.trim();
                    const hasValidDemo = Boolean(demoHref && /^https?:\/\//i.test(demoHref));
                    return (
                      <div
                        key={p.slug}
                        className="rounded-2xl bg-[#070d1e] border border-slate-800/90 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-[#27e2c4]/30 transition-colors"
                      >
                        <div>
                          <div className="text-sm sm:text-base font-bold text-white">{p.name}</div>
                          <div className="text-xs text-slate-400 mt-0.5">{p.tagline}</div>
                        </div>

                        <div className="flex items-center gap-2 flex-wrap shrink-0">
                          {hasValidDemo ? (
                            <a
                              href={demoHref!}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-950 bg-[#27e2c4] hover:bg-[#1fd6b9] px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap"
                            >
                              <span>Live Demo</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          ) : (
                            <Link
                              to="/contact"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap"
                            >
                              <span>Request Demo</span>
                            </Link>
                          )}
                          <Link
                            to="/products/$slug"
                            params={{ slug: p.slug }}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#27e2c4] hover:text-[#5eead4] px-2.5 py-2 whitespace-nowrap"
                          >
                            <span>Overview</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <p className="mt-5 pt-4 border-t border-white/10 text-xs text-slate-400 leading-relaxed">
              Where a public demo URL is not yet linked, our team provides a live guided walkthrough tailored to your business workflow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
