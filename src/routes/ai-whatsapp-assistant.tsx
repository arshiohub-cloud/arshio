import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  Clock,
  Info,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  UserCheck,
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

export const Route = createFileRoute("/ai-whatsapp-assistant")({
  head: () => ({
    meta: [
      { title: "WhatsApp & Messenger AI Assistant | Arshio" },
      {
        name: "description",
        content:
          "Turn WhatsApp and Messenger into an always-on customer assistant. Answer FAQs, share product details, capture inquiries, and route complex requests to your team.",
      },
      { property: "og:title", content: "WhatsApp & Messenger AI Assistant | Arshio" },
      {
        property: "og:description",
        content:
          "AI-powered WhatsApp and Messenger customer assistant configured around your business knowledge, inquiries, and team handoff rules.",
      },
      { property: "og:url", content: "https://arshio.com/ai-whatsapp-assistant" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://arshio.com/ai-whatsapp-assistant" }],
  }),
  component: AIWhatsAppAssistantPage,
});

const COMMUNICATION_PROBLEMS = [
  {
    icon: Clock,
    title: "After-Hours Drop-Off",
    desc: "Customers send messages when your team is offline and often look elsewhere if nobody replies.",
  },
  {
    icon: MessageSquare,
    title: "Repetitive Questions",
    desc: "Staff repeatedly answer the same questions about pricing ranges, services, hours, and product details.",
  },
  {
    icon: UserCheck,
    title: "Unqualified Chat Threads",
    desc: "Long chat threads pile up without capturing the customer's actual need, contact info, or next step.",
  },
];

const CAPABILITY_TIERS = [
  {
    badge: "Working Now on Arshio Site",
    badgeColor: "text-[#27e2c4] bg-[#27e2c4]/10 border-[#27e2c4]/30",
    icon: ShieldCheck,
    title: "Currently Tested & Active",
    desc: "Public inquiry capture, validation, and Admin Inquiry Inbox storage are live on the Arshio agency website.",
    items: [
      "Validated website inquiry capture via /contact",
      "Duplicate-safe inquiry submission & storage",
      "Admin Inquiry Inbox review workflow",
    ],
  },
  {
    badge: "Available After Configuration",
    badgeColor: "text-sky-300 bg-sky-400/10 border-sky-400/30",
    icon: Wrench,
    title: "Configured Per Client Business",
    desc: "Configured specifically for your business rules, catalog, and tone during project setup.",
    items: [
      "FAQ responses & business-specific knowledge",
      "Product and service information",
      "Customer inquiry handling & lead capture",
      "Customer intent identification",
    ],
  },
  {
    badge: "Requires External Integration",
    badgeColor: "text-amber-300 bg-amber-400/10 border-amber-400/30",
    icon: Sparkles,
    title: "Requires Channel / API Connection",
    desc: "Depends on your business messaging accounts, calendar tools, or CRM endpoints scoped in your proposal.",
    items: [
      "Live WhatsApp Business API / Meta Messenger webhooks",
      "Appointment inquiry handling where configured",
      "Human handoff routing where supported",
    ],
  },
];

const CORE_CAPABILITIES = [
  "FAQ responses",
  "Product and service information",
  "Customer inquiry handling",
  "Lead capture",
  "Customer intent identification",
  "Appointment inquiry handling where configured",
  "Human handoff where supported",
  "Business-specific knowledge configuration",
];

const ILLUSTRATIVE_CHAT = [
  {
    sender: "Customer",
    text: "Hi, do you offer custom software or AI assistant setup for a retail business?",
  },
  {
    sender: "AI Assistant (Illustrative)",
    text: "Hello! Yes—we configure WhatsApp & Messenger AI assistants as well as E-commerce + POS software for retail businesses. Are you looking mainly for customer chat automation, software, or both?",
  },
  {
    sender: "Customer",
    text: "Customer chat automation first. How do we get started?",
  },
  {
    sender: "AI Assistant (Illustrative)",
    text: "I can note your inquiry for our team. Could you share your name, business email, and the main questions customers ask you on chat?",
  },
];

const USE_CASES = [
  {
    title: "E-commerce & Retail Stores",
    desc: "Answer product availability, delivery policy, and catalog questions before capturing order inquiries.",
  },
  {
    title: "Salons & Parlours",
    desc: "Share service lists, branch hours, and collect appointment request details for confirmation.",
  },
  {
    title: "Real Estate & Property",
    desc: "Respond to project inquiries, share brochure summaries, and qualify buyer interest for your sales team.",
  },
  {
    title: "Service & Consultation Teams",
    desc: "Gather project requirements upfront so discovery calls start with clear context.",
  },
];

const IMPLEMENTATION_STEPS = [
  {
    step: "01",
    title: "Channel & Inquiry Audit",
    desc: "Review your current WhatsApp/Messenger inquiries, common FAQs, and handoff rules.",
  },
  {
    step: "02",
    title: "Knowledge Configuration",
    desc: "Structure your business information, service details, and qualification questions.",
  },
  {
    step: "03",
    title: "Integration & Testing",
    desc: "Connect agreed messaging APIs/webhooks and test conversation accuracy and fallback behavior.",
  },
  {
    step: "04",
    title: "Launch & Team Handoff",
    desc: "Deploy to your business channels with clear escalation paths to your team.",
  },
];

const FAQS = [
  {
    q: "Is a live WhatsApp or Messenger bot running on the Arshio website right now?",
    a: "No. The Arshio agency website uses our validated inquiry form (/contact) and Admin Inquiry Inbox. Client WhatsApp and Messenger AI assistants are scoped, configured, and connected to each client's own messaging accounts.",
  },
  {
    q: "What happens when the AI cannot answer a customer's question?",
    a: "Where human handoff is supported and configured, the assistant stops automated replies and routes the conversation or captured summary to your team.",
  },
  {
    q: "Can we update product details and FAQs later?",
    a: "Yes. Your business-specific knowledge configuration is structured so approved service details, FAQs, and rules can be updated without rebuilding from scratch.",
  },
  {
    q: "How do we get a proposal for our business?",
    a: "Use the Request a Custom Quote button to share your channels, inquiry volume, and goals via /contact.",
  },
];

function AIWhatsAppAssistantPage() {
  usePageMeta({
    title: "WhatsApp & Messenger AI Assistant | Arshio",
    description:
      "Turn WhatsApp and Messenger into an always-on customer assistant. Answer FAQs, share product details, capture inquiries, and route complex requests to your team.",
    canonicalUrl: "https://arshio.com/ai-whatsapp-assistant",
  });

  return (
    <div className="relative min-h-screen bg-[#070d1e] text-white overflow-hidden">
      <AmbientBackground />
      <div className="relative z-10">
        <TopBar />
        <Navbar />

        <main>
          {/* Hero */}
          <section className="relative py-20 sm:py-28 border-b border-white/5 overflow-hidden">
            <div
              aria-hidden
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[440px] rounded-full blur-[150px] opacity-40 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(39,226,196,0.22) 0%, rgba(56,189,248,0.12) 55%, transparent 75%)",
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
                <Bot className="w-3.5 h-3.5" /> FLAGSHIP AI SERVICE
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white font-display">
                Turn WhatsApp &amp; Messenger Into Your{" "}
                <span className="bg-gradient-to-r from-[#27e2c4] via-[#5eead4] to-[#38bdf8] bg-clip-text text-transparent">
                  Always-On Customer Assistant.
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                Help customers get answers, capture inquiries, and keep conversations moving with AI-powered messaging assistants configured around your business.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <Link
                  to="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm sm:text-base font-bold text-slate-950 bg-[#27e2c4] hover:bg-[#1fd6b9] px-8 py-4 rounded-full shadow-[0_0_30px_rgba(39,226,196,0.28)] transition-all"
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

          {/* 1. Customer Communication Problems */}
          <section className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-12">
                <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-semibold mb-3">
                  The Challenge
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Customer Communication Problems Businesses Face
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {COMMUNICATION_PROBLEMS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-[#0b132b] border border-slate-800/80 p-6 sm:p-7"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#27e2c4]/10 border border-[#27e2c4]/30 flex items-center justify-center text-[#27e2c4] mb-4">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 2 & 3. How It Helps + Core Capabilities + Capability Accuracy */}
          <section className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="max-w-3xl mb-12">
                <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-semibold mb-3">
                  Capabilities &amp; Transparency
                </div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  How the AI Assistant Helps Your Team
                </h2>
                <p className="mt-4 text-slate-300 text-base leading-relaxed">
                  Configured around your business knowledge, the assistant handles routine customer questions, captures inquiry details, and supports structured handoff.
                </p>
              </div>

              {/* 8 Core Capabilities Grid */}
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

              {/* Capability Accuracy Breakdown */}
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
                  <strong className="text-white">Implementation Note:</strong> The Arshio agency website itself does not run a live WhatsApp or Messenger integration; each client assistant is configured and connected separately to your own approved messaging channels.
                </p>
              </div>
            </div>
          </section>

          {/* 4. Illustrative Example Conversation */}
          <section className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-10">
                <span className="inline-block text-xs font-mono uppercase tracking-wider text-[#27e2c4] bg-[#27e2c4]/10 border border-[#27e2c4]/30 px-3 py-1 rounded-full mb-3">
                  Illustrative Example
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Example Customer Conversation Flow
                </h2>
                <p className="mt-3 text-sm text-slate-400">
                  Simulated example showing how a configured assistant answers routine questions and captures inquiry details.
                </p>
              </div>

              <div className="rounded-3xl bg-[#0b132b] border border-slate-800/90 p-5 sm:p-8 space-y-4 shadow-2xl">
                {ILLUSTRATIVE_CHAT.map((msg, idx) => {
                  const isCustomer = msg.sender === "Customer";
                  return (
                    <div
                      key={idx}
                      className={`flex flex-col ${isCustomer ? "items-end" : "items-start"}`}
                    >
                      <span className="text-[11px] font-mono text-slate-400 mb-1 px-1">
                        {msg.sender}
                      </span>
                      <div
                        className={`max-w-xl rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                          isCustomer
                            ? "bg-[#131f37] text-white border border-white/10"
                            : "bg-[#27e2c4]/10 text-slate-100 border border-[#27e2c4]/30"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 5. How It Works */}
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
                {IMPLEMENTATION_STEPS.map((st) => (
                  <div
                    key={st.step}
                    className="rounded-2xl bg-[#0b132b] border border-slate-800/80 p-6 space-y-3"
                  >
                    <div className="text-2xl font-extrabold font-mono text-[#27e2c4]">{st.step}</div>
                    <h3 className="text-lg font-bold text-white">{st.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{st.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 6. Business Use Cases */}
          <section className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-12">
                <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-semibold mb-3">
                  Business Use Cases
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Built for Inquiry-Driven Businesses
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {USE_CASES.map((u) => (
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
