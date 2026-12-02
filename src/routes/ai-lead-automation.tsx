import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Check,
  Clock,
  Filter,
  Info,
  Layers,
  ShieldCheck,
  UserCheck,
  Workflow,
  Wrench,
} from "lucide-react";
import { TopBar } from "@/components/site/TopBar";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { AmbientBackground } from "@/components/site/AmbientBackground";
import { CustomQuoteSection } from "@/components/site/CustomQuoteSection";
import { usePageMeta } from "@/lib/use-page-meta";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/ai-lead-automation")({
  head: () => ({
    meta: [
      { title: "AI Lead & Appointment Assistant | Arshio" },
      {
        name: "description",
        content:
          "Capture inquiries, qualify prospective customers, identify intent, and organize appointment requests with practical AI lead automation from Arshio.",
      },
      { property: "og:title", content: "AI Lead & Appointment Assistant | Arshio" },
      {
        property: "og:description",
        content:
          "Practical AI lead qualification and appointment request handling configured around your business inquiry workflow.",
      },
      { property: "og:url", content: "https://arshio.com/ai-lead-automation" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://arshio.com/ai-lead-automation" }],
  }),
  component: AILeadAutomationPage,
});

const BUSINESS_PROBLEMS = [
  {
    icon: Clock,
    title: "Delayed Manual Follow-Up",
    desc: "Inquiries wait in inboxes or chat threads while staff manually sort out who is ready to book or buy.",
  },
  {
    icon: Filter,
    title: "Unqualified Prospect Details",
    desc: "Teams receive vague messages like 'price please' without budget, timeline, or service context.",
  },
  {
    icon: CalendarCheck,
    title: "Back-and-Forth Scheduling",
    desc: "Coordinating consultation or appointment requests manually takes multiple messages before confirming a slot.",
  },
  {
    icon: Layers,
    title: "Scattered Lead Records",
    desc: "Important prospect details stay buried across separate chats instead of arriving in an organized format.",
  },
];

const CORE_CAPABILITIES = [
  "Lead inquiry collection",
  "Lead qualification",
  "Customer intent identification",
  "Appointment request handling",
  "Follow-up workflows",
  "Lead routing and notifications where configured",
  "Human handoff where supported",
  "Business-specific response configuration",
];

const CAPABILITY_TIERS = [
  {
    badge: "Working Now on Arshio Site",
    badgeColor: "text-[#27e2c4] bg-[#27e2c4]/10 border-[#27e2c4]/30",
    icon: ShieldCheck,
    title: "Currently Tested & Active",
    desc: "Structured inquiry capture and Admin Inquiry Inbox storage are active on the Arshio agency website.",
    items: [
      "Validated inquiry form submission (/contact)",
      "Duplicate-safe inquiry recording",
      "Admin Inquiry Inbox review & status tracking",
    ],
  },
  {
    badge: "Available After Configuration",
    badgeColor: "text-sky-300 bg-sky-400/10 border-sky-400/30",
    icon: Wrench,
    title: "Configured Per Client Business",
    desc: "Tailored during setup to match your qualification questions, services, and inquiry rules.",
    items: [
      "Lead qualification & intent identification",
      "Business-specific response configuration",
      "Structured appointment request collection",
    ],
  },
  {
    badge: "Requires External Integration",
    badgeColor: "text-amber-300 bg-amber-400/10 border-amber-400/30",
    icon: Workflow,
    title: "Requires External API / Tool Setup",
    desc: "Depends on connecting your chosen calendar, CRM, or notification channels during implementation.",
    items: [
      "Calendar synchronization & automated slot booking",
      "External CRM routing & team notifications",
      "Automated follow-up messaging & human handoff",
    ],
  },
];

