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
      className="section-light-alt relative py-20 sm:py-24 border-b border-[#E2E8F0] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <header className="max-w-3xl mb-12 sm:mb-16">
          <div className="arshio-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 font-mono">
            <Layers className="w-3.5 h-3.5" /> Industry Business Software
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#0F172A] leading-tight">
            Independent Software Products{" "}
            <span className="text-[#0F766E]">Ready for Your Industry.</span>
          </h2>
          <p className="mt-4 text-[#475569] text-base leading-relaxed max-w-2xl">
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
                className="arshio-card p-6 sm:p-8 shadow-sm hover:shadow-md flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#0D9488]/10 border border-[#0D9488]/25 flex items-center justify-center text-[#0F766E] shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#F1F5F9] text-[#475569] border border-[#E2E8F0]">
                      {product.tagline}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] group-hover:text-[#0F766E] transition-colors">
                    {product.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {product.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-[#0F172A]">
                        <span className="mt-0.5 flex items-center justify-center rounded-full bg-[#0D9488]/10 border border-[#0D9488]/30 p-0.5 shrink-0">
                          <Check size={11} className="text-[#0F766E]" strokeWidth={3} />
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center gap-3">
                  {hasExternalDemo ? (
                    <a
                      href={demoHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="arshio-btn-primary px-5 py-2.5 text-xs sm:text-sm font-bold"
                    >
                      {product.ctaLabel || "View Live Demo"} <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <Link
                      to="/contact"
                      className="arshio-btn-primary px-5 py-2.5 text-xs sm:text-sm font-bold"
                    >
                      Request Product Demo <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}

                  {hasExternalLive && (
                    <a
                      href={liveHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold text-[#0F172A] bg-[#F1F5F9] hover:bg-[#E2E8F0] border border-[#E2E8F0] transition-colors"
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
