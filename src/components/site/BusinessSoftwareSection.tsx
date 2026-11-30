import { Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Check, ExternalLink, Factory, Layers, Scissors, ShoppingBag } from "lucide-react";
import { useSiteSettings } from "@/lib/cms-store";

const PRODUCT_ICONS: Record<string, typeof ShoppingBag> = {
  "ecommerce-pos": ShoppingBag,
  "parlour-management": Scissors,
  "real-estate-erp": Building2,
  "manufacturing-erp": Factory,
};

export function BusinessSoftwareSection() {
  const [settings] = useSiteSettings();
  const products = settings.businessProducts;

  return (
    <section
      id="business-software"
      className="relative py-20 sm:py-24 border-b border-white/10 bg-[#091124]/60 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <header className="max-w-3xl mb-12 sm:mb-16">
          <div className="arshio-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 font-mono">
            <Layers className="w-3.5 h-3.5" /> Industry Business Software
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#F8FAFC] leading-tight">
            Independent Software Products{" "}
            <span className="text-gradient">Ready for Your Industry.</span>
          </h2>
          <p className="mt-4 text-[#CBD5E1] text-base leading-relaxed max-w-2xl">
            Explore our four standalone business management platforms—each maintained independently and ready to pair with your operations.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map((product) => {
            const Icon = PRODUCT_ICONS[product.id] || Layers;
            const demoHref = product.demoUrl?.trim();
            const liveHref = product.liveUrl?.trim();
            const hasExternalDemo = Boolean(demoHref && /^https?:\/\//i.test(demoHref));
            const hasExternalLive = Boolean(liveHref && /^https?:\/\//i.test(liveHref));

            return (
              <div
                key={product.id}
                className="glass-card p-6 sm:p-8 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#27e2c4]/10 border border-[#27e2c4]/30 flex items-center justify-center text-[#27e2c4] shrink-0 shadow-[0_0_20px_rgba(39,226,196,0.12)]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#070d1e]/80 text-[#CBD5E1] border border-white/10">
                      {product.tagline}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] group-hover:text-[#27e2c4] transition-colors">
                    {product.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                    {product.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-[#F8FAFC]">
                        <span className="mt-0.5 flex items-center justify-center rounded-full bg-[#27e2c4]/10 border border-[#27e2c4]/30 p-0.5 shrink-0">
                          <Check size={11} className="text-[#27e2c4]" strokeWidth={3} />
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
                  {hasExternalDemo ? (
                    <a
                      href={demoHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary px-5 py-2.5 text-xs sm:text-sm font-bold"
                    >
                      {product.ctaLabel || "View Live Demo"} <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <Link
                      to="/contact"
                      className="btn-primary px-5 py-2.5 text-xs sm:text-sm font-bold"
                    >
                      Request Product Demo <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}

                  {hasExternalLive && (
                    <a
                      href={liveHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#F8FAFC] bg-[#070d1e]/80 hover:bg-[#131f37] border border-white/15 hover:border-[#27e2c4]/40 transition-colors"
                    >
                      Product Website <ExternalLink className="w-3.5 h-3.5" />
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
