import { ShieldCheck, Clock, Users, Lock, Award, CheckCircle2 } from "lucide-react";
import { useSiteSettings } from "@/lib/cms-store";

const DIFFERENTIATORS = [
  {
    icon: Users,
    title: "Direct Communication",
    desc: "Collaborate directly with the team planning and implementing your AI workflows or business software, without unnecessary middle layers.",
    badge: "Direct Access",
  },
  {
    icon: Clock,
    title: "Business-Specific Planning",
    desc: "We map your actual inquiry channels, team roles, and bottlenecks before configuring automation or recommending a software product.",
    badge: "Tailored Scope",
  },
  {
    icon: Award,
    title: "Practical Implementation",
    desc: "Focused on usable systems your staff can run daily—whether that means guided AI replies, structured lead capture, or an industry-specific ERP.",
    badge: "Built for Daily Use",
  },
  {
    icon: Lock,
    title: "Human Oversight & Clear Terms",
    desc: "AI workflows include human escalation paths, and project scope, support expectations, and IP ownership are defined clearly in your agreement.",
    badge: "Agreement-Backed",
  },
];

export function WhyChooseUs() {
  const [settings] = useSiteSettings();
  const sec = settings.whyChooseUsSection;

  return (
    <section className="py-20 sm:py-28 bg-transparent border-b border-white/5 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[500px] h-[500px] bg-[#27e2c4]/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-16 items-start">
          {/* Left: Bold Editorial Statement (Sticky on Desktop) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#27e2c4]/30 bg-[#27e2c4]/10 text-[#27e2c4] text-xs font-mono font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" /> {sec.badge || "HOW WE WORK"}
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
              {sec.title || "Direct Collaboration."} <br />
              <span className="bg-gradient-to-r from-[#27e2c4] via-[#5eead4] to-[#38bdf8] bg-clip-text text-transparent">
                {sec.titleAccent || "Practical Delivery."}
              </span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {sec.subtitle || "You work directly with the team planning and building your AI workflows or business software—with clear scope, realistic expectations, and human oversight where it matters."}
            </p>

            <div className="p-5 rounded-2xl bg-[#0b132b] border border-slate-800 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-bold">
                Our Working Approach
              </div>
              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#27e2c4] shrink-0" />
                  <span>Direct communication with the builders</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#27e2c4] shrink-0" />
                  <span>Clear written scope and realistic expectations</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#27e2c4] shrink-0" />
                  <span>Human oversight and escalation in AI workflows</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: 4 Distinct Proof Points */}
          <div className="lg:col-span-7 space-y-5">
            {DIFFERENTIATORS.map((d, i) => (
              <div
                key={i}
                className="bg-[#0b132b] rounded-2xl border border-slate-800/80 p-6 sm:p-8 hover:border-[#27e2c4]/40 transition-all duration-300 shadow-xl group"
              >
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="w-12 h-12 rounded-xl bg-[#27e2c4]/10 border border-[#27e2c4]/30 flex items-center justify-center text-[#27e2c4] shrink-0 group-hover:scale-110 transition-transform shadow-md">
                    <d.icon className="w-6 h-6" />
                  </div>

                  <div className="space-y-2 flex-1">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#27e2c4] transition-colors">
                        {d.title}
                      </h3>
                      <span className="text-[10px] font-mono text-[#27e2c4] bg-[#27e2c4]/10 border border-[#27e2c4]/20 px-2 py-0.5 rounded-full">
                        {d.badge}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {d.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
