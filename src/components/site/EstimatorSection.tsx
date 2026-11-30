import { useState } from "react";
import { Sparkles, Check, Clock, ArrowRight, ShieldCheck, Layers, Users, Zap } from "lucide-react";
import { Link } from "@tanstack/react-router";

type Discipline = {
  id: string;
  name: string;
  category: string;
  startingUSD: string;
  startingBDT: string;
  timeline: string;
  deliverables: string[];
  tools: string[];
  idealFor: string;
};

const DISCIPLINES: Discipline[] = [
  {
    id: "software",
    name: "Custom Software & ERP/CRM",
    category: "Enterprise Systems",
    startingUSD: "$1,400",
    startingBDT: "৳165,000",
    timeline: "4 – 8 Weeks",
    deliverables: [
      "Custom ERP/CRM system architecture & database schema",
      "Role-based access control & multi-tenant security",
      "Interactive Figma design system & clickable user flows",
      "100% source code ownership & automated cloud deployment",
      "Comprehensive API documentation & 30-day warranty",
    ],
    tools: ["Node.js", "Python", "PostgreSQL", "Docker", "AWS / Cloud"],
    idealFor: "Businesses replacing manual spreadsheets, legacy software, or fragmented tools with one unified operations platform.",
  },
  {
    id: "web",
    name: "High-Speed Web Applications",
    category: "Web Platforms",
    startingUSD: "$950",
    startingBDT: "৳110,000",
    timeline: "2 – 4 Weeks",
    deliverables: [
      "Sub-second page load speeds (<600ms) with Next.js / React",
      "Responsive, mobile-first layouts with custom Tailwind CSS",
      "SEO-optimized structure & Core Web Vitals score 95+",
      "CMS or e-commerce store integration (Shopify / Headless)",
      "Analytics tracking, GA4 & Meta Pixel setup",
    ],
    tools: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Vercel"],
    idealFor: "Brands and SaaS founders needing modern, ultra-fast web stores or customer portals that maximize conversion.",
  },
  {
    id: "mobile",
    name: "iOS & Android Mobile Apps",
    category: "Cross-Platform",
    startingUSD: "$1,800",
    startingBDT: "৳210,000",
    timeline: "4 – 8 Weeks",
    deliverables: [
      "Native-feel cross-platform code (React Native / Flutter)",
      "Pixel-perfect mobile UI/UX with smooth micro-animations",
      "Push notification integration & offline caching",
      "App Store & Google Play publishing support",
      "Secure backend authentication & real-time sync",
    ],
    tools: ["React Native", "Flutter", "Firebase", "App Store", "Google Play"],
    idealFor: "Startups and companies launching customer-facing mobile apps with seamless performance across iOS and Android.",
  },
  {
    id: "design",
    name: "UI/UX & Brand Design Systems",
    category: "Product Design",
    startingUSD: "$650",
    startingBDT: "৳75,000",
    timeline: "1 – 3 Weeks",
    deliverables: [
      "Complete Figma design system with components & auto-layout",
      "User research, competitor benchmarking & UX wireframing",
      "Interactive clickable prototypes for user testing",
      "Developer handoff documentation & export-ready assets",
      "2 comprehensive rounds of design feedback & revisions",
    ],
    tools: ["Figma", "Design Tokens", "Wireframing", "User Research", "Adobe Suite"],
    idealFor: "Founders needing clickable prototypes for investor pitches, or existing products needing an Awwwards-level visual overhaul.",
  },
  {
    id: "video",
    name: "Viral Video & Motion Reels",
    category: "Motion & Media",
    startingUSD: "$450",
    startingBDT: "৳50,000",
    timeline: "1 – 2 Weeks",
    deliverables: [
      "High-retention 9:16 short-form video reels & TikTok ad edits",
      "3D product motion graphics & animated logo bumpers",
      "Professional color grading, audio mastering & sound design",
      "Hook-focused pacing optimized for algorithm engagement",
      "Exported in 4K with raw master project files included",
    ],
    tools: ["Premiere Pro", "After Effects", "Cinema 4D", "DaVinci Resolve"],
    idealFor: "D2C brands, creators, and corporate marketing teams wanting high-converting reels that capture attention instantly.",
  },
  {
    id: "marketing",
    name: "Performance Marketing & Funnel Ads",
    category: "Growth & Ads",
    startingUSD: "$550 / mo",
    startingBDT: "৳65,000 / mo",
    timeline: "Monthly Retainer",
    deliverables: [
      "Meta Business Manager & Google Ads PPC campaign architecture",
      "High-converting ad copywriting & creative variations",
      "Landing page conversion rate optimization (CRO) audits",
      "Weekly performance reports & real-time ROAS dashboards",
      "A/B split testing of audiences, ad formats & creatives",
    ],
    tools: ["Meta Ads", "Google Ads", "GA4", "Klaviyo", "Looker Studio"],
    idealFor: "E-commerce and service businesses looking for data-driven customer acquisition with measurable ROI.",
  },
];

