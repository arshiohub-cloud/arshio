import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bot,
  CalendarCheck,
  Check,
  Clock,
  Layers,
  MessageSquareOff,
  Sparkles,
  Workflow,
  Zap,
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

export const Route = createFileRoute("/ai-automation")({
  head: () => ({
    meta: [
      { title: "AI Automation Services for Growing Businesses | Arshio" },
      {
        name: "description",
        content:
          "Automate customer conversations, lead qualification, appointment requests, and repetitive workflows with practical AI automation from Arshio.",
      },
      { property: "og:title", content: "AI Automation Services | Arshio" },
      {
        property: "og:description",
        content:
          "Practical AI automation for WhatsApp & Messenger customer care, lead qualification, appointment handling, and workflow efficiency.",
      },
      { property: "og:url", content: "https://arshio.com/ai-automation" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://arshio.com/ai-automation" }],
  }),
  component: AIAutomationPage,
});

const PROBLEMS = [
  {
    icon: Clock,
    title: "Slow Replies Outside Business Hours",
    desc: "Prospective customers message in the evening or on weekends and move on when nobody is available to answer basic questions.",
  },
  {
    icon: MessageSquareOff,
    title: "Repetitive Pricing & FAQ Messages",
    desc: "Teams spend hours each day copying and pasting answers to the same product, service, and availability questions.",
  },
  {
    icon: Layers,
    title: "Unstructured Lead Details",
    desc: "Inquiries arrive scattered across chat threads and forms without clear intent, requirements, or follow-up context.",
  },
  {
    icon: Zap,
    title: "Manual Task & Scheduling Overhead",
    desc: "Coordinating consultation requests and copying lead details between tools slows down daily operations.",
  },
];

const CORE_CATEGORIES = [
  {
    badge: "Flagship AI Service",
    icon: Bot,
    title: "WhatsApp & Messenger AI Assistant",
    desc: "Configure an always-on messaging assistant around your products, services, and FAQs to answer routine customer questions and hand off to your team when needed.",
    bullets: [
      "Automated FAQ & product responses",
      "Inquiry handling & intent recognition",
      "Business-specific knowledge configuration",
      "Human handoff where supported",
    ],
    ctaLabel: "Explore Flagship Assistant",
    to: "/ai-whatsapp-assistant" as const,
  },
  {
    badge: "Lead & Scheduling",
    icon: CalendarCheck,
    title: "AI Lead & Appointment Assistant",
    desc: "Capture inquiries, ask structured qualifying questions, and assist with appointment requests so your team receives organized prospect details.",
    bullets: [
      "Guided lead qualification questions",
      "Structured inquiry capture",
      "Appointment request assistance",
      "Cleaner sales & consultation handoff",
    ],
    ctaLabel: "Explore Lead Automation",
    to: "/ai-lead-automation" as const,
  },
  {
    badge: "Operations",
    icon: Workflow,
    title: "Workflow Automation",
    desc: "Reduce repetitive administrative work by connecting forms, notifications, and internal business steps through practical workflow automation.",
    bullets: [
      "Repetitive task reduction",
      "Inquiry routing & notifications",
      "Structured data handoff",
      "Custom process automation opportunities",
    ],
    ctaLabel: "Explore Workflow Automation",
    to: "/workflow-automation" as const,
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Connect Channels & Business Knowledge",
    desc: "We organize your services, FAQs, pricing structure rules, and inquiry goals into a structured knowledge base.",
  },
  {
    step: "02",
    title: "Understand Customer Intent",
    desc: "When a visitor or customer reaches out, the assistant identifies whether they need product info, pricing context, or an appointment.",
  },
  {
    step: "03",
    title: "Respond & Capture Organized Details",
    desc: "The assistant provides clear, on-brand answers and collects the key contact and requirement fields your team needs.",
  },
  {
    step: "04",
    title: "Escalate to Your Team When Needed",
    desc: "Complex questions, custom quotes, or high-priority requests are routed to your team for personal follow-up.",
  },
];

const INDUSTRIES = [
  {
    title: "E-commerce & Retail",
    desc: "Answer product, sizing, stock, and order inquiry questions before handing complex requests to support.",
  },
  {
    title: "Salons, Parlours & Clinics",
    desc: "Share service menus and handle appointment inquiry requests without tying up front-desk staff.",
  },
  {
    title: "Real Estate & Property",
    desc: "Share project details, capture buyer preferences, and organize site-visit inquiries.",
  },
  {
    title: "B2B & Service Businesses",
    desc: "Qualify inbound project inquiries, gather scope requirements, and route leads to the right specialist.",
  },
];

const IMPLEMENTATION_STEPS = [
  {
    phase: "Phase 01",
    title: "Workflow & Channel Audit",
    desc: "Review your current customer inquiries, common questions, and where manual work slows down your team.",
  },
  {
    phase: "Phase 02",
    title: "Knowledge & Guardrail Setup",
    desc: "Configure business-specific answers, tone, qualification prompts, and clear boundaries for human handoff.",
  },
  {
    phase: "Phase 03",
    title: "Sandbox Testing",
    desc: "Test realistic customer conversations, edge cases, and inquiry capture before connecting live channels.",
  },
  {
    phase: "Phase 04",
    title: "Deployment & Refinement",
    desc: "Launch on agreed channels and refine prompts and workflows based on real conversation patterns.",
  },
];

const FAQS = [
  {
    q: "Do I need a complex technical team to use AI automation?",
    a: "No. Arshio handles the workflow design, knowledge configuration, and testing, then hands over clear operating guidelines for your team.",
  },
  {
    q: "Are WhatsApp and Messenger integrations active out of the box?",
    a: "Live channel connections require your business accounts and external API/webhook configuration as part of your project scope. They are configured specifically for your business rather than shared through the Arshio agency website.",
  },
  {
    q: "Can the AI assistant hand off conversations to a human?",
    a: "Yes, where supported by your chosen messaging channel and integration setup, conversations can be routed to your team whenever a customer asks for a person or has a complex request.",
  },
  {
    q: "How is pricing handled for AI automation projects?",
    a: "Every business has different channels, message volumes, and workflow needs. Request a custom quote via our contact page and we will prepare a tailored proposal.",
  },
];

function AIAutomationPage() {
  usePageMeta({
    title: "AI Automation Services for Growing Businesses | Arshio",
    description:
      "Automate customer conversations, lead qualification, appointment requests, and repetitive workflows with practical AI automation from Arshio.",
    canonicalUrl: "https://arshio.com/ai-automation",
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
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[420px] rounded-full blur-[150px] opacity-35 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(39,226,196,0.2) 0%, transparent 70%)",
              }}
            />

            <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#27e2c4]/30 bg-[#27e2c4]/10 text-[#27e2c4] text-xs font-mono font-semibold uppercase tracking-wider mb-6">
                <Sparkles className="w-3.5 h-3.5" /> AI AUTOMATION STUDIO
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white font-display">
                Practical AI Automation for{" "}
                <span className="bg-gradient-to-r from-[#27e2c4] via-[#5eead4] to-[#38bdf8] bg-clip-text text-transparent">
                  Growing Businesses.
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                Automate routine customer conversations, qualify incoming inquiries, and streamline repetitive workflows with focused AI solutions built around how your team actually works.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <Link
                  to="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm sm:text-base font-bold text-slate-950 bg-[#27e2c4] hover:bg-[#1fd6b9] px-8 py-4 rounded-full shadow-[0_0_30px_rgba(39,226,196,0.25)] transition-all"
                >
                  <span>Request a Custom Quote</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </Link>

                <Link
                  to="/ai-whatsapp-assistant"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm sm:text-base font-semibold text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#27e2c4]/40 px-7 py-4 rounded-full transition-all"
                >
                  <span>Explore Flagship WhatsApp AI</span>
                </Link>
              </div>
            </div>
          </section>

          {/* 2. Business Problems */}
          <section className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-12">
                <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-semibold mb-3">
                  Why Businesses Automate
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Common Bottlenecks Practical AI Helps Solve
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {PROBLEMS.map((p) => (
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

          {/* 3. Core Service Categories */}
          <section className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="max-w-3xl mb-12">
                <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-semibold mb-3">
                  Core AI Services
                </div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  Focused AI Solutions{" "}
                  <span className="bg-gradient-to-r from-[#27e2c4] via-[#5eead4] to-[#38bdf8] bg-clip-text text-transparent">
                    Tailored to Your Team.
                  </span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {CORE_CATEGORIES.map((cat) => (
                  <div
                    key={cat.title}
                    className="rounded-3xl bg-[#0b132b] border border-slate-800/80 hover:border-[#27e2c4]/40 p-6 sm:p-8 flex flex-col justify-between transition-all shadow-xl"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-[#27e2c4]/10 border border-[#27e2c4]/30 flex items-center justify-center text-[#27e2c4]">
                          <cat.icon className="w-6 h-6" />
                        </div>
                        <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#27e2c4]/10 text-[#27e2c4] border border-[#27e2c4]/25">
                          {cat.badge}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">{cat.title}</h3>
                      <p className="text-sm text-slate-300 leading-relaxed">{cat.desc}</p>

                      <ul className="mt-6 space-y-2.5">
                        {cat.bullets.map((b) => (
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
                        to={cat.to}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#27e2c4] hover:text-[#5eead4] transition-colors"
                      >
                        <span>{cat.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. How AI Automation Works */}
          <section className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-12">
                <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-semibold mb-3">
                  Architecture Overview
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  How Practical AI Automation Works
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

          {/* 5. Suitable Industries */}
          <section className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-12">
                <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-semibold mb-3">
                  Industries &amp; Use Cases
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Where AI Automation Fits Best
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {INDUSTRIES.map((ind) => (
                  <div
                    key={ind.title}
                    className="rounded-2xl bg-[#0b132b] border border-slate-800/80 p-6"
                  >
                    <h3 className="text-lg font-bold text-white mb-2">{ind.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{ind.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 6. Implementation Process */}
          <section className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-12">
                <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-semibold mb-3">
                  Delivery Process
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  From Discovery to Controlled Rollout
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {IMPLEMENTATION_STEPS.map((st) => (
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

          {/* 7. FAQ */}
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

          {/* 8. Custom Quote CTA */}
          <CustomQuoteSection secondaryTo="/contact" />
        </main>

        <Footer />
      </div>
    </div>
  );
}
