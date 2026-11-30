import { Link } from "@tanstack/react-router";
import { ArrowRight, Bot, CalendarCheck, Check, Filter, Sparkles, Workflow } from "lucide-react";

const AI_SOLUTIONS = [
  {
    icon: Bot,
    title: "WhatsApp & Messenger AI Assistant",
    desc: "Handle customer questions on WhatsApp and Facebook Messenger automatically with trained responses, product details, and smooth human handoff.",
    bullets: [
      "24/7 automated customer replies",
      "Product, pricing & FAQ answers",
      "Seamless escalation to your team",
    ],
  },
  {
    icon: Filter,
    title: "AI Lead Qualification",
    desc: "Capture inquiries from ads and your website, ask the right qualifying questions, and deliver structured lead summaries to your sales team.",
    bullets: [
      "Instant inquiry engagement",
      "Budget, need & timeline capture",
      "Clean lead handoff for faster closing",
    ],
  },
  {
    icon: CalendarCheck,
    title: "AI Appointment Assistant",
    desc: "Allow prospects and clients to book, confirm, or reschedule consultations and service appointments directly through automated chat.",
    bullets: [
      "Automated booking flow",
      "Appointment confirmation & reminders",
      "Reduced manual scheduling work",
    ],
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    desc: "Connect forms, messaging channels, spreadsheets, and internal tools to eliminate repetitive manual data entry and speed up daily operations.",
    bullets: [
      "Form-to-sheet & CRM routing",
      "Automated team notifications",
      "Custom business process triggers",
    ],
  },
];

export function AIAutomationSection() {
  return (
    <section
      id="ai-automation"
      className="relative py-20 sm:py-24 border-b border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <header className="max-w-3xl mb-12 sm:mb-16">
          <div className="arshio-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 font-mono">
            <Sparkles className="w-3.5 h-3.5" /> Primary Focus — AI Automation
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#F8FAFC] leading-tight">
            Practical AI Solutions{" "}
            <span className="text-gradient">Built for Daily Business Results.</span>
          </h2>
          <p className="mt-4 text-[#CBD5E1] text-base leading-relaxed max-w-2xl">
            Start with focused AI assistants that save time, respond faster to customers, and turn more inquiries into qualified conversations.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {AI_SOLUTIONS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="glass-card p-6 sm:p-8 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#27e2c4]/10 border border-[#27e2c4]/30 flex items-center justify-center text-[#27e2c4] mb-6 shadow-[0_0_20px_rgba(39,226,196,0.12)]">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] group-hover:text-[#27e2c4] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                    {item.desc}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-[#F8FAFC]">
                        <span className="mt-0.5 flex items-center justify-center rounded-full bg-[#27e2c4]/10 border border-[#27e2c4]/30 p-0.5 shrink-0">
                          <Check size={11} className="text-[#27e2c4]" strokeWidth={3} />
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-white/10">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#27e2c4] hover:text-[#38bdf8] transition-colors"
                  >
                    Discuss {item.title} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
