import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, Phone, MapPin, Linkedin, Instagram, Youtube, Globe, Facebook, Share2 } from "lucide-react";
import { NAV_LINKS } from "@/data/navigation";
import { SERVICES } from "@/data/services";
import { Reveal } from "./Reveal";
import { useSiteSettings } from "@/lib/cms-store";
import { useBrandAssets } from "@/lib/brand-assets-cms";
import { usePublishedSocialLinks } from "@/lib/social-links-cms";

const iconMap: Record<string, typeof Globe> = {
  linkedin: Linkedin,
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
  x: Share2,
  website: Globe,
};

/**
 * Footer — Multi-column glass footer with newsletter, links, and giant wordmark.
 */
export function Footer() {
  const [settings] = useSiteSettings();
  const { logoUrl } = useBrandAssets();
  const { links: socialLinks } = usePublishedSocialLinks();
  return (
    <footer className="relative mt-0 overflow-hidden">
      {/* Top divider */}
      <div className="section-divider" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 pt-20 pb-12">
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {/* Col 1: Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <Link to="/" className="inline-block group" aria-label="Arshio Home">
                <img
                  src={logoUrl}
                  alt="Arshio"
                  width={130}
                  height={32}
                  className="h-7 sm:h-8 w-auto max-w-[130px] object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </Link>
              <p className="mt-4 text-sm text-white/50 leading-relaxed max-w-xs">
                AI automation and business software built for growing teams. Tailored proposals, clear project scope, and transparent communication.
              </p>
              <div className="mt-6">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2DE0C6] px-4 py-2 text-xs sm:text-sm font-semibold text-[#050A18] hover:bg-[#2DE0C6]/90 transition-colors"
                >
                  <span>Request a Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Col 2: Quick Links */}
            <div>
              <h3 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-white/50 hover:text-[#2DE0C6] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Services */}
            <div>
              <h3 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-4">
                Services
              </h3>
              <ul className="space-y-2.5">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link
                      to={`/services`}
                      className="text-sm text-white/50 hover:text-[#2DE0C6] transition-colors"
                    >
                      {s.title.split(" & ")[0]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Contact */}
            <div>
              <h3 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-4">
                Contact
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm text-white/50">
                  <Mail className="h-4 w-4 mt-0.5 text-[#2DE0C6]/60 shrink-0" />
                  <a href={`mailto:${settings.email}`} className="hover:text-[#2DE0C6] transition-colors">
                    {settings.email}
                  </a>
                </li>
                <li className="flex items-start gap-2 text-sm text-white/50">
                  <Phone className="h-4 w-4 mt-0.5 text-[#2DE0C6]/60 shrink-0" />
                  <a href={`tel:${settings.phone}`} className="hover:text-[#2DE0C6] transition-colors">
                    {settings.phone}
                  </a>
                </li>
                <li className="flex items-start gap-2 text-sm text-white/50">
                  <MapPin className="h-4 w-4 mt-0.5 text-[#2DE0C6]/60 shrink-0" />
                  <span>{settings.address}</span>
                </li>
              </ul>
              {/* Social Icons */}
              {socialLinks.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-3">
                  {socialLinks.map((social) => {
                    if (!social.url) return null;
                    const Icon = iconMap[social.platform] || Globe;
                    return (
                      <a
                        key={social.platform}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center h-9 w-9 rounded-lg bg-white/5 border border-white/8 text-white/50 hover:text-[#2DE0C6] hover:border-[#2DE0C6]/30 transition-all"
                        aria-label={social.label}
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </Reveal>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Arshio Digital Agency. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-white/50">
            <Link to="/privacy" className="hover:text-[#2DE0C6] transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#2DE0C6] transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>

      {/* Giant decorative wordmark */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 select-none pointer-events-none"
        aria-hidden="true"
      >
        <span
          className="block text-[12vw] sm:text-[10vw] font-extrabold font-display uppercase tracking-[0.15em] text-white/[0.02] leading-none whitespace-nowrap"
        >
          ARSHIO
        </span>
      </div>
    </footer>
  );
}
