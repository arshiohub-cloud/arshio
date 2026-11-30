import { ArrowRight, Check, Sparkles } from "lucide-react";
import { SERVICES } from "@/data/services";
import { Link } from "@tanstack/react-router";
import { useSiteSettings } from "@/lib/cms-store";

export function Services() {
  const [settings] = useSiteSettings();
  const sec = settings.servicesSection;

  return (
    <section
      id="services"
      className="section-light relative py-20 sm:py-24 border-b border-white/10 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <header className="max-w-3xl mb-12 sm:mb-16">
          <div className="arshio-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 font-mono">
            <Sparkles className="w-3.5 h-3.5" /> {sec.badge || "Six Specialized Capabilities"}
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#F8FAFC] leading-tight">
            {sec.title || "High-Impact Engineering & Creative Services"}{" "}
            <span className="text-[#27e2c4]">
              {sec.titleAccent || "Under One Roof."}
            </span>
          </h2>
          <p className="mt-4 text-[#CBD5E1] text-base leading-relaxed max-w-2xl">
            {sec.subtitle ||
              "From initial system architecture and Figma prototypes to scalable cloud deployment and algorithm-optimized video reels."}
          </p>
        </header>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <BentoServiceCard key={s.slug} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BentoServiceCard({
  Icon,
  title,
  desc,
  bullets,
  tags,
  index,
}: (typeof SERVICES)[number] & { index: number }) {
  const num = String(index + 1).padStart(2, "0");

  const isLargeERP = index === 0;
  const isWideMarketing = index === 5;

  const colSpanClass = isLargeERP
    ? "lg:col-span-2"
    : isWideMarketing
      ? "lg:col-span-3 md:col-span-2"
      : "lg:col-span-1";

  return (
    <Link
      to="/services"
      className={`arshio-card group relative overflow-hidden shadow-sm hover:shadow-md flex flex-col justify-between ${colSpanClass}`}
    >
      <div className="relative p-6 sm:p-8 flex-1 flex flex-col justify-between">
        <div>
          {/* Header Row */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-[#27e2c4]/10 border border-[#27e2c4]/25 flex items-center justify-center text-[#27e2c4]">
              <Icon size={24} />
            </div>

            <div className="flex items-center gap-2">
              {isLargeERP && (
                <span className="hidden sm:inline-block text-[11px] font-mono font-semibold uppercase tracking-wider text-[#27e2c4] bg-[#27e2c4]/10 border border-[#27e2c4]/25 px-2.5 py-0.5 rounded-full">
                  Flagship Enterprise Architecture
                </span>
              )}
              {isWideMarketing && (
                <span className="hidden sm:inline-block text-[11px] font-mono font-semibold uppercase tracking-wider text-[#27e2c4] bg-[#27e2c4]/10 border border-[#27e2c4]/25 px-2.5 py-0.5 rounded-full">
                  Full-Funnel Growth
                </span>
              )}
              <span className="tabular-nums text-xs font-mono font-bold tracking-widest text-[#27e2c4]">
                {num} / 06
              </span>
            </div>
          </div>

          {/* Title & Description */}
          <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] group-hover:text-[#27e2c4] transition-colors">
            {title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">{desc}</p>

          {/* Deliverables List */}
          <ul
            className={`mt-6 space-y-2.5 ${
              isLargeERP || isWideMarketing
                ? "grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 space-y-0"
                : ""
            }`}
          >
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F8FAFC]">
                <span className="mt-0.5 flex items-center justify-center rounded-full bg-[#27e2c4]/10 border border-[#27e2c4]/30 p-0.5 shrink-0">
                  <Check size={11} className="text-[#27e2c4]" strokeWidth={3} />
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer Tags & Link */}
        <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between gap-3 flex-wrap">
          <div className="flex flex-wrap gap-1.5">
            {tags.map((t) => (
              <span
                key={t}
                className="text-[11px] font-mono font-medium uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#0b132b] text-[#CBD5E1] border border-white/10"
              >
                {t}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#27e2c4] group-hover:text-[#27e2c4] group-hover:translate-x-1 transition-all ml-auto">
            Explore Capabilities <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </Link>
  );
}
