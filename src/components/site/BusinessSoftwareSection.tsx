import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Check,
  ExternalLink,
  Factory,
  Layers,
  RefreshCw,
  Scissors,
  ShoppingBag,
} from "lucide-react";
import { usePublishedProducts } from "@/lib/products-cms";
import { useFadeIn } from "@/hooks/use-fade-in";

const PRODUCT_ICONS: Record<string, typeof ShoppingBag> = {
  "ecommerce-pos": ShoppingBag,
  "parlour-management": Scissors,
  "real-estate-erp": Building2,
  "manufacturing-erp": Factory,
};

export function BusinessSoftwareSection() {
  const { products, loading, error, reload } = usePublishedProducts();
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
            <Layers className="w-3.5 h-3.5" /> 4 INDEPENDENT BUSINESS PLATFORMS
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Dedicated Business Software.{" "}
            <span className="bg-gradient-to-r from-[#27e2c4] via-[#5eead4] to-[#38bdf8] bg-clip-text text-transparent">
              Built for Your Industry.
            </span>
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
            Four standalone software products—each independently architected for its own sector with no forced bundle or shared database. Adopt only the system your operation needs.
          </p>
        </header>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-72 rounded-3xl bg-[#0b132b]/80 border border-slate-800/80 animate-pulse p-6 sm:p-8"
              />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-3xl bg-[#0b132b]/90 border border-rose-500/30 p-8 text-center space-y-4">
            <div className="w-11 h-11 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 mx-auto">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-white">Unable to Load Business Software Catalog</h3>
            <p className="text-sm text-slate-300 max-w-lg mx-auto">
              Could not fetch published products from the shared CMS ({error}).
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => void reload()}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-950 bg-[#27e2c4] hover:bg-[#1fd6b9] px-5 py-2.5 rounded-xl transition-all cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" /> Retry
              </button>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 px-5 py-2.5 rounded-xl transition-colors"
              >
                Contact Arshio
              </Link>
            </div>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-3xl bg-[#0b132b]/80 border border-slate-800/80 p-8 text-center space-y-3">
            <p className="text-sm text-slate-300">
              No business software products are currently published.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#27e2c4] hover:underline"
            >
              Contact Arshio for Software Inquiries <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {products.map((product) => {
              const Icon = PRODUCT_ICONS[product.slug] || Layers;
              const demoHref = product.demo_url?.trim();
              const liveHref = product.live_url?.trim();
              const hasValidDemo = Boolean(demoHref && /^https?:\/\//i.test(demoHref));
              const hasValidLive = Boolean(liveHref && /^https?:\/\//i.test(liveHref));

              const audienceText =
                product.target_audience?.[0] || product.positioning || product.tagline;

              return (
                <div
                  key={product.slug}
                  className="group relative overflow-hidden rounded-3xl bg-[#0b132b] border border-slate-800/80 transition-all duration-300 hover:border-[#27e2c4]/40 hover:-translate-y-1 shadow-xl flex flex-col justify-between p-6 sm:p-8"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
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
                    <div className="mt-1.5 text-xs font-mono text-[#27e2c4]/90">
                      For: {audienceText}
                    </div>
                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                      {product.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {product.features.slice(0, 3).map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm text-slate-200">
                          <span className="mt-0.5 w-4 h-4 rounded-full bg-[#27e2c4]/15 border border-[#27e2c4]/40 flex items-center justify-center shrink-0 p-0.5">
                            <Check className="w-3 h-3 text-[#27e2c4] stroke-[3]" />
                          </span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
                    <Link
                      to="/products/$slug"
                      params={{ slug: product.slug }}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-950 bg-[#27e2c4] hover:bg-[#1fd6b9] px-5 py-2.5 rounded-xl shadow-[0_4px_20px_rgba(39,226,196,0.2)] transition-all"
                    >
                      <span>Explore Product</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    {hasValidDemo ? (
                      <a
                        href={demoHref!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#27e2c4]/40 px-4 py-2.5 rounded-xl transition-colors"
                      >
                        <span>View Demo</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#27e2c4]" />
                      </a>
                    ) : (
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#27e2c4]/40 px-4 py-2.5 rounded-xl transition-colors"
                      >
                        <span>Request Demo</span>
                      </Link>
                    )}

                    {hasValidLive && (
                      <a
                        href={liveHref!}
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
        )}
      </div>
    </section>
  );
}