const ILLUSTRATIVE_JOURNEY = [
  {
    step: "Step 01 — Inquiry",
    label: "Customer Message (Illustrative)",
    text: "Hi, I'd like to book a consultation for custom inventory software for our 2-branch retail business.",
  },
  {
    step: "Step 02 — Qualification",
    label: "AI Assistant (Illustrative)",
    text: "Thanks for reaching out! To help our team prepare, what is your preferred day this week, and are you looking for E-commerce + POS or a custom workflow?",
  },
  {
    step: "Step 03 — Appointment Request",
    label: "Customer Reply (Illustrative)",
    text: "E-commerce + POS, ideally Thursday afternoon. My email is founder@example.com.",
  },
  {
    step: "Step 04 — Organized Handoff",
    label: "Structured Summary (Illustrative)",
    text: "Captured: Retail (2 branches) • Interest: E-commerce + POS • Requested Window: Thursday PM • Contact: founder@example.com → Routed for team confirmation.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Collect the Initial Inquiry",
    desc: "Capture incoming requests from your website form or configured messaging channels.",
  },
  {
    step: "02",
    title: "Identify Intent & Qualify",
    desc: "Ask concise, business-specific questions to clarify service needs, scope, and urgency.",
  },
  {
    step: "03",
    title: "Handle Appointment Requests",
    desc: "Gather preferred times and contact details, or connect to a configured calendar where scoped.",
  },
  {
    step: "04",
    title: "Route to Your Team",
    desc: "Deliver an organized lead summary so your team can follow up or confirm quickly.",
  },
];

const INDUSTRY_USE_CASES = [
  {
    title: "Salons, Parlours & Clinics",
    desc: "Collect service preferences, preferred time slots, and customer contact details for staff confirmation.",
  },
  {
    title: "Real Estate & Property Teams",
    desc: "Qualify buyer or tenant inquiries by location, property type, and viewing interest before agent follow-up.",
  },
  {
    title: "B2B & Agency Services",
    desc: "Gather project goals, required deliverables, and contact details before discovery calls.",
  },
  {
    title: "Retail & E-commerce",
    desc: "Separate general product questions from bulk or custom order inquiries for faster routing.",
  },
];

const IMPLEMENTATION_PROCESS = [
  {
    phase: "Phase 01",
    title: "Qualification Criteria Mapping",
    desc: "Define the exact 3–5 questions your sales or booking team needs answered before a call.",
  },
  {
    phase: "Phase 02",
    title: "Response & Flow Configuration",
    desc: "Configure business-specific prompts, appointment request fields, and handoff boundaries.",
  },
  {
    phase: "Phase 03",
    title: "Integration & Sandbox Testing",
    desc: "Test lead capture, validation, and any agreed external routing or calendar connections.",
  },
  {
    phase: "Phase 04",
    title: "Launch & Review",
    desc: "Deploy with clear team oversight and refine qualification questions from real inquiries.",
  },
];

const FAQS = [
  {
    q: "Does this automatically sync with Google Calendar or our CRM out of the box?",
    a: "No. Calendar synchronization, external CRM routing, and automated notifications require dedicated API or webhook integration scoped to your tools. Without those integrations, the assistant captures structured inquiry and appointment request details for your team.",
  },
  {
    q: "Can we customize the qualifying questions for our industry?",
    a: "Yes. Every deployment is configured around your business rules, service categories, and the specific details your team needs.",
  },
  {
    q: "What if a lead wants to speak directly with a person?",
    a: "Where human handoff is supported on the connected channel, the flow can escalate directly to your team with the captured context.",
  },
  {
    q: "How do we get started or request pricing?",
    a: "Use the Request a Custom Quote button to share your inquiry volume, channels, and tools via /contact.",
  },
];

