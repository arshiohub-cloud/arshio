import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/site/TopBar";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ContactForm } from "@/components/site/ContactForm";
import { AmbientBackground } from "@/components/site/AmbientBackground";
import { Sparkles, Mail, Phone, MapPin } from "lucide-react";
import { useSiteSettings } from "@/lib/cms-store";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Book a Free Discovery Call | Arshio Digital Agency" },
      { name: "description", content: "Get in touch with Arshio Digital Agency. Book a free 30-minute discovery call for Custom ERP, Web Development, Mobile Apps, UI/UX, and Digital Marketing." },
      { property: "og:title", content: "Contact Arshio Digital Agency" },
      { property: "og:description", content: "Let's build your next digital asset. Fast 24-hour response." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [settings] = useSiteSettings();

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
              <Sparkles className="w-3.5 h-3.5" /> {settings.responseTimeSLA || "Fast 24-Hour Response Time"}
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-[#F8FAFC] leading-tight">
              Let's Build Something <br />
              <span className="text-[#2DD4BF]">Extraordinary Together.</span>
            </h1>
            <p className="mt-5 text-[#CBD5E1] text-lg max-w-2xl mx-auto leading-relaxed">
              Have a new project, custom ERP software inquiry, web redesign, or marketing campaign? Drop us a message or schedule a free 30-minute discovery call.
            </p>
          </div>
        </section>

        {/* Light Contact Details Cards */}
        <section className="section-light py-12 border-b border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid sm:grid-cols-3 gap-6">
            <div className="arshio-card p-6 flex items-start gap-4 shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#0D9488]/10 border border-[#0D9488]/25 flex items-center justify-center text-[#0F766E] shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-mono font-bold text-[#475569] uppercase tracking-wider">Email Us Directly</div>
                <a href={`mailto:${settings.email}`} className="text-base font-bold text-[#0F172A] mt-1 hover:text-[#0F766E] transition block">
                  {settings.email}
                </a>
                <div className="text-xs text-[#0F766E] font-medium mt-0.5">Response within 4 hours</div>
              </div>
            </div>

            <div className="arshio-card p-6 flex items-start gap-4 shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#0D9488]/10 border border-[#0D9488]/25 flex items-center justify-center text-[#0F766E] shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-mono font-bold text-[#475569] uppercase tracking-wider">Call or WhatsApp</div>
                <a href={`tel:${settings.phone}`} className="text-base font-bold text-[#0F172A] mt-1 hover:text-[#0F766E] transition block">
                  {settings.phone}
                </a>
                <div className="text-xs text-[#0F766E] font-medium mt-0.5">Mon–Fri, 9am – 8pm</div>
              </div>
            </div>

            <div className="arshio-card p-6 flex items-start gap-4 shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#0D9488]/10 border border-[#0D9488]/25 flex items-center justify-center text-[#0F766E] shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-mono font-bold text-[#475569] uppercase tracking-wider">Global Locations</div>
                <div className="text-base font-bold text-[#0F172A] mt-1">{settings.address}</div>
                <div className="text-xs text-[#475569] mt-0.5">Remote & In-Person Strategy</div>
              </div>
            </div>
          </div>
        </section>

        <ContactForm />
      </main>

      <Footer />
    </div>
  );
}
