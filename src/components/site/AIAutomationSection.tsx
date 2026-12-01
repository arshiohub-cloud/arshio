import { Link } from "@tanstack/react-router";
import { ArrowRight, Bot, CalendarCheck, Check, Sparkles, Workflow } from "lucide-react";
import { useFadeIn } from "@/hooks/use-fade-in";

const AI_SERVICES = [
  {
    icon: Bot,
    num: "01 / 03",
    badge: "Flagship",
    title: "WhatsApp & Messenger AI Assistant",
    desc: "Always-on messaging assistant trained on your catalog, FAQs, and business policies to answer inquiries instantly.",
    bullets: [
      "Instant replies to product & service FAQs",
      "Structured pricing & availability sharing",
      "Context-aware conversation memory",
      "Smooth human handoff when escalation is needed",
    ],
    ctaLabel: "Explore AI Assistant",
    to: "/ai-whatsapp-assistant" as const,
  },
  {
    icon: CalendarCheck,
    num: "02 / 03",
    badge: null,
    title: "AI Lead & Appointment Assistant",
    desc: "Capture prospect details, qualify intent automatically, and guide visitors toward confirmed consultation or booking requests.",
    bullets: [
      "Guided lead qualification questions",
      "Intent tagging & contact data capture",
      "Appointment slot request handling",
      "Clean lead summaries for your sales team",
    ],
    ctaLabel: "Explore Lead Automation",
    to: "/ai-lead-automation" as const,
  },
  {
    icon: Workflow,
    num: "03 / 03",
    badge: null,
    title: "Workflow Automation",
    desc: "Eliminate manual copy-paste work by connecting your inquiry channels, notifications, and internal task handoffs.",
    bullets: [
      "Automated inquiry routing & team alerts",
      "Follow-up reminders & status updates",
      "Form-to-spreadsheet or CRM sync",
      "Custom rules tailored to your operations",
    ],
    ctaLabel: "Explore Workflow Automation",
    to: "/workflow-automation" as const,
  },
];

export function AIAutomationSection() {
  const ref = useFadeIn<HTMLDivElement>();

  return (
    <section
      id="ai-automation"
      className="relative py-20 sm:py-28 bg-transparent border-b border-white/5 overflow-hidden"
    >
      {/* Brand Ambient Glow */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          background:
            "radial-gradient(1000px 450px at 20% 0%, rgba(39,226,196,0.12), transparent 60%), radial-gradient(800px 400px at 90% 80%, rgba(56,189,248,0.08), transparent 60%)",
        }}
      />

      <div ref={ref} className="fade-up relative max-w-7xl mx-auto px-4 sm:px-6">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#27e2c4]/30 bg-[#27e2c4]/10 text-[#27e2c4] text-xs font-semibold uppercase tracking-wider mb-4 font-mono">
              <Sparkles className="w-3.5 h-3.5" /> INTELLIGENT BUSINESS AUTOMATION
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Let AI Handle the Repetitive Work.{" "}
              <span className="bg-gradient-to-r from-[#27e2c4] via-[#5eead4] to-[#38bdf8] bg-clip-text text-transparent">
                Focus on Growing Your Business.
              </span>
            </h2>
            <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              From customer conversations to lead qualification and appointment handling, Arshio helps businesses automate important workflows with practical AI assistants.
            </p>
          </div>

          <Link
            to="/ai-automation"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#27e2c4] hover:text-[#5eead4] shrink-0 transition-colors"
          >
            <span>Explore AI Automation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {AI_SERVICES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-3xl bg-[#0b132b] border border-slate-800/80 transition-all duration-300 hover:border-[#27e2c4]/40 hover:-translate-y-1 shadow-xl flex flex-col justify-between"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full blur-3xl opacity-15 group-hover:opacity-45 transition-opacity duration-500"
                  style={{ background: "#27e2c4" }}
                />

                <div className="relative p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <div
                        className="flex items-center justify-center rounded-2xl transition-transform duration-500 group-hover:scale-110"
                        style={{
                          width: 52,
                          height: 52,
                          background: "rgba(39, 226, 196, 0.1)",
                          border: "1px solid rgba(39, 226, 196, 0.3)",
                          boxShadow: "0 0 25px rgba(39, 226, 196, 0.15)",
                        }}
                      >
                        <Icon size={24} color="#27e2c4" />
                      </div>
                      <div className="flex items-center gap-2">
                        {item.badge && (
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#27e2c4] bg-[#27e2c4]/10 border border-[#27e2c4]/30 px-2.5 py-0.5 rounded-full">
                            {item.badge}
                          </span>
                        )}
                        <span className="text-xs font-mono text-slate-500 font-semibold">{item.num}</span>
                      </div>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#27e2c4] transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {item.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-slate-200">
                          <span className="mt-0.5 w-4 h-4 rounded-full bg-[#27e2c4]/15 border border-[#27e2c4]/40 flex items-center justify-center shrink-0 p-0.5">
                            <Check className="w-3 h-3 text-[#27e2c4] stroke-[3]" />
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/10">
                    <Link
                      to={item.to}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#27e2c4] hover:text-[#5eead4] transition-colors"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
