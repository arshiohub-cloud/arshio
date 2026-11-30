import { useState, useRef } from "react";
import { ProjectCategory, ProjectItem } from "@/data/projects";
import { usePortfolioProjects } from "@/lib/projects-store";
import { Play, ArrowRight, Sparkles, X, CheckCircle2, Layers, ExternalLink } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Custom ERP & Software",
  "Web Development",
  "Mobile Apps",
  "UI/UX & Branding",
  "Video & Motion Reels",
  "Digital Growth Marketing",
];

export function PortfolioShowcase({ isPreview = false }: { isPreview?: boolean }) {
  const [projects] = usePortfolioProjects();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem | null>(null);
  const [activeSliderIndex, setActiveSliderIndex] = useState<{ [key: string]: number }>({});
  const filterContainerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const filteredProjects = projects.filter(
    (p) => activeCategory === "All" || p.category === activeCategory
  );

  const displayProjects = isPreview ? filteredProjects.slice(0, 4) : filteredProjects;

  const handleSliderChange = (id: string, val: number) => {
    setActiveSliderIndex((prev) => ({ ...prev, [id]: val }));
  };

  const handleCategorySelect = (cat: ProjectCategory, e: React.MouseEvent<HTMLButtonElement>) => {
    setActiveCategory(cat);
    e.currentTarget.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="section-light-alt py-20 sm:py-24 border-b border-white/10 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="arshio-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" /> Proven Case Studies & Deliverables
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#F8FAFC] leading-tight">
              Real Work.{" "}
              <span className="text-[#27e2c4]">Measurable Results.</span>
            </h2>
            <p className="mt-3 text-[#CBD5E1] text-base leading-relaxed">
              Explore how we engineer custom ERP software, high-converting Next.js web applications, mobile apps, viral video reels, and ROI-driven marketing campaigns.
            </p>
          </div>

          {!isPreview && (
            <Link
              to="/contact"
              className="arshio-btn-primary px-6 py-3.5 text-sm font-bold shrink-0 self-start md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
            >
              Start Your Project <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* Category Filters */}
        <div className="relative mb-8 sm:mb-10">
          <div
            ref={filterContainerRef}
            className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none py-1 -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={(e) => handleCategorySelect(cat, e)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
                    isActive
                      ? "bg-[#27e2c4] text-[#070d1e] shadow-xs"
                      : "text-[#CBD5E1] hover:text-[#F8FAFC] bg-[#0b132b]/85 border border-white/10 hover:border-[#27e2c4]/40"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout={!prefersReduced}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 min-h-[480px]"
        >
          <AnimatePresence mode="popLayout">
            {displayProjects.map((item) => {
              const sliderVal = activeSliderIndex[item.id] ?? 50;

              return (
                <motion.div
                  key={item.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="arshio-card group overflow-hidden shadow-sm hover:shadow-md flex flex-col justify-between"
                >
                  {/* Window Header */}
                  <div className="flex items-center justify-between px-4 py-2.5 bg-[#070d1e] border-b border-white/10 select-none">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1] inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1] inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1] inline-block" />
                    </div>
                    <span className="text-[11px] font-mono text-[#CBD5E1] truncate max-w-[220px]">
                      {item.id}.arshio.dev
                    </span>
                    <span className="text-[10px] font-mono font-semibold text-[#27e2c4] bg-[#27e2c4]/10 px-2 py-0.5 rounded border border-[#27e2c4]/25">
                      Production
                    </span>
                  </div>

                  {/* Media Container */}
                  <div className="relative aspect-video w-full overflow-hidden bg-[#E2E8F0]">
                    {item.beforeImage && item.afterImage ? (
                      <div className="relative w-full h-full select-none overflow-hidden touch-none">
                        <img
                          src={item.afterImage}
                          alt="After Redesign"
                          className="absolute inset-0 w-full h-full object-cover"
                          loading="lazy"
                        />
                        <div
                          className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-[#27e2c4] shadow-md"
                          style={{ width: `${sliderVal}%` }}
                        >
                          <img
                            src={item.beforeImage}
                            alt="Before Redesign"
                            className="absolute inset-0 w-full h-full object-cover max-w-none"
                            style={{ width: "100%", height: "100%" }}
                            loading="lazy"
                          />
                          <span className="absolute top-3 left-3 bg-[#091124]/90 px-2.5 py-1 rounded text-[10px] font-bold text-[#F8FAFC] uppercase tracking-widest">
                            Before
                          </span>
                        </div>
                        <span className="absolute top-3 right-3 bg-[#091124]/90 px-2.5 py-1 rounded text-[10px] font-bold text-[#2DD4BF] uppercase tracking-widest">
                          After Redesign
                        </span>

                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={sliderVal}
                          onChange={(e) => handleSliderChange(item.id, Number(e.target.value))}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                          aria-label="Before and after comparison slider"
                        />
                        <div
                          className="absolute top-1/2 -translate-y-1/2 pointer-events-none z-10 w-8 h-8 rounded-full bg-[#27e2c4] text-[#070d1e] font-bold flex items-center justify-center shadow-md -ml-4"
                          style={{ left: `${sliderVal}%` }}
                        >
                          ↔
                        </div>
                      </div>
                    ) : (
                      <>
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#091124]/60 via-transparent to-transparent" />

                        {item.videoUrl && (
                          <button
                            onClick={() => setSelectedVideo(item.videoUrl!)}
                            className="absolute inset-0 flex items-center justify-center cursor-pointer"
                            aria-label={`Play showcase video for ${item.title}`}
                          >
                            <div className="w-14 h-14 rounded-full bg-[#27e2c4] text-[#070d1e] flex items-center justify-center shadow-lg hover:bg-[#1fd6b9] transition-colors">
                              <Play className="w-6 h-6 fill-white ml-0.5" />
                            </div>
                          </button>
                        )}
                      </>
                    )}

                    <div className="absolute top-4 left-4 z-10">
                      <span className="bg-[#091124]/90 text-[#2DD4BF] border border-[#1E293B] text-xs font-semibold px-3 py-1 rounded-full">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                    <div>
                      <div className="text-xs font-mono font-semibold text-[#CBD5E1] uppercase tracking-wider mb-2">
                        Client: <span className="text-[#F8FAFC]">{item.client}</span>
                      </div>
                      <h3 className="text-lg sm:text-2xl font-bold text-[#F8FAFC] group-hover:text-[#27e2c4] transition-colors leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#CBD5E1] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-white/10 space-y-4">
                      <div className="flex items-center justify-between flex-wrap gap-4">
                        <div className="flex items-center gap-5">
                          {item.metrics.map((m, idx) => (
                            <div key={idx} className="flex flex-col">
                              <span className="text-[11px] text-[#CBD5E1] font-medium">{m.label}</span>
                              <span className="text-lg font-extrabold text-[#27e2c4]">{m.value}</span>
                            </div>
                          ))}
                        </div>

                        <button
                          onClick={() => setActiveCaseStudy(item)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#27e2c4] hover:text-[#27e2c4] hover:underline cursor-pointer"
                        >
                          View Case Study <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-1.5 flex-wrap">
                        {item.tags.map((t) => (
                          <span
                            key={t}
                            className="text-[11px] font-mono bg-[#0b132b] text-[#CBD5E1] px-2.5 py-1 rounded-md border border-white/10"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {isPreview && (
          <div className="mt-12 text-center">
            <Link
              to="/portfolio"
              className="arshio-btn-primary px-7 py-3.5 text-sm sm:text-[15px] font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
            >
              Explore All Case Studies <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        )}
      </div>

      {/* Case Study Detail Modal */}
      {activeCaseStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCaseStudy.title}
          className="fixed inset-0 z-50 bg-[#091124]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <div className="relative w-full max-w-3xl bg-[#0b132b]/85 rounded-2xl border border-white/10 shadow-2xl overflow-hidden my-auto p-6 sm:p-10 space-y-6 max-h-[90vh] overflow-y-auto text-[#F8FAFC]">
            <button
              onClick={() => setActiveCaseStudy(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 text-[#CBD5E1] hover:text-[#F8FAFC] bg-[#0b132b] p-2.5 rounded-full border border-white/10 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2 pr-10">
              <span className="arshio-badge text-xs font-mono font-bold px-3 py-1 rounded-md inline-block">
                {activeCaseStudy.category}
              </span>
              <h3 className="text-xl sm:text-3xl font-bold text-[#F8FAFC] leading-tight">
                {activeCaseStudy.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#CBD5E1]">Client: {activeCaseStudy.client}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 p-4 rounded-xl bg-[#070d1e] border border-white/10">
              {activeCaseStudy.metrics.map((m, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-xs text-[#CBD5E1]">{m.label}</span>
                  <span className="text-lg sm:text-xl font-extrabold text-[#27e2c4]">{m.value}</span>
                </div>
              ))}
              <div className="flex flex-col col-span-2 sm:col-span-1">
                <span className="text-xs text-[#CBD5E1]">Tech Stack</span>
                <span className="text-xs font-mono text-[#F8FAFC] mt-1 truncate">{activeCaseStudy.tags.join(", ")}</span>
              </div>
            </div>

            {activeCaseStudy.fullChallenge && (
              <div className="space-y-2">
                <h4 className="text-xs sm:text-sm font-bold text-[#27e2c4] uppercase tracking-wider flex items-center gap-2">
                  <Layers className="w-4 h-4" /> The Challenge:
                </h4>
                <p className="text-[#CBD5E1] text-sm leading-relaxed">{activeCaseStudy.fullChallenge}</p>
              </div>
            )}

            {activeCaseStudy.fullSolution && (
              <div className="space-y-2">
                <h4 className="text-xs sm:text-sm font-bold text-[#27e2c4] uppercase tracking-wider flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Our Solution & Engineering:
                </h4>
                <p className="text-[#CBD5E1] text-sm leading-relaxed">{activeCaseStudy.fullSolution}</p>
              </div>
            )}

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10">
              <button
                onClick={() => setActiveCaseStudy(null)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-lg text-xs font-semibold text-[#CBD5E1] hover:text-[#F8FAFC] bg-[#0b132b] border border-white/10 cursor-pointer"
              >
                Close
              </button>
              <Link
                to="/contact"
                className="arshio-btn-primary w-full sm:w-auto px-6 py-2.5 text-xs font-bold"
              >
                Build Similar Solution <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Video Modal Player */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 bg-[#091124]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="relative w-full max-w-4xl bg-[#091124] rounded-2xl overflow-hidden border border-[#1E293B] shadow-2xl">
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-4 right-4 z-10 text-white bg-[#111C38] p-2.5 rounded-full hover:bg-[#1E293B] border border-[#1E293B] cursor-pointer"
              aria-label="Close video"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-video w-full">
              <video src={selectedVideo} controls autoPlay className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
