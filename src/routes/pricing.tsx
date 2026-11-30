import { createFileRoute, Link } from "@tanstack/react-router";
import { TopBar } from "@/components/site/TopBar";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { AmbientBackground } from "@/components/site/AmbientBackground";
import { EstimatorSection } from "@/components/site/EstimatorSection";
import { Sparkles, CheckCircle2, ArrowRight, HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing & Engagement Models — Transparent Agency Rates | Arshio" },
      { name: "description", content: "Explore Arshio's transparent pricing engagement models: Fixed-Scope Projects, Dedicated Monthly Retainers, and Performance Marketing." },
      { property: "og:title", content: "Pricing & Engagement Models — Arshio Digital Agency" },
      { property: "og:description", content: "Transparent pricing models with zero hidden fees and 100% code ownership." },
    ],
  }),
  component: PricingPage,
});

const ENGAGEMENT_MODELS = [
  {
    title: "Fixed-Scope Project",
    tag: "Most Popular for ERP & Apps",
    priceUSD: "Starting from $1,200",
    priceBDT: "Starting from ৳140,000",
    desc: "Ideal for custom ERP/CRM platforms, web applications, mobile apps, and UI/UX design overhauls with clear deliverables.",
    features: [
      "Fixed milestone timeline & budget",
      "Comprehensive Technical SRS & Schema",
      "Figma Prototype & System Architecture",
      "100% Source Code & Asset Ownership",
      "99.2% On-Time SLA Guarantee",
      "30-Day Post-Launch Technical Support",
    ],
    ctaText: "Request Project Proposal",
    ctaLink: "/contact",
    highlight: true,
  },
  {
    title: "Dedicated Team Retainer",
    tag: "Flexible Agile Capacity",
    priceUSD: "Starting from $2,500 / mo",
    priceBDT: "Starting from ৳280,000 / mo",
    desc: "Dedicated senior engineers, UI/UX designers, and QA leads working exclusively as an extension of your company.",
    features: [
      "Dedicated Full-Stack & Mobile Engineers",
      "Weekly Agile Sprints & Code Commits",
      "Direct Slack / WhatsApp Channel Access",
      "Flexible Scope Prioritization",
      "Continuous Staging & CI/CD Deploys",
      "No Long-Term Lock-in (Cancel Anytime)",
    ],
    ctaText: "Hire Dedicated Team",
    ctaLink: "/contact",
    highlight: false,
  },
  {
    title: "Growth & Motion Retainer",
    tag: "Reels, Ads & Conversion",
    priceUSD: "Starting from $950 / mo",
    priceBDT: "Starting from ৳110,000 / mo",
    desc: "Ongoing short-form video reels, 3D motion graphics, and ROI-focused Meta & Google PPC performance ad management.",
    features: [
      "8–12 High-Quality Edited Motion Reels",
      "Meta Business Manager & Google Ads PPC",
      "Ad Copywriting & Creative Variations",
      "Conversion Landing Page Tweaks",
      "Weekly Analytics & ROAS Reports",
      "Dedicated Creative Art Director",
    ],
    ctaText: "Boost Brand Growth",
    ctaLink: "/contact",
    highlight: false,
  },
];

const PRICING_FAQS = [
  {
    q: "Are there any hidden maintenance fees or surprise charges?",
    a: "None. All fixed-scope projects include a transparent Technical Blueprint detailing exact deliverables, milestone pricing, and 30 days of complimentary post-launch support.",
  },
  {
    q: "How does the Dedicated Team Retainer work?",
    a: "You get dedicated full-stack developers or UI designers allocated to your project. We work in 14-day agile sprints, and you can scale team capacity up or down with 7 days notice.",
  },
  {
    q: "Which currency do you accept for payments?",
    a: "We accept payments in USD ($), BDT (৳), and EUR (€) via wire transfer, bank deposit, Stripe, bKash, or international credit card.",
  },
  {
    q: "Can I get a custom price for a smaller or larger project?",
    a: "Absolutely! Explore our discipline scope guide below or book a free 30-minute discovery call to receive a tailored scope document within 24 hours.",
  },
];

