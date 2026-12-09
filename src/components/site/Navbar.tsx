import { useEffect, useState } from "react";
import { Menu, X, LayoutDashboard, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { useBrandAssets } from "@/lib/brand-assets-cms";

const links = [
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Process", to: "/process" },
  { label: "Get a Quote", to: "/contact" },
  { label: "About", to: "/about" },
];

export function Navbar() {
  const [mobile, setMobile] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const { logoUrl } = useBrandAssets();

  useEffect(() => {
    let mounted = true;
    const syncAdminState = async (userId?: string) => {
      if (!userId) {
        if (mounted) setIsAdmin(false);
        return;
      }
      const { data } = await supabase.rpc("has_role", {
        _user_id: userId,
        _role: "admin",
      });
      if (mounted) setIsAdmin(Boolean(data));
    };

    supabase.auth.getSession().then(({ data }) => {
      void syncAdminState(data.session?.user?.id);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      void syncAdminState(session?.user?.id);
    });
    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  // Prevent background scroll when mobile menu is active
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
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#070d1e]/95 backdrop-blur-xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        {/* Left: Official Arshio Brand Logo */}
        <div className="flex-1 flex items-center justify-start">
          <Link to="/" className="flex items-center group py-1.5" aria-label="Arshio Home">
            <img
              src={logoUrl}
              alt="Arshio"
              width={140}
              height={32}
              className="h-7 sm:h-8 w-auto max-w-[140px] object-contain transition-transform duration-300 group-hover:scale-105 filter drop-shadow-[0_0_12px_rgba(39,226,196,0.2)]"
            />
          </Link>
        </div>

        {/* Center: Desktop Navigation (Single-line Pill, Centered, Never Wraps) */}
        <nav className="hidden lg:flex shrink-0 items-center gap-1 bg-[#0b132b]/90 p-1.5 rounded-full border border-slate-800 shadow-inner">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              className="whitespace-nowrap px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white rounded-full transition-all duration-200"
              activeProps={{
                className: "whitespace-nowrap px-4 py-2 text-sm font-bold text-[#27e2c4] bg-[#131f37] border border-[#27e2c4]/40 shadow-sm",
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right: Desktop CTA Action (Right-Aligned, Balanced) */}
        <div className="hidden lg:flex flex-1 items-center justify-end gap-3">
          {isAdmin && (
            <Link
              to="/admin/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white px-3 py-2 rounded-xl border border-slate-800 bg-[#0b132b] hover:bg-[#131f37] transition-all whitespace-nowrap"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#27e2c4]" /> Portal
            </Link>
          )}
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 text-sm font-extrabold text-slate-950 bg-[#27e2c4] hover:bg-[#1fd6b9] px-6 py-2.5 rounded-full shadow-lg shadow-[#27e2c4]/25 transition-all duration-200 hover:scale-105 active:scale-95 whitespace-nowrap"
          >
            Start Project <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="lg:hidden">
          <button
            className="p-2.5 text-slate-300 hover:text-white rounded-xl bg-[#0b132b] border border-slate-800 cursor-pointer"
            onClick={() => setMobile(!mobile)}
            aria-label={mobile ? "Close Menu" : "Open Menu"}
          >
            {mobile ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu with Clean, Focused Experience */}
      {mobile && (
        <div className="lg:hidden border-t border-slate-800 bg-[#070d1e]/98 backdrop-blur-2xl px-5 sm:px-6 py-5 space-y-3 max-h-[calc(100vh-5rem)] overflow-y-auto">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              onClick={() => setMobile(false)}
              className="block text-base font-semibold text-slate-200 hover:text-[#27e2c4] py-3 border-b border-slate-800/60 transition-colors"
              activeProps={{ className: "text-[#27e2c4] font-bold" }}
            >
              {l.label}
            </Link>
          ))}
          <div className="pt-3 space-y-3">
            {isAdmin && (
              <Link
                to="/admin/dashboard"
                onClick={() => setMobile(false)}
                className="flex items-center justify-center gap-2 text-sm font-semibold text-white py-3 rounded-xl border border-slate-800 bg-[#0b132b]"
              >
                <LayoutDashboard className="w-4 h-4 text-[#27e2c4]" /> Admin Portal
              </Link>
            )}
            <Link
              to="/contact"
              onClick={() => setMobile(false)}
              className="flex items-center justify-center gap-2 text-sm font-extrabold text-slate-950 bg-[#27e2c4] py-3.5 rounded-xl shadow-lg shadow-[#27e2c4]/25"
            >
              Start Project <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
