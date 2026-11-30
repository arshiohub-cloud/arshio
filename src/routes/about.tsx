import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/site/TopBar";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { AmbientBackground } from "@/components/site/AmbientBackground";
import { EstimatorBannerCTA } from "@/components/site/EstimatorBannerCTA";
import {
  Sparkles,
  ShieldCheck,
  Award,
  Users,
  Code2,
  TrendingUp,
  Palette,
  Terminal,
  Video,
} from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Arshio — Creative & Digital Software Agency" },
      { name: "description", content: "Learn about Arshio Digital Agency. We are an all-in-one software development, UI/UX, video reels, and digital growth agency building scalable enterprise tools." },
      { property: "og:title", content: "About Us — Arshio Digital Agency" },
      { property: "og:description", content: "Custom ERP/CRM, Web Dev, Mobile Apps, UI/UX, Video Reels, Digital Marketing." },
    ],
  }),
  component: AboutPage,
});

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "100% Code & IP Ownership",
    desc: "You retain full legal ownership of all source code, Figma design files, database schemas, and cloud assets. Zero lock-in.",
  },
  {
    icon: Award,
    title: "99.2% On-Time SLA Guarantee",
    desc: "We build in strict 14-day agile sprints with weekly staging previews. No hidden delays or unannounced extension fees.",
  },
  {
    icon: Users,
    title: "Direct Access to Engineers",
    desc: "Work directly with senior full-stack developers, UI directors, and growth leads. No non-technical account managers.",
  },
  {
    icon: TrendingUp,
    title: "Measurable ROI & Performance",
    desc: "Whether optimizing page loads to 0.5s or reducing warehouse operational lag by 65%, every deliverable is built for bottom-line growth.",
  },
];

const TEAM_PILLARS = [
  {
    icon: Terminal,
    role: "Full-Stack Software Engineers",
    skills: ["Node.js", "Python", "PostgreSQL", "Next.js", "Docker"],
    desc: "Architecting high-throughput custom ERPs, REST/GraphQL microservices, and sub-second web applications.",
  },
  {
    icon: Palette,
    role: "UI/UX & Product Design Directors",
    skills: ["Figma", "Design Systems", "Mobile UI", "User Research"],
    desc: "Crafting intuitive interfaces, interactive mobile flows, and scalable brand component design systems.",
  },
  {
    icon: Code2,
    role: "Mobile App Developers",
    skills: ["React Native", "Flutter", "iOS Swift", "Android Kotlin"],
    desc: "Engineering high-performance cross-platform iOS & Android mobile applications with offline sync capability.",
  },
  {
    icon: Video,
    role: "Motion Editors & Growth Marketers",
    skills: ["Premiere Pro", "After Effects", "Meta Ads", "Google Ads"],
    desc: "Creating viral short-form Reels, 3D product motion commercials, and ROI-focused digital performance campaigns.",
  },
];

function AboutPage() {
  return (
    <div className="relative min-h-screen bg-[#091124] overflow-x-hidden">
      <TopBar />
      <Navbar />

      <main>
        {/* Dark Page Hero */}
        <section className="section-dark relative py-20 md:py-24 border-b border-[#1E293B] overflow-hidden text-center">
          <AmbientBackground />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="arshio-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-6">
              <Sparkles className="w-3.5 h-3.5" /> Human Craftsmanship & Precision Engineering
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-[#F8FAFC] leading-tight">
              We Don't Just Ship Code. <br />
              <span className="text-[#2DD4BF]">We Build High-Value Digital Assets.</span>
            </h1>
            <p className="mt-5 text-[#CBD5E1] text-lg max-w-2xl mx-auto leading-relaxed">
              Arshio is an all-in-one digital agency combining custom ERP software engineering, sub-second web applications, mobile apps, UI/UX design, motion reels, and performance marketing.
            </p>

            {/* Stats Bar */}
            <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-6 bg-[#111C38] rounded-2xl border border-[#1E293B] text-left">
              <div>
                <div className="text-3xl font-extrabold text-[#2DD4BF]">50+</div>
                <div className="text-xs text-[#CBD5E1] font-semibold uppercase mt-1">Projects Delivered</div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-[#F8FAFC]">99.2%</div>
                <div className="text-xs text-[#CBD5E1] font-semibold uppercase mt-1">On-Time SLA</div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-[#06B6D4]">4.9 / 5.0</div>
                <div className="text-xs text-[#CBD5E1] font-semibold uppercase mt-1">Client Rating</div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-[#2DD4BF]">$15M+</div>
                <div className="text-xs text-[#CBD5E1] font-semibold uppercase mt-1">Client Revenue Generated</div>
              </div>
            </div>
          </div>
        </section>

        {/* Light Core Values Section */}
        <section className="section-light py-20 sm:py-24 border-b border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
              <div className="arshio-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" /> Our Operating Principles
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold text-[#0F172A]">
                Why High-Growth Brands Choose <span className="text-[#0F766E]">Arshio</span>
              </h2>
              <p className="text-[#475569] text-base">
                We eliminate traditional agency bloat, scope vagueness, and slow communication.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {CORE_VALUES.map((v) => {
                const Icon = v.icon;
                return (
                  <div
                    key={v.title}
                    className="arshio-card p-8 shadow-sm space-y-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#0D9488]/10 border border-[#0D9488]/25 flex items-center justify-center text-[#0F766E]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#0F172A] group-hover:text-[#0F766E] transition-colors">
                      {v.title}
                    </h3>
                    <p className="text-[#475569] text-sm leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Light Team Pillars Section */}
        <section className="section-light-alt py-20 sm:py-24 border-b border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
              <div className="arshio-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
                <Users className="w-3.5 h-3.5" /> Core Team Pillars
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold text-[#0F172A]">
                Multidisciplinary Engineering & Creative Talent
              </h2>
              <p className="text-[#475569] text-base">
                Dedicated specialists focused on delivering pixel perfection and clean architecture.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {TEAM_PILLARS.map((t) => {
                const Icon = t.icon;
                return (
                  <div
                    key={t.role}
                    className="arshio-card p-8 shadow-sm space-y-5"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#0D9488]/10 border border-[#0D9488]/25 flex items-center justify-center text-[#0F766E] shrink-0">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-[#0F172A]">{t.role}</h3>
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          {t.skills.map((s) => (
                            <span
                              key={s}
                              className="text-[11px] font-mono bg-[#F1F5F9] text-[#0F766E] px-2 py-0.5 rounded border border-[#E2E8F0]"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <p className="text-[#475569] text-sm leading-relaxed">
                      {t.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <EstimatorBannerCTA />
      </main>

      <Footer />
    </div>
  );
}