export function EstimatorSection() {
  const [activeId, setActiveId] = useState<string>("software");
  const activeDiscipline = DISCIPLINES.find((d) => d.id === activeId) || DISCIPLINES[0];

  return (
    <section className="section-light py-20 sm:py-24 border-b border-[#E2E8F0] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="arshio-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Transparent Scope & Investment Guide
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#0F172A]">
            Clear, Predictable <span className="text-[#0F766E]">Investment.</span>
          </h2>
          <p className="mt-4 text-[#475569] text-base leading-relaxed">
            No confusing multipliers, hourly bloat, or guesswork. Select a discipline below to view typical project scope, timeline, and starting rates.
          </p>
        </div>

        {/* Discipline Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {DISCIPLINES.map((d) => {
            const isActive = d.id === activeId;
            return (
              <button
                key={d.id}
                onClick={() => setActiveId(d.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
                  isActive
                    ? "bg-[#0D9488] text-white shadow-sm"
                    : "bg-white text-[#475569] hover:text-[#0F172A] border border-[#E2E8F0] hover:border-[#0D9488]/40"
                }`}
              >
                {d.name}
              </button>
            );
          })}
        </div>

        {/* Focal Scope & Investment Card */}
        <div className="arshio-card p-6 sm:p-8 lg:p-12 shadow-sm mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="arshio-badge text-xs font-mono font-bold px-3 py-1 rounded-md">
                  {activeDiscipline.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#475569] font-mono">
                  <Clock className="w-3.5 h-3.5 text-[#0F766E]" /> {activeDiscipline.timeline}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
                {activeDiscipline.name}
              </h3>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {activeDiscipline.idealFor}
              </p>

              <div className="space-y-3 pt-2">
                <div className="text-xs font-bold text-[#0F766E] uppercase tracking-wider">
                  Guaranteed Scope & Deliverables:
                </div>
                <div className="space-y-2.5">
                  {activeDiscipline.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-[#0F172A]">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-[#0D9488]/10 border border-[#0D9488]/30 flex items-center justify-center shrink-0 p-0.5">
                        <Check className="w-3 h-3 text-[#0F766E] stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2E8F0]">
                <div className="text-xs font-bold text-[#475569] uppercase tracking-wider mb-2">
                  Primary Tech Stack:
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeDiscipline.tools.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono bg-[#F1F5F9] text-[#0F172A] px-2.5 py-1 rounded-md border border-[#E2E8F0]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Pricing Box */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 space-y-6">
              <div className="space-y-4">
                <div className="text-xs font-mono uppercase tracking-wider text-[#475569]">
                  Typical Project Investment
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#0F766E]">
                    {activeDiscipline.startingUSD}
                  </div>
                  <div className="text-sm font-mono text-[#475569] mt-1">
                    or {activeDiscipline.startingBDT}
                  </div>
                </div>
                <div className="text-xs text-[#475569] leading-relaxed border-t border-[#E2E8F0] pt-4">
                  Final fee is locked based on your confirmed scope document before any work begins. Zero surprise invoices.
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-[#E2E8F0]">
                {[
                  "100% Commercial IP & Code Ownership",
                  "Fixed milestone delivery timeline",
                  "Weekly staging demo & Slack channel",
                  "30-day post-launch warranty",
                ].map((g) => (
                  <div key={g} className="flex items-center gap-2 text-xs text-[#0F172A]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                    <span>{g}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-2">
                <Link
                  to="/contact"
                  className="arshio-btn-primary w-full py-3.5 px-6 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
                >
                  Request Scoped Proposal <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/pricing"
                  className="w-full inline-flex items-center justify-center gap-2 text-xs font-semibold text-[#475569] hover:text-[#0F766E] py-2 transition-colors"
                >
                  Compare All Pricing Models &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Engagement Models Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="arshio-card p-6 space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#0D9488]/10 border border-[#0D9488]/25 flex items-center justify-center text-[#0F766E]">
              <Layers className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-[#0F172A]">Fixed-Scope Milestone Project</h4>
            <p className="text-xs text-[#475569] leading-relaxed">
              Clear deliverables, fixed fee, and rigid deadlines for ERP systems, web stores, and mobile apps.
            </p>
          </div>

          <div className="arshio-card p-6 space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#0D9488]/10 border border-[#0D9488]/25 flex items-center justify-center text-[#0F766E]">
              <Users className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-[#0F172A]">Dedicated Team Capacity</h4>
            <p className="text-xs text-[#475569] leading-relaxed">
              Monthly agile sprints with dedicated senior developers and designers embedded into your organization.
            </p>
          </div>

          <div className="arshio-card p-6 space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#0D9488]/10 border border-[#0D9488]/25 flex items-center justify-center text-[#0F766E]">
              <Zap className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-[#0F172A]">Growth & Performance Retainer</h4>
            <p className="text-xs text-[#475569] leading-relaxed">
              Ongoing viral motion reels, ad creative variations, and conversion-focused marketing campaigns.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