function AILeadAutomationPage() {
  usePageMeta({
    title: "AI Lead & Appointment Assistant | Arshio",
    description:
      "Capture inquiries, qualify prospective customers, identify intent, and organize appointment requests with practical AI lead automation from Arshio.",
    canonicalUrl: "https://arshio.com/ai-lead-automation",
  });

  return (
    <div className="relative min-h-screen bg-[#070d1e] text-white overflow-hidden">
      <AmbientBackground />
      <div className="relative z-10">
        <TopBar />
        <Navbar />

        <main>
          {/* 1. Hero */}
          <section className="relative py-20 sm:py-28 border-b border-white/5 overflow-hidden">
            <div
              aria-hidden
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[820px] h-[420px] rounded-full blur-[150px] opacity-35 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(39,226,196,0.2) 0%, rgba(56,189,248,0.1) 55%, transparent 75%)",
              }}
            />

            <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
              <div className="mb-6">
                <Link
                  to="/ai-automation"
                  className="inline-flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-[#27e2c4] transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to AI Automation Overview
                </Link>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#27e2c4]/30 bg-[#27e2c4]/10 text-[#27e2c4] text-xs font-mono font-semibold uppercase tracking-wider mb-6">
                <UserCheck className="w-3.5 h-3.5" /> AI LEAD &amp; APPOINTMENT ASSISTANT
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white font-display">
                Capture, Qualify &amp; Route Every Inquiry{" "}
                <span className="bg-gradient-to-r from-[#27e2c4] via-[#5eead4] to-[#38bdf8] bg-clip-text text-transparent">
                  Without Manual Bottlenecks.
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                Help your team collect structured inquiries, identify customer intent, and handle appointment requests with practical AI automation tailored to your business.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <Link
                  to="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm sm:text-base font-bold text-slate-950 bg-[#27e2c4] hover:bg-[#1fd6b9] px-8 py-4 rounded-full shadow-[0_0_30px_rgba(39,226,196,0.25)] transition-all"
                >
                  <span>Request a Custom Quote</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </Link>

                <a
                  href="#how-it-works"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm sm:text-base font-semibold text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#27e2c4]/40 px-7 py-4 rounded-full transition-all"
                >
                  <span>See How It Works</span>
                </a>
              </div>
            </div>
          </section>

          {/* 2. Business Problems */}
          <section className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-12">
                <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-semibold mb-3">
                  The Challenge
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Why Inquiries Slip Through the Cracks
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {BUSINESS_PROBLEMS.map((p) => (
                  <div
                    key={p.title}
                    className="rounded-2xl bg-[#0b132b] border border-slate-800/80 p-6 hover:border-[#27e2c4]/40 transition-colors"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#27e2c4]/10 border border-[#27e2c4]/30 flex items-center justify-center text-[#27e2c4] mb-4">
                      <p.icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{p.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 3 & 4. How It Helps + Core Capabilities + Capability Accuracy */}
          <section className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="max-w-3xl mb-12">
                <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-semibold mb-3">
                  Core Capabilities
                </div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  How the Lead &amp; Appointment Assistant Helps
                </h2>
                <p className="mt-4 text-slate-300 text-base leading-relaxed">
                  Instead of raw, unstructured messages, your team receives clear prospect intent, qualification answers, and appointment request details.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
                {CORE_CAPABILITIES.map((cap) => (
                  <div
                    key={cap}
                    className="rounded-2xl bg-[#0b132b] border border-slate-800/80 p-4 flex items-start gap-3"
                  >
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#27e2c4]/15 border border-[#27e2c4]/40 flex items-center justify-center shrink-0 p-0.5">
                      <Check className="w-3.5 h-3.5 text-[#27e2c4] stroke-[3]" />
                    </span>
                    <span className="text-sm font-medium text-slate-200">{cap}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {CAPABILITY_TIERS.map((tier) => (
                  <div
                    key={tier.title}
                    className="rounded-3xl bg-[#0b132b] border border-slate-800/80 p-6 sm:p-7 space-y-4"
                  >
                    <span
                      className={`inline-block text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border ${tier.badgeColor}`}
                    >
                      {tier.badge}
                    </span>
                    <div className="flex items-center gap-3">
                      <tier.icon className="w-5 h-5 text-[#27e2c4] shrink-0" />
                      <h3 className="text-lg font-bold text-white">{tier.title}</h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{tier.desc}</p>
                    <ul className="space-y-2 pt-2 border-t border-white/10">
                      {tier.items.map((item) => (
                        <li key={item} className="text-xs text-slate-200 flex items-start gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#27e2c4] mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl bg-[#0b132b]/80 border border-slate-800 p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                <Info className="w-5 h-5 text-[#27e2c4] shrink-0 mt-0.5" />
                <p>
                  <strong className="text-white">Transparency Note:</strong> External calendar sync, CRM routing, automated follow-up messaging, and real-time notifications are not active by default on the Arshio agency website—they are scoped and built per client integration requirements.
                </p>
              </div>
            </div>
          </section>

          {/* 5. Illustrative Lead Journey */}
          <section className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-10">
                <span className="inline-block text-xs font-mono uppercase tracking-wider text-[#27e2c4] bg-[#27e2c4]/10 border border-[#27e2c4]/30 px-3 py-1 rounded-full mb-3">
                  Illustrative Example
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Example Lead Qualification Journey
                </h2>
                <p className="mt-3 text-sm text-slate-400">
                  Simulated example showing how an inquiry is qualified and organized for team follow-up.
                </p>
              </div>

              <div className="space-y-4">
                {ILLUSTRATIVE_JOURNEY.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl bg-[#0b132b] border border-slate-800/80 p-5 sm:p-6"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                      <span className="text-xs font-mono font-bold text-[#27e2c4]">{item.step}</span>
                      <span className="text-[11px] font-mono text-slate-400">{item.label}</span>
                    </div>
                    <p className="text-sm text-slate-200 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 6. How It Works */}
          <section id="how-it-works" className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-12">
                <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-semibold mb-3">
                  Step-by-Step Flow
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  How It Works
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {HOW_IT_WORKS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl bg-[#0b132b] border border-slate-800/80 p-6 space-y-3"
                  >
                    <div className="text-2xl font-extrabold font-mono text-[#27e2c4]">{item.step}</div>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 7. Industry Use Cases */}
          <section className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-12">
                <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-semibold mb-3">
                  Industry Use Cases
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Designed for Inquiry-Driven Teams
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {INDUSTRY_USE_CASES.map((u) => (
                  <div
                    key={u.title}
                    className="rounded-2xl bg-[#0b132b] border border-slate-800/80 p-6"
                  >
                    <h3 className="text-lg font-bold text-white mb-2">{u.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{u.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 8. Implementation Process */}
          <section className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-12">
                <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-semibold mb-3">
                  Implementation
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  From Discovery to Controlled Deployment
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {IMPLEMENTATION_PROCESS.map((st) => (
                  <div
                    key={st.phase}
                    className="rounded-2xl bg-[#0b132b] border border-slate-800/80 p-6 space-y-3"
                  >
                    <span className="inline-block text-xs font-mono uppercase tracking-wider text-[#27e2c4] bg-[#27e2c4]/10 px-2.5 py-1 rounded border border-[#27e2c4]/25">
                      {st.phase}
                    </span>
                    <h3 className="text-lg font-bold text-white">{st.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{st.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 9. FAQs */}
          <section className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-3xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-10">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Frequently Asked Questions
                </h2>
              </div>

              <Accordion type="single" collapsible className="space-y-4">
                {FAQS.map((faq, idx) => (
                  <AccordionItem
                    key={idx}
                    value={`faq-${idx}`}
                    className="bg-[#0b132b]/80 border border-slate-800/80 rounded-2xl px-6 py-2"
                  >
                    <AccordionTrigger className="text-left text-base font-bold text-white hover:text-[#27e2c4]">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-300 text-sm leading-relaxed pb-4">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>

          {/* 10. Custom Quote CTA */}
          <CustomQuoteSection secondaryTo="/contact" />
        </main>

        <Footer />
      </div>
    </div>
  );
}
