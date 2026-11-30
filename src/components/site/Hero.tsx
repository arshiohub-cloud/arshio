import { useState } from "react";
import { ArrowRight, Bot, CalendarCheck, Filter, Layers, Workflow } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useSiteSettings } from "@/lib/cms-store";

const CAPABILITY_PREVIEWS = [
  {
    id: "whatsapp-ai",
    tabLabel: "WhatsApp & FB AI",
    icon: Bot,
    tag: "Customer Conversations",
    title: "24/7 WhatsApp & Messenger AI Assistant",
    description:
      "Respond to customer inquiries automatically, answer product and pricing questions, and route complex requests to your team.",
    highlights: ["Instant 24/7 replies", "Product & FAQ knowledge", "Smooth human handoff"],
  },
  {
    id: "lead-qualification",
    tabLabel: "Lead Qualification",
    icon: Filter,
    tag: "Sales Automation",
    title: "Automated AI Lead Qualification",
    description:
      "Ask qualifying questions automatically, capture contact details, and send sales-ready prospects straight to your team.",
    highlights: ["Budget & intent capture", "Structured lead summaries", "Faster sales follow-up"],
  },
  {
    id: "appointment-ai",
    tabLabel: "Appointments",
    icon: CalendarCheck,
    tag: "Booking Automation",
    title: "AI Appointment & Consultation Assistant",
    description:
      "Let customers book, confirm, or reschedule appointments over chat without manual back-and-forth messaging.",
    highlights: ["Automated slot booking", "Confirmation reminders", "Less manual scheduling"],
  },
  {
    id: "business-software",
    tabLabel: "Industry Software",
    icon: Layers,
    tag: "Independent Platforms",
    title: "Dedicated Software for Growing Businesses",
    description:
      "Standalone solutions for E-commerce + POS, Parlour Management, Real Estate ERP, and Manufacturing ERP.",
    highlights: ["E-commerce + POS", "Parlour & Salon", "Real Estate & Mfg ERP"],
  },
];

export function Hero() {
  const [settings] = useSiteSettings();
  const hero = settings.hero;
  const prefersReduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const activeItem = CAPABILITY_PREVIEWS[activeIdx];
  const ActiveIcon = activeItem.icon;

  return (
    <section className="section-dark relative overflow-hidden pt-16 sm:pt-24 pb-16 sm:pb-24 border-b border-[#1E293B]">
      {/* Restrained Top Radial Highlight */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 45% at 50% 0%, rgba(6, 182, 212, 0.1), transparent 70%)",
        }}
      />

      {/* Subtle Technical Grid */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_right,#1E293B33_1px,transparent_1px),linear-gradient(to_bottom,#1E293B33_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,#000_60%,transparent_100%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-block"
        >
          <div className="arshio-badge inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-mono font-semibold mb-6 sm:mb-8">
            <span className="h-2 w-2 rounded-full bg-[#2DD4BF]" />
            <span className="tracking-wider uppercase">
              {hero.badge || "AI AUTOMATION & BUSINESS SOFTWARE STUDIO"}
            </span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] text-[#F8FAFC] max-w-5xl mx-auto font-display"
        >
          {hero.title}{" "}
          <span className="text-[#2DD4BF]">{hero.titleAccent}</span>
        </motion.h1>

        {/* Supporting Copy */}
        <motion.p
          initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-6 text-base sm:text-xl text-[#CBD5E1] max-w-3xl mx-auto leading-relaxed"
        >
          {hero.subtitle}
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto"
        >
          <Link
            to={(hero.primaryBtnLink as "/contact") || "/contact"}
            className="arshio-btn-primary w-full sm:w-auto px-7 py-3.5 text-sm sm:text-[15px] font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#091124]"
          >
            <span>{hero.primaryBtnText || "Book a Free AI Consultation"}</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </Link>

          <a
            href="#ai-automation"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm sm:text-[15px] font-semibold text-[#F8FAFC] bg-[#111C38] hover:bg-[#111C38]/80 border border-[#1E293B] hover:border-[#2DD4BF]/40 px-7 py-3.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
          >
            <span>{hero.secondaryBtnText || "Explore AI Solutions"}</span>
          </a>
        </motion.div>

        {/* Interactive AI & Software Capabilities Preview */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 sm:mt-16 max-w-5xl mx-auto"
        >
          <div className="relative rounded-2xl bg-[#111C38] border border-[#1E293B] shadow-2xl overflow-hidden text-left">
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-[#091124] border-b border-[#1E293B] flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <Workflow className="w-4 h-4 text-[#2DD4BF]" />
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#CBD5E1]">
                  Core Capabilities
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 py-1">
                {CAPABILITY_PREVIEWS.map((item, idx) => {
                  const isActive = activeIdx === idx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] ${
                        isActive
                          ? "bg-[#2DD4BF] text-[#091124]"
                          : "text-[#CBD5E1] hover:text-[#F8FAFC] hover:bg-[#111C38]"
                      }`}
                    >
                      {item.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-6 sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={prefersReduced ? undefined : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                >
                  <div className="md:col-span-8 space-y-4">
                    <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#2DD4BF] bg-[#091124] px-3 py-1 rounded-md border border-[#1E293B]">
                      <ActiveIcon className="w-3.5 h-3.5" />
                      <span>{activeItem.tag}</span>
                    </div>
                    <h2 className="text-xl sm:text-3xl font-bold text-[#F8FAFC] font-display">
                      {activeItem.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-2xl">
                      {activeItem.description}
                    </p>
                  </div>

                  <div className="md:col-span-4 bg-[#091124] rounded-xl border border-[#1E293B] p-5 space-y-3">
                    <div className="text-xs font-mono uppercase tracking-wider text-[#2DD4BF] font-semibold">
                      Key Outcomes
                    </div>
                    <ul className="space-y-2.5 text-sm text-[#F8FAFC]">
                      {activeItem.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#2DD4BF] shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Factual Focus Pillars (No Unverified Revenue Claims) */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
          <div className="arshio-card p-4 text-center">
            <div className="text-base sm:text-lg font-bold text-[#2DD4BF] font-display">AI-First</div>
            <div className="text-xs text-[#CBD5E1] mt-1">WhatsApp, Messenger &amp; Workflow</div>
          </div>
          <div className="arshio-card p-4 text-center">
            <div className="text-base sm:text-lg font-bold text-[#F8FAFC] font-display">4 Products</div>
            <div className="text-xs text-[#CBD5E1] mt-1">Industry Business Software</div>
          </div>
          <div className="arshio-card p-4 text-center">
            <div className="text-base sm:text-lg font-bold text-[#06B6D4] font-display">BD &amp; Global</div>
            <div className="text-xs text-[#CBD5E1] mt-1">SMEs &amp; Growing Teams</div>
          </div>
          <div className="arshio-card p-4 text-center">
            <div className="text-base sm:text-lg font-bold text-[#2DD4BF] font-display">100% Ownership</div>
            <div className="text-xs text-[#CBD5E1] mt-1">No Proprietary Lock-In</div>
          </div>
        </div>
      </div>
    </section>
  );
}
