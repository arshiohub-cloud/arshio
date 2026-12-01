import { Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Check, ExternalLink, Factory, Layers, Scissors, ShoppingBag } from "lucide-react";
import { useSiteSettings } from "@/lib/cms-store";
import { useFadeIn } from "@/hooks/use-fade-in";

const PRODUCT_ICONS: Record<string, typeof ShoppingBag> = {
  "ecommerce-pos": ShoppingBag,
  "parlour-management": Scissors,
  "real-estate-erp": Building2,
  "manufacturing-erp": Factory,
};

export function BusinessSoftwareSection() {
  const [settings] = useSiteSettings();
  const products = settings.businessProducts
    .filter((p) => p.published !== false)
    .sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
  const ref = useFadeIn<HTMLDivElement>();

  return (
    <section
      id="business-software"
      className="relative py-20 sm:py-28 bg-transparent border-b border-white/5 overflow-hidden"
    >
      {/* Subtle Cyan Ambient Glow */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-35 pointer-events-none"
        style={{
          background:
            "radial-gradient(900px 450px at 85% 15%, rgba(56,189,248,0.12), transparent 60%), radial-gradient(800px 400px at 10% 85%, rgba(39,226,196,0.1), transparent 60%)",
        }}
      />

      <div ref={ref} className="fade-up relative max-w-7xl mx-auto px-4 sm:px-6">
        <header className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#27e2c4]/30 bg-[#27e2c4]/10 text-[#27e2c4] text-xs font-semibold uppercase tracking-wider mb-4 font-mono">
            <Layers className="w-3.5 h-3.5" /> BUSINESS SOFTWARE
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Powerful Business Systems.{" "}
            <span className="bg-gradient-to-r from-[#27e2c4] via-[#5eead4] to-[#38bdf8] bg-clip-text text-transparent">
              Built for the Way You Work.
            </span>
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
            Explore purpose-built business software designed to simplify operations, improve visibility, and help businesses manage their daily work.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map((product) => {
            const Icon = PRODUCT_ICONS[product.id] || Layers;
            const demoHref = product.demo_url?.trim();
            const liveHref = product.live_url?.trim();
            const hasValidDemo = Boolean(demoHref && /^https?:\/\//i.test(demoHref));
            const hasValidLive = Boolean(liveHref && /^https?:\/\//i.test(liveHref));

            return (
              <div
                key={product.id}
                className="group relative overflow-hidden rounded-3xl bg-[#0b132b] border border-slate-800/80 transition-all duration-300 hover:border-[#27e2c4]/40 hover:-translate-y-1 shadow-xl flex flex-col justify-between p-6 sm:p-8"
              >
                <div>
                  {/* Honest Product Icon & Category Header */}
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div
                      className="flex items-center justify-center rounded-2xl transition-transform duration-500 group-hover:scale-110 shrink-0"
                      style={{
                        width: 52,
                        height: 52,
                        background: "rgba(39, 226, 196, 0.1)",
                        border: "1px solid rgba(39, 226, 196, 0.3)",
                        boxShadow: "0 0 25px rgba(39, 226, 196, 0.15)",
                      }}
                    >
                      <Icon size={24} color="#27e2c4" />
                    </div>
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#070d1e]/90 text-slate-300 border border-white/10">
                      {product.tagline}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#27e2c4] transition-colors">
                    {product.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    {product.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <span className="mt-0.5 w-4 h-4 rounded-full bg-[#27e2c4]/15 border border-[#27e2c4]/40 flex items-center justify-center shrink-0 p-0.5">
                          <Check className="w-3 h-3 text-[#27e2c4] stroke-[3]" />
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Product CTAs */}
                <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
                  <Link
                    to="/products/$slug"
                    params={{ slug: product.id }}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-950 bg-[#27e2c4] hover:bg-[#1fd6b9] px-5 py-2.5 rounded-xl shadow-[0_4px_20px_rgba(39,226,196,0.2)] transition-all"
                  >
                    <span>Explore Product</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  {hasValidDemo && (
                    <a
                      href={demoHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#27e2c4]/40 px-4 py-2.5 rounded-xl transition-colors"
                    >
                      <span>View Demo</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#27e2c4]" />
                    </a>
                  )}

                  {hasValidLive && (
                    <a
                      href={liveHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-[#27e2c4] px-3 py-2 transition-colors"
                    >
                      <span>Visit Live Product</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
