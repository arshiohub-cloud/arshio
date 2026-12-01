import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Compass,
  Factory,
  Globe,
  Palette,
  Scissors,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import { useFadeIn } from "@/hooks/use-fade-in";

const INDUSTRIES = [
  {
    icon: ShoppingBag,
    sector: "Retail & E-commerce",
    challenge: "High DM inquiry volume paired with disconnected online and counter sales.",
    fit: "WhatsApp & Messenger AI + E-commerce + POS",
    to: "/products/ecommerce-pos" as const,
  },
  {
    icon: Scissors,
    sector: "Parlours, Salons & Clinics",
    challenge: "Missed appointment requests, staff scheduling friction, and manual billing.",
    fit: "AI Appointment Assistant + Parlour Management",
    to: "/products/parlour-management" as const,
  },
  {
    icon: Building2,
    sector: "Real Estate & Developers",
    challenge: "Unqualified property inquiries, installment follow-ups, and unit status tracking.",
    fit: "AI Lead Qualification + Real Estate ERP",
    to: "/products/real-estate-erp" as const,
  },
  {
    icon: Factory,
    sector: "Manufacturing & Distribution",
    challenge: "Manual material tracking, production stage updates, and repetitive task handoffs.",
    fit: "Workflow Automation + Manufacturing ERP",
    to: "/products/manufacturing-erp" as const,
  },
  {
    icon: Briefcase,
    sector: "Service & B2B Businesses",
    challenge: "Slow response times and manual lead sorting across email, forms, and chat.",
    fit: "AI Lead & Workflow Automation",
    to: "/ai-lead-automation" as const,
  },
];

const SUPPORTING_SERVICES = [
  {
    icon: Globe,
    title: "Custom Web & Portal Development",
    desc: "Tailored web applications, client portals, and landing pages engineered for speed.",
  },
  {
    icon: Palette,
    title: "UI/UX & Product Design",
    desc: "Clean interfaces, design systems, and clickable prototypes before engineering begins.",
  },
  {
    icon: TrendingUp,
    title: "Digital Growth & Lead Funnels",
    desc: "Conversion-focused landing flows and campaign setup to feed your AI lead pipeline.",
  },
];

export function WhoWeHelpSection() {
  const ref = useFadeIn<HTMLDivElement>();

  return (
    <section
      id="who-we-help"
      className="relative py-20 sm:py-28 bg-transparent border-b border-white/5 overflow-hidden"
    >
      <div ref={ref} className="fade-up relative max-w-7xl mx-auto px-4 sm:px-6">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#27e2c4]/30 bg-[#27e2c4]/10 text-[#27e2c4] text-xs font-semibold uppercase tracking-wider mb-4 font-mono">
              <Compass className="w-3.5 h-3.5" /> WHO WE HELP
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Built for Growing{" "}
              <span className="bg-gradient-to-r from-[#27e2c4] via-[#5eead4] to-[#38bdf8] bg-clip-text text-transparent">
                SMEs &amp; Operators.
              </span>
            </h2>
            <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              Match your industry bottleneck with practical AI automation or a dedicated software system.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#27e2c4] hover:text-[#5eead4] shrink-0 transition-colors"
          >
            <span>Discuss Your Sector</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </header>

        {/* Industry-Fit Matrix (varied row layout instead of another 3-card grid) */}
        <div className="rounded-3xl bg-[#0b132b]/90 border border-slate-800/80 divide-y divide-slate-800/80 overflow-hidden shadow-xl">
          {INDUSTRIES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.sector}
                className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center hover:bg-white/[0.02] transition-colors"
              >
                <div className="lg:col-span-4 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#27e2c4]/10 border border-[#27e2c4]/30 flex items-center justify-center text-[#27e2c4] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white">{item.sector}</h3>
                </div>

                <p className="lg:col-span-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.challenge}
                </p>

                <div className="lg:col-span-4 flex items-center justify-between lg:justify-end gap-3 flex-wrap">
                  <span className="text-xs font-mono text-[#27e2c4] bg-[#27e2c4]/10 border border-[#27e2c4]/25 px-3 py-1.5 rounded-lg">
                    {item.fit}
                  </span>
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1 text-xs font-bold text-white hover:text-[#27e2c4] transition-colors"
                  >
                    <span>View</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Supporting Digital Services Strip */}
        <div className="mt-10 rounded-2xl bg-[#070d1e]/90 border border-slate-800/80 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Supporting Digital Capabilities
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
                Websites, Design &amp; Growth Support When Needed
              </h3>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#27e2c4] hover:text-[#5eead4] transition-colors shrink-0"
            >
              <span>All Digital Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SUPPORTING_SERVICES.map((srv) => {
              const Icon = srv.icon;
              return (
                <div key={srv.title} className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#27e2c4] shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{srv.title}</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{srv.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
