import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  ExternalLink,
  Factory,
  Info,
  Layers,
  MessageSquare,
  RefreshCw,
  Scissors,
  ShoppingBag,
  Sparkles,
  Users,
} from "lucide-react";
import { TopBar } from "@/components/site/TopBar";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { AmbientBackground } from "@/components/site/AmbientBackground";
import { usePublishedProduct } from "@/lib/products-cms";
import { usePageMeta } from "@/lib/use-page-meta";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const PRODUCT_ICONS: Record<string, typeof ShoppingBag> = {
  "ecommerce-pos": ShoppingBag,
  "parlour-management": Scissors,
  "real-estate-erp": Building2,
  "manufacturing-erp": Factory,
};

export const Route = createFileRoute("/products/$slug")({
  head: () => ({
    meta: [
      { title: "Business Software Product | Arshio" },
      {
        name: "description",
        content:
          "Explore Arshio's independent business software platforms for E-commerce + POS, Parlour Management, Real Estate ERP, and Manufacturing ERP.",
      },
    ],
  }),
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { slug } = Route.useParams();
  const { product, otherProducts, loading, error, reload } = usePublishedProduct(slug);

  usePageMeta({
    title: product
      ? `${product.name} | Arshio`
      : error
      ? "Unable to Load Product | Arshio"
      : loading
      ? "Loading Product | Arshio"
      : "Product Not Found | Arshio",
    description: product
      ? `${product.positioning} ${product.description}`
      : "Explore Arshio's purpose-built business software platforms.",
    canonicalUrl: product
      ? `https://arshio.com/products/${product.slug}`
      : `https://arshio.com/products/${slug}`,
  });

  if (loading) {
    return (
      <div className="relative min-h-screen bg-[#070d1e] text-white overflow-hidden">
        <AmbientBackground />
        <div className="relative z-10">
          <TopBar />
          <Navbar />
          <main className="max-w-6xl mx-auto px-4 sm:px-6 py-24 space-y-8">
            <div className="h-6 w-40 rounded bg-slate-800/80 animate-pulse" />
            <div className="h-12 w-2/3 rounded bg-slate-800/80 animate-pulse" />
            <div className="h-6 w-1/2 rounded bg-slate-800/60 animate-pulse" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-44 rounded-2xl bg-[#0b132b]/80 border border-slate-800 animate-pulse" />
              ))}
            </div>
          </main>
          <Footer />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="relative min-h-screen bg-[#070d1e] text-white overflow-hidden">
        <AmbientBackground />
        <div className="relative z-10">
          <TopBar />
          <Navbar />
          <main className="max-w-3xl mx-auto px-4 sm:px-6 py-28 text-center">
            <div className="rounded-3xl bg-[#0b132b]/90 border border-rose-500/30 p-8 sm:p-12 space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 mx-auto">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
                Unable to Load Product Details
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
                We could not reach the shared product catalog right now ({error}). Please retry or contact our team directly.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => void reload()}
                  className="inline-flex items-center gap-2 text-sm font-bold text-slate-950 bg-[#27e2c4] hover:bg-[#1fd6b9] px-6 py-3 rounded-xl transition-all cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" /> Retry
                </button>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 px-6 py-3 rounded-xl transition-colors"
                >
                  Contact Arshio
                </Link>
              </div>
            </div>
          </main>
          <Footer />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="relative min-h-screen bg-[#070d1e] text-white overflow-hidden">
        <AmbientBackground />
        <div className="relative z-10">
          <TopBar />
          <Navbar />
          <main className="max-w-4xl mx-auto px-4 sm:px-6 py-28 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#27e2c4]/30 bg-[#27e2c4]/10 text-[#27e2c4] text-xs font-mono uppercase tracking-wider mb-5">
              <Layers className="w-3.5 h-3.5" /> Business Software
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Product Not Found</h1>
            <p className="mt-4 text-slate-300 text-base max-w-xl mx-auto">
              The requested software product is unpublished or does not exist. Return to the homepage to explore our available business software offerings.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-sm font-bold text-slate-950 bg-[#27e2c4] hover:bg-[#1fd6b9] px-6 py-3 rounded-xl transition-all"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Homepage
              </Link>
            </div>
          </main>
          <Footer />
        </div>
      </div>
    );
  }

  const Icon = PRODUCT_ICONS[product.slug] || Layers;
  const demoHref = product.demo_url?.trim();
  const liveHref = product.live_url?.trim();
  const hasValidDemo = Boolean(demoHref && /^https?:\/\//i.test(demoHref));
  const hasValidLive = Boolean(liveHref && /^https?:\/\//i.test(liveHref));

  return (
    <div className="relative min-h-screen bg-[#070d1e] text-white overflow-hidden">
      <AmbientBackground />
      <div className="relative z-10">
        <TopBar />
        <Navbar />

        <main>
          {/* A. Hero Section */}
          <section className="relative py-16 sm:py-24 border-b border-white/5 overflow-hidden">
            <div
              aria-hidden
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[820px] h-[420px] rounded-full blur-[150px] opacity-35 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(39,226,196,0.2) 0%, rgba(56,189,248,0.1) 55%, transparent 75%)",
              }}
            />

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
              <div className="mb-8">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-300 hover:text-[#27e2c4] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Homepage
                </Link>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#27e2c4]/30 bg-[#27e2c4]/10 text-[#27e2c4] text-xs font-mono font-semibold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" /> {product.tagline}
                  </div>

                  <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight font-display">
                    {product.name}
                  </h1>

                  <p className="text-lg sm:text-2xl font-semibold text-[#27e2c4] leading-snug">
                    {product.positioning}
                  </p>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                    {product.full_description || product.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-slate-950 bg-[#27e2c4] hover:bg-[#1fd6b9] px-7 py-3.5 rounded-full shadow-[0_0_25px_rgba(39,226,196,0.25)] transition-all"
                    >
                      <span>Request a Custom Quote</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    {hasValidDemo && (
                      <a
                        href={demoHref!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-[#27e2c4]/40 px-6 py-3.5 rounded-full transition-colors"
                      >
                        <span>View Demo</span>
                        <ExternalLink className="w-4 h-4 text-[#27e2c4]" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Honest Product Overview Panel (No Fabricated Screenshots) */}
                <div className="lg:col-span-5">
                  <div className="rounded-3xl bg-[#0b132b]/90 border border-slate-800/90 p-6 sm:p-8 shadow-2xl space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#27e2c4]/10 border border-[#27e2c4]/30 flex items-center justify-center text-[#27e2c4]">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                        {product.product_category}
                      </span>
                    </div>

                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-bold mb-2">
                        Core Scope Highlights
                      </div>
                      <ul className="space-y-2.5">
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

                    <div className="pt-4 border-t border-white/10 flex items-start gap-2.5 text-xs text-slate-400">
                      <Info className="w-4 h-4 text-[#27e2c4] shrink-0 mt-0.5" />
                      <span>
                        Independent software platform. Hosted separately from the Arshio agency website.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* B. Business Problems */}
          <section className="py-16 sm:py-24 border-b border-white/5">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-10">
                <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-semibold mb-2">
                  Operational Challenges
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Business Problems {product.name} Helps Solve
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {product.problems.map((prob) => (
                  <div
                    key={prob.title}
                    className="rounded-2xl bg-[#0b132b] border border-slate-800/80 p-6 space-y-2"
                  >
                    <h3 className="text-lg font-bold text-white">{prob.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{prob.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* C. Key Features */}
          <section className="py-16 sm:py-24 border-b border-white/5">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-10">
                <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-semibold mb-2">
                  Key Features
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Organized Capabilities for Daily Work
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {product.feature_categories.map((cat) => (
                  <div
                    key={cat.category}
                    className="rounded-2xl bg-[#0b132b] border border-slate-800/80 p-6 space-y-4"
                  >
                    <h3 className="text-lg font-bold text-white border-b border-white/10 pb-3">
                      {cat.category}
                    </h3>
                    <ul className="space-y-2.5">
                      {cat.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                          <span className="mt-0.5 w-4 h-4 rounded-full bg-[#27e2c4]/15 border border-[#27e2c4]/40 flex items-center justify-center shrink-0 p-0.5">
                            <Check className="w-3 h-3 text-[#27e2c4] stroke-[3]" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* D. How It Works */}
          <section className="py-16 sm:py-24 border-b border-white/5">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-10">
                <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-semibold mb-2">
                  Illustrative Business Workflow
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                  How {product.name} Works
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {product.workflow_steps.map((st) => (
                  <div
                    key={st.step}
                    className="rounded-2xl bg-[#0b132b] border border-slate-800/80 p-6 space-y-2.5"
                  >
                    <div className="text-2xl font-extrabold font-mono text-[#27e2c4]">{st.step}</div>
                    <h3 className="text-base font-bold text-white">{st.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{st.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* E. Who It Is For & F. Benefits */}
          <section className="py-16 sm:py-24 border-b border-white/5">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="rounded-3xl bg-[#0b132b] border border-slate-800/80 p-6 sm:p-8 space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-bold">
                  <Users className="w-4 h-4" /> Who It Is For
                </div>
                <h2 className="text-2xl font-extrabold text-white">Target Businesses &amp; Teams</h2>
                <ul className="space-y-3">
                  {product.target_audience.map((aud) => (
                    <li key={aud} className="flex items-start gap-3 text-sm text-slate-200">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-[#27e2c4]/15 border border-[#27e2c4]/40 flex items-center justify-center shrink-0 p-0.5">
                        <Check className="w-3 h-3 text-[#27e2c4] stroke-[3]" />
                      </span>
                      <span>{aud}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl bg-[#0b132b] border border-slate-800/80 p-6 sm:p-8 space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-bold">
                  <Sparkles className="w-4 h-4" /> Practical Benefits
                </div>
                <h2 className="text-2xl font-extrabold text-white">Operational Outcomes</h2>
                <ul className="space-y-3">
                  {product.benefits.map((ben) => (
                    <li key={ben} className="flex items-start gap-3 text-sm text-slate-200">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-[#27e2c4]/15 border border-[#27e2c4]/40 flex items-center justify-center shrink-0 p-0.5">
                        <Check className="w-3 h-3 text-[#27e2c4] stroke-[3]" />
                      </span>
                      <span>{ben}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* G. Demo / Live Access */}
          <section className="py-16 sm:py-20 border-b border-white/5">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <div className="rounded-3xl bg-[#0b132b]/90 border border-slate-800 p-6 sm:p-10 text-center space-y-5">
                <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-bold">
                  Demo &amp; Product Access
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {hasValidDemo || hasValidLive
                    ? `Explore ${product.name}`
                    : `Request a Walkthrough of ${product.name}`}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
                  {hasValidDemo || hasValidLive
                    ? "Access the externally hosted product environment in a new tab, or contact Arshio for a tailored walkthrough."
                    : "No public demo URL is currently published for this product. Request a guided walkthrough with our team."}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  {hasValidDemo && (
                    <a
                      href={demoHref!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold text-slate-950 bg-[#27e2c4] hover:bg-[#1fd6b9] px-7 py-3.5 rounded-full transition-all"
                    >
                      <span>View Demo</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}

                  {hasValidLive && (
                    <a
                      href={liveHref!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#27e2c4]/40 px-6 py-3.5 rounded-full transition-colors"
                    >
                      <span>Visit Live Product</span>
                      <ExternalLink className="w-4 h-4 text-[#27e2c4]" />
                    </a>
                  )}

                  {!hasValidDemo && !hasValidLive && (
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-sm font-bold text-slate-950 bg-[#27e2c4] hover:bg-[#1fd6b9] px-7 py-3.5 rounded-full transition-all"
                    >
                      <span>Request a Product Demo</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* H. FAQ */}
          <section className="py-16 sm:py-24 border-b border-white/5">
            <div className="max-w-3xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-10">
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Frequently Asked Questions
                </h2>
              </div>

              <Accordion type="single" collapsible className="space-y-4">
                {product.faqs.map((faq, idx) => (
                  <AccordionItem
                    key={idx}
                    value={`faq-${idx}`}
                    className="bg-[#0b132b]/80 border border-slate-800/80 rounded-2xl px-6 py-2"
                  >
                    <AccordionTrigger className="text-left text-base font-bold text-white hover:text-[#27e2c4]">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-300 text-sm leading-relaxed pb-4">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>

          {/* I. Final CTA */}
          <section className="py-16 sm:py-24 border-b border-white/5">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <div className="rounded-3xl bg-[#0b132b]/90 border border-slate-800/90 p-8 sm:p-14 text-center space-y-6 shadow-2xl">
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Ready to Discuss {product.name} for Your Business?
                </h2>
                <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
                  Share your operational requirements and team workflow. We will recommend the right setup and prepare a custom proposal.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
                  <Link
                    to="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm sm:text-base font-bold text-slate-950 bg-[#27e2c4] hover:bg-[#1fd6b9] px-8 py-4 rounded-full shadow-[0_0_25px_rgba(39,226,196,0.25)] transition-all"
                  >
                    <span>Request a Custom Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    to="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm sm:text-base font-semibold text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-[#27e2c4]/40 px-7 py-4 rounded-full transition-all"
                  >
                    <MessageSquare className="w-4 h-4 text-[#27e2c4]" />
                    <span>Talk to Arshio</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Other Business Software */}
          {otherProducts.length > 0 && (
            <section className="py-16 sm:py-20">
              <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">
                  Explore Other Business Software
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {otherProducts.map((item) => (
                    <Link
                      key={item.slug}
                      to="/products/$slug"
                      params={{ slug: item.slug }}
                      className="rounded-2xl bg-[#0b132b]/80 border border-slate-800/80 hover:border-[#27e2c4]/40 p-5 transition-all group"
                    >
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#27e2c4] mb-1">
                        {item.tagline}
                      </div>
                      <div className="text-lg font-bold text-white group-hover:text-[#27e2c4] transition-colors">
                        {item.name}
                      </div>
                      <p className="mt-1.5 text-xs text-slate-400 line-clamp-2">{item.description}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}
        </main>

        <Footer />
      </div>
    </div>
  );
}