function PricingPage() {
  return (
    <div className="relative min-h-screen bg-[#091124] overflow-x-hidden">
      <TopBar />
      <Navbar />

      <main>
        {/* Dark Page Hero */}
        <section className="section-dark relative py-20 md:py-24 border-b border-[#1E293B] overflow-hidden text-center">
          <AmbientBackground />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="arshio-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-6">
              <Sparkles className="w-3.5 h-3.5" /> Transparent & Flexible Engagement Models
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-[#F8FAFC] leading-tight">
              Predictable Investment. <br />
              <span className="text-[#2DD4BF]">Maximum Enterprise ROI.</span>
            </h1>
            <p className="mt-5 text-[#CBD5E1] text-lg max-w-2xl mx-auto leading-relaxed">
              Whether you need a fixed-scope custom ERP software build, a dedicated engineering team, or an ongoing video & marketing growth retainer.
            </p>
          </div>
        </section>

        {/* Light Pricing Models Grid */}
        <section className="section-light-alt py-20 sm:py-24 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {ENGAGEMENT_MODELS.map((m) => (
              <div
                key={m.title}
                className={`relative rounded-2xl p-6 sm:p-10 flex flex-col justify-between transition-all bg-[#0b132b]/85 ${
                  m.highlight
                    ? "border-2 border-[#27e2c4] shadow-lg"
                    : "border border-white/10 shadow-sm hover:border-[#27e2c4]/40"
                }`}
              >
                {m.highlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#27e2c4] text-[#070d1e] text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider shadow-xs whitespace-nowrap">
                    {m.tag}
                  </div>
                )}

                <div className="space-y-6">
                  {!m.highlight && (
                    <span className="arshio-badge inline-block text-xs font-mono font-bold px-3 py-1 rounded-md">
                      {m.tag}
                    </span>
                  )}

                  <h3 className="text-2xl font-bold text-[#F8FAFC]">{m.title}</h3>

                  <div className="space-y-1">
                    <div className="text-2xl sm:text-3xl font-extrabold text-[#27e2c4]">{m.priceUSD}</div>
                    <div className="text-xs font-mono text-[#CBD5E1]">{m.priceBDT}</div>
                  </div>

                  <p className="text-[#CBD5E1] text-sm leading-relaxed">{m.desc}</p>

                  <div className="pt-4 border-t border-white/10 space-y-3">
                    <div className="text-xs font-bold text-[#27e2c4] uppercase tracking-wider">
                      Included Features & SLA:
                    </div>
                    <div className="space-y-2.5">
                      {m.features.map((f) => (
                        <div key={f} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F8FAFC]">
                          <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6">
                  <Link
                    to={m.ctaLink}
                    className={`w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm transition-colors ${
                      m.highlight
                        ? "bg-[#27e2c4] text-[#070d1e] hover:bg-[#1fd6b9]"
                        : "bg-[#0b132b] text-[#F8FAFC] hover:bg-[#131f37] border border-white/10"
                    }`}
                  >
                    {m.ctaText} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <EstimatorSection />

        {/* Light Pricing FAQ Section */}
        <section className="section-light-alt py-20 sm:py-24 border-b border-white/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="text-center space-y-3">
              <div className="arshio-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
                <HelpCircle className="w-3.5 h-3.5" /> Pricing Questions
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
                Pricing & Payment Terms FAQ
              </h2>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {PRICING_FAQS.map((faq, idx) => (
                <AccordionItem
                  key={idx}
                  value={`pricing-faq-${idx}`}
                  className="bg-[#0b132b]/85 border border-white/10 rounded-2xl px-6 py-2 shadow-xs"
                >
                  <AccordionTrigger className="text-base font-bold text-[#F8FAFC] hover:text-[#27e2c4] py-4 text-left">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#CBD5E1] text-sm leading-relaxed pb-4">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
