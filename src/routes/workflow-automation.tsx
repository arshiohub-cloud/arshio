import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
  GitBranch,
  Info,
  Layers,
  Repeat,
  ShieldCheck,
  UserCheck,
  Workflow,
} from "lucide-react";
import { TopBar } from "@/components/site/TopBar";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { AmbientBackground } from "@/components/site/AmbientBackground";
import { CustomQuoteSection } from "@/components/site/CustomQuoteSection";
import { usePageMeta } from "@/lib/use-page-meta";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/workflow-automation")({
  head: () => ({
    meta: [
      { title: "Workflow Automation Services | Arshio" },
      {
        name: "description",
        content:
          "Reduce repetitive manual tasks with practical workflow automation, form routing, approval steps, and human-in-the-loop oversight from Arshio.",
      },
      { property: "og:title", content: "Workflow Automation Services | Arshio" },
      {
        property: "og:description",
        content:
          "Practical business workflow automation for form submissions, notifications, supported tool integrations, and human approval steps.",
      },
      { property: "og:url", content: "https://arshio.com/workflow-automation" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://arshio.com/workflow-automation" }],
  }),
  component: WorkflowAutomationPage,
});

const WORKFLOW_PROBLEMS = [
  {
    icon: Repeat,
    title: "Repetitive Copy-Paste Work",
    desc: "Teams manually re-enter the same inquiry, customer, or order details across multiple tools.",
  },
  {
    icon: Bell,
    title: "Missed Internal Handoffs",
    desc: "Important requests sit unnoticed when team notifications and routing depend on manual checking.",
  },
  {
    icon: GitBranch,
    title: "Inconsistent Approval Steps",
    desc: "Quotes, bookings, or operational requests lack a clear approval trail before moving forward.",
  },
  {
    icon: Layers,
    title: "Operational Bottlenecks",
    desc: "Routine administrative tasks consume hours that your team should spend serving customers.",
  },
];

const AUTOMATION_SOLUTIONS = [
  "Repetitive task automation",
  "Form submission workflows",
  "Business notifications",
  "Data movement between supported tools",
  "Approval workflows",
  "Human-in-the-loop processes",
  "Custom automation opportunities",
];

const WORKFLOW_EXAMPLES = [
  {
    badge: "Illustrative Workflow 01",
    title: "Website Inquiry → Structured Routing",
    desc: "A visitor submits a project brief on your website; validated fields are stored cleanly and routed to the right team inbox or agreed webhook endpoint.",
  },
  {
    badge: "Illustrative Workflow 02",
    title: "Service Request → Human Approval Gate",
    desc: "An incoming booking or quote request triggers a structured summary for a manager to approve or adjust before a confirmation step runs.",
  },
  {
    badge: "Illustrative Workflow 03",
    title: "Operational Event → Team Notification",
    desc: "When a specific status changes in a supported system with webhook/API access, relevant team members receive a clear notification.",
  },
];

const OVERSIGHT_POINTS = [
  {
    icon: UserCheck,
    title: "Human-in-the-Loop Checkpoints",
    desc: "Critical decisions—such as pricing proposals, customer commitments, and exceptions—pause for human review before final action.",
  },
  {
    icon: ShieldCheck,
    title: "Clear Audit & Error Handling",
    desc: "Workflows are designed with validation and fallback notifications so failed steps do not silently drop important business requests.",
  },
];

const IMPLEMENTATION_PROCESS = [
  {
    phase: "Phase 01",
    title: "Process Mapping",
    desc: "Document your current manual steps, bottlenecks, and the exact tools involved.",
  },
  {
    phase: "Phase 02",
    title: "API & Integration Verification",
    desc: "Confirm which tools provide supported APIs or webhooks and define human approval gates.",
  },
  {
    phase: "Phase 03",
    title: "Build & Sandbox Testing",
    desc: "Implement validation, routing rules, and error handling, then test with sample payloads.",
  },
  {
    phase: "Phase 04",
    title: "Deployment & Documentation",
    desc: "Launch with clear monitoring and operating documentation for your team.",
  },
];

const FAQS = [
  {
    q: "Does Arshio support every third-party software tool automatically?",
    a: "No. Automation depends on whether your tools expose reliable APIs, webhooks, or supported export/import mechanisms. We verify technical compatibility during discovery before committing to any integration.",
  },
  {
    q: "Are external CRM or ERP integrations already active on this website?",
    a: "No. The Arshio agency website currently stores website inquiries in its Supabase Admin Inquiry Inbox and keeps the four independent business software products separate. Client workflow integrations are scoped and built per project.",
  },
  {
    q: "Can we require human approval before an automated step sends anything to a customer?",
    a: "Yes. Human-in-the-loop approval steps are a core part of how we design safe business workflows.",
  },
  {
    q: "How do we scope a workflow automation project?",
    a: "Request a custom quote via /contact and share the repetitive tasks and tools your team currently uses.",
  },
];

