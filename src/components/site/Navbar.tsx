import { useEffect, useState } from "react";
import { Menu, X, LayoutDashboard, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

const links = [
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Process", to: "/process" },
  { label: "Pricing", to: "/pricing" },
  { label: "About", to: "/about" },
];

export function Navbar() {
  const [mobile, setMobile] = useState(false);
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSignedIn(!!data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => setSignedIn(!!session));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (mobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  return (
    <header className="section-dark sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[#091124]/95 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        {/* Left: Official Arshio Brand Logo */}
        <div className="flex-1 flex items-center justify-start">
          <Link
            to="/"
            className="flex items-center group py-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
            aria-label="Arshio Home"
          >
            <img
              src="/arshio-logo.png?v=2"
              alt="Arshio"
              width={160}
              height={50}
              className="h-10 sm:h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </Link>
        </div>

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex shrink-0 items-center gap-1 bg-[#111C38] p-1.5 rounded-xl border border-[#1E293B]"
        >
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              className="whitespace-nowrap px-4 py-2 text-sm font-medium text-[#CBD5E1] hover:text-[#F8FAFC] rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
              activeProps={{
                className:
                  "whitespace-nowrap px-4 py-2 text-sm font-semibold text-[#2DD4BF] bg-[#091124] border border-[#2DD4BF]/30 rounded-lg",
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right: Desktop CTA */}
        <div className="hidden lg:flex flex-1 items-center justify-end gap-3">
          {signedIn && (
            <Link
              to="/app"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#CBD5E1] hover:text-[#F8FAFC] px-3.5 py-2 rounded-lg border border-[#1E293B] bg-[#111C38] hover:border-[#2DD4BF]/40 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
            >
              <LayoutDashboard className="w-4 h-4 text-[#2DD4BF]" /> Portal
            </Link>
          )}
          <Link
            to="/contact"
            className="arshio-btn-primary px-5 py-2.5 text-sm font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#091124]"
          >
            Start Project <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="lg:hidden">
          <button
            className="p-2.5 text-[#CBD5E1] hover:text-[#F8FAFC] rounded-lg bg-[#111C38] border border-[#1E293B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
            onClick={() => setMobile(!mobile)}
            aria-label={mobile ? "Close Menu" : "Open Menu"}
            aria-expanded={mobile}
          >
            {mobile ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobile && (
        <div className="lg:hidden border-t border-[#1E293B] bg-[#091124] px-5 sm:px-6 py-5 space-y-2 max-h-[calc(100vh-5rem)] overflow-y-auto">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              onClick={() => setMobile(false)}
              className="block text-base font-medium text-[#CBD5E1] hover:text-[#2DD4BF] py-3 border-b border-[#1E293B] transition-colors"
              activeProps={{ className: "block text-base font-semibold text-[#2DD4BF] py-3 border-b border-[#1E293B]" }}
            >
              {l.label}
            </Link>
          ))}
          <div className="pt-3 space-y-3">
            {signedIn && (
              <Link
                to="/app"
                onClick={() => setMobile(false)}
                className="flex items-center justify-center gap-2 text-sm font-semibold text-[#F8FAFC] py-3 rounded-lg border border-[#1E293B] bg-[#111C38]"
              >
                <LayoutDashboard className="w-4 h-4 text-[#2DD4BF]" /> Client Portal
              </Link>
            )}
            <Link
              to="/contact"
              onClick={() => setMobile(false)}
              className="arshio-btn-primary w-full py-3 text-sm font-semibold"
            >
              Start Project <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
