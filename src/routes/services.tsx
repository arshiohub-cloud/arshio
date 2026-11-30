import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { TopBar } from "@/components/site/TopBar";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { SERVICES } from "@/data/services";
import { EstimatorBannerCTA } from "@/components/site/EstimatorBannerCTA";
import { ContactForm } from "@/components/site/ContactForm";
import { AmbientBackground } from "@/components/site/AmbientBackground";
import { ArrowRight, Check, Sparkles, ShieldCheck, Layers, FileCode, Clock } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const SERVICE_TECH_STACK: { [key: string]: string[] } = {
  "custom-software-erp-crm": ["Node.js", "Python", "PostgreSQL", "Docker", "AWS / Cloud", "REST / GraphQL APIs"],
  "web-development": ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Shopify", "Vercel"],
  "mobile-app-development": ["React Native", "Flutter", "iOS App Store", "Google Play", "Firebase"],
  "ui-ux-graphic-design": ["Figma", "Design Systems", "Wireframing", "User Research", "Adobe Suite"],
  "video-editing-motion": ["Adobe Premiere Pro", "After Effects", "Cinema 4D", "4K Mastering", "DaVinci Resolve"],
  "digital-marketing-growth": ["Meta Business Manager", "Google Ads PPC", "SEO & GEO", "Klaviyo", "GA4 Analytics"],
};

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Services — Custom Software, ERP/CRM, Web & Mobile Apps | Arshio" },
      { name: "description", content: "Explore Arshio's 6 core service pillars: Custom ERP/CRM Software, Web Development, Mobile Apps, UI/UX Design, Motion Video Editing, and Digital Marketing." },
      { property: "og:title", content: "Core Services — Arshio Digital Agency" },
      { property: "og:description", content: "Custom ERP/CRM, Web Dev, Mobile Apps, UI/UX, Video Reels, Digital Marketing." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const prefersReduced = useReducedMotion();

  const handleFilterSelect = (slug: string, e: React.MouseEvent<HTMLButtonElement>) => {
    setActiveCategory(slug);
    e.currentTarget.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  const filteredServices = SERVICES.filter(
    (s) => activeCategory === "all" || s.slug === activeCategory
  );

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
              <Sparkles className="w-3.5 h-3.5" /> Full-Spectrum Digital Capabilities
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-[#F8FAFC] leading-tight">
              Six Specialized Pillars Built to <br />
              <span className="text-[#2DD4BF]">Accelerate Your Business.</span>
            </h1>
            <p className="mt-5 text-[#CBD5E1] text-lg max-w-2xl mx-auto leading-relaxed">
              From bespoke ERP & CRM platforms to pixel-perfect UI/UX, viral video reels, full-stack code, and ROI-driven marketing campaigns.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/pricing"
                className="arshio-btn-primary px-7 py-3.5 text-sm font-bold"
              >
                View Pricing & Tiers <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-[#F8FAFC] bg-[#111C38] hover:bg-[#111C38]/80 border border-[#1E293B] hover:border-[#2DD4BF]/40 transition-colors"
              >
                Book Discovery Call
              </Link>
            </div>
          </div>
        </section>

        {/* Sticky Light Filter Bar */}
        <div className="sticky top-20 z-40 bg-[#070d1e]/95 backdrop-blur-md border-b border-white/10 py-3.5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
            <div className="flex items-center lg:flex-wrap lg:justify-center gap-2 overflow-x-auto scrollbar-none py-1 -mx-4 px-4 sm:mx-0 sm:px-0">
              <button
                onClick={(e) => handleFilterSelect("all", e)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors shrink-0 cursor-pointer ${
                  activeCategory === "all"
                    ? "bg-[#27e2c4] text-[#070d1e] shadow-xs"
                    : "text-[#CBD5E1] hover:text-[#F8FAFC] bg-[#0b132b]/85 border border-white/10 hover:border-[#27e2c4]/40"
                }`}
              >
                All Pillars ({SERVICES.length})
              </button>

              {SERVICES.map((s, idx) => {
                const isActive = activeCategory === s.slug;
                return (
                  <button
                    key={s.slug}
                    onClick={(e) => handleFilterSelect(s.slug, e)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-[#27e2c4] text-[#070d1e] shadow-xs"
                        : "text-[#CBD5E1] hover:text-[#F8FAFC] bg-[#0b132b]/85 border border-white/10 hover:border-[#27e2c4]/40"
                    }`}
                  >
                    0{idx + 1}. {s.title}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Light Service Pillars Breakdown */}
        <section className="section-light py-16 sm:py-24 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <motion.div layout={!prefersReduced} className="space-y-12 min-h-[500px]">
              <AnimatePresence mode="popLayout">
                {filteredServices.map((s) => {
                  const idx = SERVICES.findIndex((item) => item.slug === s.slug);
                  const tools = SERVICE_TECH_STACK[s.slug] || [];

                  return (
                    <motion.div
                      key={s.slug}
                      layout={!prefersReduced}
                      initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                      transition={{ duration: 0.25 }}
                      id={s.slug}
                      className="arshio-card p-6 sm:p-8 lg:p-12 shadow-sm group scroll-mt-36"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-7 space-y-6">
                          <div className="flex items-center gap-3 flex-wrap">
                            <span className="arshio-badge text-xs font-mono font-bold px-3 py-1 rounded-md">
                              Pillar 0{idx + 1}
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {s.tags.map((t) => (
                                <span
                                  key={t}
                                  className="text-[11px] uppercase font-semibold text-[#CBD5E1] bg-[#0b132b] px-2.5 py-1 rounded-md border border-white/10"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>

                          <h2 className="text-2xl sm:text-4xl font-bold text-[#F8FAFC] group-hover:text-[#27e2c4] transition-colors">
                            {s.title}
                          </h2>

                          <p className="text-[#CBD5E1] text-base leading-relaxed">
                            {s.desc}
                          </p>

                          <div className="space-y-3 pt-2">
                            <div className="text-xs font-bold text-[#27e2c4] uppercase tracking-wider">
                              Key Deliverables & Capabilities:
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {s.bullets.map((b) => (
                                <div key={b} className="flex items-start gap-2.5 text-sm text-[#F8FAFC]">
                                  <span className="mt-0.5 w-4 h-4 rounded-full bg-[#27e2c4]/10 border border-[#27e2c4]/30 flex items-center justify-center shrink-0 p-0.5">
                                    <Check className="w-3 h-3 text-[#27e2c4] stroke-[3]" />
                                  </span>
                                  <span>{b}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="pt-4 border-t border-white/10">
                            <div className="text-xs font-bold text-[#CBD5E1] uppercase tracking-wider mb-2.5">
                              Tools & Tech Stack Used:
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {tools.map((tool) => (
                                <span
                                  key={tool}
                                  className="text-xs font-semibold bg-[#0b132b] text-[#F8FAFC] px-3 py-1.5 rounded-lg border border-white/10"
                                >
                                  {tool}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="pt-4">
                            <Link
                              to="/contact"
                              className="arshio-btn-primary px-6 py-3 text-sm font-bold"
                            >
                              Start {s.title} Project <ArrowRight className="w-4 h-4" />
                            </Link>
                          </div>
                        </div>

                        <div className="lg:col-span-5 flex justify-center">
                          <div className="w-full bg-[#070d1e] rounded-2xl border border-white/10 p-7 space-y-6">
                            <div className="flex items-center gap-4">
                              <div className="w-14 h-14 rounded-xl bg-[#27e2c4]/10 border border-[#27e2c4]/25 flex items-center justify-center text-[#27e2c4] shrink-0">
                                <s.Icon className="w-7 h-7" />
                              </div>
                              <div>
                                <div className="text-lg font-bold text-[#F8FAFC]">{s.title}</div>
                                <div className="text-xs font-semibold text-[#27e2c4]">Guaranteed Scope & SLA</div>
                              </div>
                            </div>

                            <div className="space-y-3 pt-4 border-t border-white/10">
                              {[
                                { icon: ShieldCheck, title: "100% IP Ownership", detail: "Full copyright & source asset transfer" },
                                { icon: FileCode, title: "Clean Documentation", detail: "Comprehensive handoff & code docs" },
                                { icon: Clock, title: "1-3 Week Agile Sprints", detail: "Weekly staging demos & Slack updates" },
                                { icon: Layers, title: "2 Rounds of Revisions", detail: "Quality assurance guaranteed" },
                              ].map((g, i) => (
                                <div key={i} className="flex items-start gap-3">
                                  <g.icon className="w-4 h-4 text-[#27e2c4] shrink-0 mt-1" />
                                  <div>
                                    <div className="text-xs font-bold text-[#F8FAFC]">{g.title}</div>
                                    <div className="text-xs text-[#CBD5E1]">{g.detail}</div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        <EstimatorBannerCTA />
        <ContactForm />
      </main>

      <Footer />
    </div>
  );
}
