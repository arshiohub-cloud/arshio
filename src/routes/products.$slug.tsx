import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, ExternalLink, Layers, Sparkles } from "lucide-react";
import { TopBar } from "@/components/site/TopBar";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { AmbientBackground } from "@/components/site/AmbientBackground";
import { useSiteSettings } from "@/lib/cms-store";

export const Route = createFileRoute("/products/$slug")({
  head: () => ({
    meta: [
      { title: "Business Software Product Details | Arshio" },
      {
        name: "description",
        content:
          "Explore Arshio's purpose-built business software platforms for E-commerce + POS, Parlour Management, Real Estate ERP, and Manufacturing ERP.",
      },
    ],
  }),
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { slug } = Route.useParams();
  const [settings] = useSiteSettings();
  const product = settings.businessProducts.find((p) => p.id === slug);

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
              We could not find the requested software product. Return to the homepage to explore our four business software platforms.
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

  const demoHref = product.demo_url?.trim();
  const liveHref = product.live_url?.trim();
  const hasValidDemo = Boolean(demoHref && /^https?:\/\//i.test(demoHref));
  const hasValidLive = Boolean(liveHref && /^https?:\/\//i.test(liveHref));
  const otherProducts = settings.businessProducts.filter((p) => p.id !== product.id);

  return (
    <div className="relative min-h-screen bg-[#070d1e] text-white overflow-hidden">
      <AmbientBackground />
      <div className="relative z-10">
        <TopBar />
        <Navbar />

        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-300 hover:text-[#27e2c4] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Homepage
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Product Overview */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#27e2c4]/30 bg-[#27e2c4]/10 text-[#27e2c4] text-xs font-mono font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" /> {product.tagline}
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                {product.name}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                {product.description}
              </p>

              <div className="rounded-3xl bg-[#0b132b]/90 border border-slate-800/80 p-6 sm:p-8 space-y-4">
                <h2 className="text-sm font-mono uppercase tracking-wider text-[#27e2c4] font-bold">
                  Core Capabilities
                </h2>
                <ul className="space-y-3">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm sm:text-base text-slate-200">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-[#27e2c4]/15 border border-[#27e2c4]/40 flex items-center justify-center shrink-0 p-0.5">
                        <Check className="w-3.5 h-3.5 text-[#27e2c4] stroke-[3]" />
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-slate-950 bg-[#27e2c4] hover:bg-[#1fd6b9] px-7 py-3.5 rounded-xl shadow-[0_0_25px_rgba(39,226,196,0.25)] transition-all"
                >
                  <span>Request a Custom Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {hasValidDemo && (
                  <a
                    href={demoHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#27e2c4]/40 px-6 py-3.5 rounded-xl transition-colors"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-4 h-4 text-[#27e2c4]" />
                  </a>
                )}

                {hasValidLive && (
                  <a
                    href={liveHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-[#27e2c4] px-4 py-3 transition-colors"
                  >
                    <span>Product Website</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Right: Product Visual */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden bg-[#0b132b] border border-slate-800/80 shadow-2xl">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 sm:h-80 object-cover"
                />
                <div className="p-6 border-t border-white/10 space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4]">
                    Independent Platform
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Maintained as a dedicated software system for {product.tagline.toLowerCase()}. Contact Arshio to schedule a walkthrough or discuss deployment for your business.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Other Business Software Products */}
          <div className="mt-20 pt-12 border-t border-white/10">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">
              Explore Other Business Software
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {otherProducts.map((item) => (
                <Link
                  key={item.id}
                  to="/products/$slug"
                  params={{ slug: item.id }}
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
        </main>

        <Footer />
      </div>
    </div>
  );
}