function WorkflowAutomationPage() {
  usePageMeta({
    title: "Workflow Automation Services | Arshio",
    description:
      "Reduce repetitive manual tasks with practical workflow automation, form routing, approval steps, and human-in-the-loop oversight from Arshio.",
    canonicalUrl: "https://arshio.com/workflow-automation",
  });

  return (
    <div className="relative min-h-screen bg-[#070d1e] text-white overflow-hidden">
      <AmbientBackground />
      <div className="relative z-10">
        <TopBar />
        <Navbar />

        <main>
          {/* 1. Hero */}
          <section className="relative py-20 sm:py-28 border-b border-white/5 overflow-hidden">
            <div
              aria-hidden
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[820px] h-[420px] rounded-full blur-[150px] opacity-35 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(39,226,196,0.2) 0%, rgba(56,189,248,0.1) 55%, transparent 75%)",
              }}
            />

            <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
              <div className="mb-6">
                <Link
                  to="/ai-automation"
                  className="inline-flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-[#27e2c4] transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to AI Automation Overview
                </Link>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#27e2c4]/30 bg-[#27e2c4]/10 text-[#27e2c4] text-xs font-mono font-semibold uppercase tracking-wider mb-6">
                <Workflow className="w-3.5 h-3.5" /> WORKFLOW AUTOMATION
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white font-display">
                Automate Repetitive Business Tasks{" "}
                <span className="bg-gradient-to-r from-[#27e2c4] via-[#5eead4] to-[#38bdf8] bg-clip-text text-transparent">
                  With Clear Human Oversight.
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                Streamline form submissions, internal notifications, approval steps, and data handoffs between supported tools—without losing control over critical business decisions.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <Link
                  to="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm sm:text-base font-bold text-slate-950 bg-[#27e2c4] hover:bg-[#1fd6b9] px-8 py-4 rounded-full shadow-[0_0_30px_rgba(39,226,196,0.25)] transition-all"
                >
                  <span>Request a Custom Quote</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </Link>

                <a
                  href="#workflow-examples"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm sm:text-base font-semibold text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#27e2c4]/40 px-7 py-4 rounded-full transition-all"
                >
                  <span>Explore Workflow Examples</span>
                </a>
              </div>
            </div>
          </section>

          {/* 2. Common Workflow Problems */}
          <section className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-12">
                <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-semibold mb-3">
                  The Challenge
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Common Workflow Bottlenecks
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {WORKFLOW_PROBLEMS.map((p) => (
                  <div
                    key={p.title}
                    className="rounded-2xl bg-[#0b132b] border border-slate-800/80 p-6 hover:border-[#27e2c4]/40 transition-colors"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#27e2c4]/10 border border-[#27e2c4]/30 flex items-center justify-center text-[#27e2c4] mb-4">
                      <p.icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{p.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 3. Automation Solutions */}
          <section className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="max-w-3xl mb-12">
                <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-semibold mb-3">
                  Automation Solutions
                </div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  Practical Automation Built Around Your Operations
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {AUTOMATION_SOLUTIONS.map((sol) => (
                  <div
                    key={sol}
                    className="rounded-2xl bg-[#0b132b] border border-slate-800/80 p-5 flex items-start gap-3"
                  >
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#27e2c4]/15 border border-[#27e2c4]/40 flex items-center justify-center shrink-0 p-0.5">
                      <Check className="w-3.5 h-3.5 text-[#27e2c4] stroke-[3]" />
                    </span>
                    <span className="text-sm font-medium text-slate-200">{sol}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. Practical Workflow Examples */}
          <section id="workflow-examples" className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-12">
                <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-semibold mb-3">
                  Illustrative Examples
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Practical Workflow Examples
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {WORKFLOW_EXAMPLES.map((ex) => (
                  <div
                    key={ex.title}
                    className="rounded-3xl bg-[#0b132b] border border-slate-800/80 p-6 sm:p-8 space-y-3"
                  >
                    <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-[#27e2c4] bg-[#27e2c4]/10 px-2.5 py-1 rounded border border-[#27e2c4]/25">
                      {ex.badge}
                    </span>
                    <h3 className="text-xl font-bold text-white">{ex.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{ex.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 5 & 6. Supported Integration Explanation + Human Approval & Oversight */}
          <section className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
              <div className="rounded-3xl bg-[#0b132b] border border-slate-800/80 p-6 sm:p-10 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-bold">
                  <Info className="w-4 h-4" /> Supported Integration Scope
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Honest Integration Boundaries
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
                  We do not claim universal plug-and-play compatibility with every third-party tool. Workflow integrations are built specifically around supported tools that offer documented APIs or webhooks, and each connection is tested in your project scope before launch.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {OVERSIGHT_POINTS.map((pt) => (
                  <div
                    key={pt.title}
                    className="rounded-2xl bg-[#0b132b] border border-slate-800/80 p-6 sm:p-8 space-y-3"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#27e2c4]/10 border border-[#27e2c4]/30 flex items-center justify-center text-[#27e2c4]">
                      <pt.icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{pt.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{pt.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 7. Implementation Process */}
          <section className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="max-w-2xl mb-12">
                <div className="text-xs font-mono uppercase tracking-wider text-[#27e2c4] font-semibold mb-3">
                  Implementation Process
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Structured Rollout From Audit to Launch
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {IMPLEMENTATION_PROCESS.map((st) => (
                  <div
                    key={st.phase}
                    className="rounded-2xl bg-[#0b132b] border border-slate-800/80 p-6 space-y-3"
                  >
                    <span className="inline-block text-xs font-mono uppercase tracking-wider text-[#27e2c4] bg-[#27e2c4]/10 px-2.5 py-1 rounded border border-[#27e2c4]/25">
                      {st.phase}
                    </span>
                    <h3 className="text-lg font-bold text-white">{st.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{st.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 8. FAQs */}
          <section className="py-20 sm:py-24 border-b border-white/5">
            <div className="max-w-3xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-10">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Frequently Asked Questions
                </h2>
              </div>

              <Accordion type="single" collapsible className="space-y-4">
                {FAQS.map((faq, idx) => (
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

          {/* 9. Custom Quote CTA */}
          <CustomQuoteSection secondaryTo="/contact" />
        </main>

        <Footer />
      </div>
    </div>
  );
}
