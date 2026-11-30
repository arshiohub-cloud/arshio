import { useState } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useSiteSettings } from "@/lib/cms-store";

const FEATURED_WORKS = [
  {
    id: "omni-ecommerce-web",
    tabLabel: "Omni E-Commerce",
    client: "Omni Apparel Global",
    discipline: "Headless E-Commerce & Web Platform",
    title: "Sub-Second Global Luxury Storefront",
    description:
      "Engineered an ultra-fast Next.js 15 headless architecture with server-side rendering, instant cart slide-over, and multi-currency edge routing.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85",
    metricValue: "+210%",
    metricLabel: "Checkout Conversion Lift",
    secondaryMetric: "0.58s Page Load",
  },
  {
    id: "fitpulse-fitness-app",
    tabLabel: "FitPulse Mobile",
    client: "FitPulse Health Tech",
    discipline: "iOS & Android Mobile App",
    title: "Live Workout Companion & Biometrics",
    description:
      "Crafted a cross-platform mobile suite featuring real-time Bluetooth heart rate telemetry, customizable training regimes, and 60fps gesture physics.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1400&q=85",
    metricValue: "85K+",
    metricLabel: "App Store Downloads",
    secondaryMetric: "4.9 ★ Rating",
  },
  {
    id: "apex-enterprise-erp",
    tabLabel: "Apex Cloud ERP",
    client: "Apex Global Logistics",
    discipline: "Custom Software & Cloud ERP",
    title: "Multi-Warehouse Inventory & Dispatch Engine",
    description:
      "Replaced disjointed legacy systems with an automated cloud ERP synchronizing 4 regional hubs, barcode scanning, and instant P&L accounting.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85",
    metricValue: "-68%",
    metricLabel: "Operational Lag Reduced",
    secondaryMetric: "99.9% Inventory Accuracy",
  },
  {
    id: "hyper-glow-viral-reels",
    tabLabel: "HyperGlow Motion",
    client: "HyperGlow Beverage Co.",
    discipline: "3D Motion & Social Campaign",
    title: "Scroll-Stopping Viral Social Reels",
    description:
      "Storyboarded, modeled, and directed 12 high-energy 3D product motion commercials engineered specifically for Gen-Z TikTok and Reels funnels.",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1400&q=85",
    metricValue: "4.2M+",
    metricLabel: "Organic Video Views",
    secondaryMetric: "4.5x Campaign ROAS",
  },
];

const TRUSTED_CLIENTS = [
  { name: "Omni Apparel Global", sector: "E-Commerce" },
  { name: "Apex Supply Chain", sector: "Logistics ERP" },
  { name: "FitPulse Health", sector: "Mobile App" },
  { name: "HyperGlow Beverage", sector: "3D Motion" },
  { name: "MedFlow Clinics", sector: "HealthTech" },
  { name: "CloudScale Tech", sector: "Infrastructure" },
  { name: "Nexus Analytics", sector: "B2B SaaS" },
  { name: "ScribeFlow AI", sector: "AI Workflow" },
  { name: "VitalSync Telehealth", sector: "Health OS" },
  { name: "Kestrel Capital", sector: "FinTech" },
];

