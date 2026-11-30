import { Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Globe, Megaphone, Target, TrendingUp } from "lucide-react";

const GROWTH_SERVICES = [
  {
    icon: Megaphone,
    title: "Paid Advertising",
    desc: "Targeted Meta and Google ad campaigns designed to drive qualified inquiries into your AI lead pipeline.",
  },
  {
    icon: Globe,
    title: "Search Engine Optimization (SEO)",
    desc: "Technical and content SEO so local and international buyers find your business organically.",
  },
  {
    icon: Target,
    title: "Lead Generation & CRO",
    desc: "Conversion-focused landing pages and inquiry funnels built to lower wasted ad spend.",
  },
  {
    icon: BarChart3,
    title: "Performance Marketing",
    desc: "Measurable campaign tracking and continuous optimization focused on real inquiry volume.",
  },
];

export function DigitalGrowthSection() {
  return (
    <section
      id="digital-growth"
      className="relative py-20 sm:py-24 border-b border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="arshio-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 font-mono">
              <TrendingUp className="w-3.5 h-3.5" /> Supporting Growth Services
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] leading-tight">
              Digital Growth That{" "}
              <span className="text-gradient">Feeds Your AI Pipeline.</span>
            </h2>
            <p className="mt-3 text-[#CBD5E1] text-base leading-relaxed">
              Need consistent traffic alongside your AI automation and software? We support your growth with focused marketing and conversion optimization.
            </p>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#27e2c4] hover:text-[#38bdf8] transition-colors shrink-0"
          >
            View All Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GROWTH_SERVICES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="glass-card p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#27e2c4]/10 border border-[#27e2c4]/30 flex items-center justify-center text-[#27e2c4] mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#F8FAFC] group-hover:text-[#27e2c4] transition-colors mb-2">{item.title}</h3>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