export function Hero() {
  const [settings] = useSiteSettings();
  const hero = settings.hero;
  const prefersReduced = useReducedMotion();

  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const activeProject = FEATURED_WORKS[activeProjectIdx];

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
              {hero.badge || "SENIOR FULL-CYCLE DIGITAL STUDIO"}
            </span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-3xl sm:text-5xl lg:text-7xl font-extrabold leading-[1.08] text-[#F8FAFC] max-w-5xl mx-auto font-display"
        >
          {hero.title} <br className="hidden sm:inline" />
          <span className="text-[#2DD4BF]">{hero.titleAccent}</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-6 text-base sm:text-xl text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed"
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
            to={(hero.primaryBtnLink as any) || "/contact"}
            className="arshio-btn-primary w-full sm:w-auto px-7 py-3.5 text-sm sm:text-[15px] font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#091124]"
          >
            <span>{hero.primaryBtnText || "Start Your Project"}</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </Link>

          <Link
            to={(hero.secondaryBtnLink as any) || "/portfolio"}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm sm:text-[15px] font-semibold text-[#F8FAFC] bg-[#111C38] hover:bg-[#111C38]/80 border border-[#1E293B] hover:border-[#2DD4BF]/40 px-7 py-3.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
          >
            <span>{hero.secondaryBtnText || "Explore Case Studies"}</span>
          </Link>
        </motion.div>

        {/* Flagship Work Showcase */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 sm:mt-16 max-w-5xl mx-auto"
        >
          <div className="relative rounded-2xl bg-[#111C38] border border-[#1E293B] shadow-2xl overflow-hidden text-left">
            {/* Showcase Stage Header */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-[#091124] border-b border-[#1E293B] flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#1E293B] inline-block" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#1E293B] inline-block" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#1E293B] inline-block" />
                <span className="ml-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#CBD5E1] hidden sm:inline">
                  Featured Case Studies
                </span>
              </div>

              {/* Project Tabs */}
              <div className="flex flex-wrap items-center gap-1.5 py-1">
                {FEATURED_WORKS.map((work, idx) => {
                  const isActive = activeProjectIdx === idx;
                  return (
                    <button
                      key={work.id}
                      onClick={() => setActiveProjectIdx(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] ${
                        isActive
                          ? "bg-[#2DD4BF] text-[#091124]"
                          : "text-[#CBD5E1] hover:text-[#F8FAFC] hover:bg-[#111C38]"
                      }`}
                    >
                      {work.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Stage Display */}
            <div className="relative min-h-[420px] sm:min-h-0 sm:aspect-[21/10] lg:aspect-[2.2/1] overflow-hidden group">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={prefersReduced ? undefined : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0"
                >
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091124] via-[#091124]/65 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#091124]/85 via-transparent to-transparent hidden sm:block" />

                  <div className="absolute inset-0 p-5 sm:p-8 flex flex-col justify-end">
                    <div className="max-w-2xl">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className="text-[11px] font-mono uppercase font-bold text-[#2DD4BF] bg-[#091124]/90 px-2.5 py-1 rounded-md border border-[#2DD4BF]/30">
                          {activeProject.client}
                        </span>
                        <span className="text-xs text-[#CBD5E1] font-mono hidden sm:inline">
                          • {activeProject.discipline}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-3xl font-bold text-[#F8FAFC] font-display leading-snug">
                        {activeProject.title}
                      </h3>

                      <p className="mt-2 text-xs sm:text-sm text-[#CBD5E1] line-clamp-2 max-w-xl leading-relaxed hidden sm:block">
                        {activeProject.description}
                      </p>

                      <div className="mt-4 flex items-center gap-3 sm:gap-4 flex-wrap">
                        <div className="inline-flex items-center gap-2 bg-[#091124]/95 border border-[#1E293B] px-3.5 py-2 rounded-xl">
                          <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                          <div className="text-left">
                            <span className="text-sm sm:text-base font-bold text-[#2DD4BF] font-display">
                              {activeProject.metricValue}
                            </span>
                            <span className="text-[11px] text-[#CBD5E1] ml-1.5 uppercase font-mono">
                              {activeProject.metricLabel}
                            </span>
                          </div>
                        </div>

                        <span className="text-xs font-mono text-[#CBD5E1] bg-[#091124]/80 px-3 py-2 rounded-xl border border-[#1E293B] hidden md:inline-block">
                          {activeProject.secondaryMetric}
                        </span>

                        <Link
                          to="/portfolio"
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F8FAFC] hover:text-[#2DD4BF] bg-[#111C38]/90 px-3.5 py-2 rounded-xl border border-[#1E293B] transition-colors"
                        >
                          <span>Explore Case Study</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Client Brand Marquee & Outcomes */}
        <div className="mt-16 pt-10 border-t border-[#1E293B]">
          <p className="text-center text-xs font-mono uppercase tracking-[0.2em] text-[#CBD5E1] mb-6">
            Trusted by fast-growing startups & visionary brands
          </p>

          <div className="relative w-full overflow-hidden py-2 mb-10">
            <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-[#091124] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-[#091124] to-transparent z-10 pointer-events-none" />

            <div className="flex animate-marquee gap-4 items-center">
              {[...TRUSTED_CLIENTS, ...TRUSTED_CLIENTS].map((client, idx) => (
                <div
                  key={`${client.name}-${idx}`}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#111C38] border border-[#1E293B] shrink-0"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2DD4BF]" />
                  <span className="text-xs sm:text-sm font-semibold text-[#F8FAFC] font-display whitespace-nowrap">
                    {client.name}
                  </span>
                  <span className="text-[10px] font-mono text-[#CBD5E1] bg-[#091124] px-2 py-0.5 rounded uppercase border border-[#1E293B]">
                    {client.sector}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 4-Card Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
            <div className="arshio-card p-4 sm:p-5 text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#F8FAFC] font-display">$14M+</div>
              <div className="text-[11px] font-mono text-[#CBD5E1] uppercase mt-1 tracking-wider">Client GMV Driven</div>
            </div>
            <div className="arshio-card p-4 sm:p-5 text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#2DD4BF] font-display">50+</div>
              <div className="text-[11px] font-mono text-[#CBD5E1] uppercase mt-1 tracking-wider">Products Shipped</div>
            </div>
            <div className="arshio-card p-4 sm:p-5 text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#06B6D4] font-display">4.9 / 5.0</div>
              <div className="text-[11px] font-mono text-[#CBD5E1] uppercase mt-1 tracking-wider">Average Rating</div>
            </div>
            <div className="arshio-card p-4 sm:p-5 text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#2DD4BF] font-display">100%</div>
              <div className="text-[11px] font-mono text-[#CBD5E1] uppercase mt-1 tracking-wider">IP Ownership</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
