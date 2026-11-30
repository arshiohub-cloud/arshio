import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Mail, Lock, User, Sparkles, Shield, UserRound } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign In — Arshio" },
      { name: "description", content: "Sign in to your Arshio client or admin workspace." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AuthPage,
});

type Panel = "client" | "admin";

function AuthPage() {
  const navigate = useNavigate();

  const [panel, setPanel] = useState<Panel>("client");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) return;
      supabase
        .rpc("has_role", { _user_id: data.user.id, _role: "admin" })
        .then(({ data: isAdmin }) => {
          navigate({ to: isAdmin ? "/admin/dashboard" : "/app", replace: true });
        });
    });
  }, [navigate]);

  const switchPanel = (next: Panel) => {
    setPanel(next);
    setMode("signin");
    setError(null);
    setInfo(null);
    setEmail("");
    setPassword("");
    setName("");
  };

  async function adminSignIn(em: string, pw: string) {
    const { data, error: signInErr } = await supabase.auth.signInWithPassword({
      email: em.trim().toLowerCase(),
      password: pw,
    });
    if (signInErr || !data.user) {
      throw new Error(signInErr?.message ?? "Sign in failed");
    }
    const { data: isAdmin, error: roleErr } = await supabase.rpc("has_role", {
      _user_id: data.user.id,
      _role: "admin",
    });
    if (roleErr) throw new Error(roleErr.message);
    if (!isAdmin) {
      await supabase.auth.signOut();
      throw new Error("This account does not have admin access.");
    }
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setInfo(null);
    try {
      if (panel === "admin") {
        await adminSignIn(email, password);
        navigate({ to: "/admin/dashboard", replace: true });
      } else if (mode === "signup") {
        const { error: signUpErr } = await supabase.auth.signUp({
          email: email.trim().toLowerCase(),
          password,
          options: {
            emailRedirectTo: window.location.origin + "/app",
            data: { full_name: name },
          },
        });
        if (signUpErr) throw signUpErr;
        setInfo("Account created. Signing you in…");
        const { error: sErr } = await supabase.auth.signInWithPassword({
          email: email.trim().toLowerCase(),
          password,
        });
        if (sErr) {
          setInfo("Account created. Please check your email and sign in.");
          setMode("signin");
        } else {
          navigate({ to: "/app" });
        }
      } else {
        const { error: signInErr } = await supabase.auth.signInWithPassword({
          email: email.trim().toLowerCase(),
          password,
        });
        if (signInErr) throw signInErr;
        navigate({ to: "/app" });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const isAdmin = panel === "admin";
  const accentFrom = isAdmin ? "#2DD4BF" : "#0D9488";
  const accentTo = isAdmin ? "#06B6D4" : "#0F766E";

  return (
    <div
      className="min-h-screen w-full flex bg-[#091124] text-[#F8FAFC]"
      style={{ fontFamily: "Inter, system-ui, sans-serif" }}
    >
      <div className="hidden lg:flex relative w-1/2 items-center justify-center bg-[#111C38] overflow-hidden border-r border-[#1E293B]">
        <div className="relative z-10 p-14 max-w-lg">
          <div className="mb-10 flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${accentFrom}, ${accentTo})` }}
            >
              <Sparkles className="w-4 h-4 text-[#091124]" />
            </div>
            <span className="font-semibold text-lg tracking-tight">Arshio</span>
          </div>

          <h2 className="text-4xl font-bold leading-[1.15] tracking-tight mb-5">
            AI Automation &amp; Business Software{" "}
            <span className="text-[#2DD4BF]">Workspace</span>
          </h2>
          <p className="text-[#CBD5E1] leading-relaxed text-[15px]">
            Sign in to your workspace to track project milestones, manage inquiries, and collaborate with the Arshio team.
          </p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10 relative">
        <Link
          to="/"
          className="absolute top-6 left-6 text-xs text-[#CBD5E1] hover:text-[#2DD4BF] transition-colors"
        >
          ← Back to site
        </Link>

        <div className="w-full max-w-md space-y-7">
          <div className="text-left">
            <h1 className="text-2xl font-bold tracking-tight">
              {isAdmin
                ? "Admin sign in"
                : mode === "signin"
                  ? "Welcome back"
                  : "Create your account"}
            </h1>
            <p className="text-[#CBD5E1] mt-2 text-sm">
              {isAdmin
                ? "Arshio operations console."
                : mode === "signin"
                  ? "Enter your credentials to access your workspace."
                  : "Get a dashboard for your active Arshio engagement."}
            </p>
          </div>

          <div className="p-1 bg-[#111C38] border border-[#1E293B] rounded-xl flex">
            <button
              type="button"
              onClick={() => switchPanel("client")}
              className={`flex-1 inline-flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-lg transition-all cursor-pointer ${
                !isAdmin ? "bg-[#091124] text-white" : "text-[#CBD5E1] hover:text-white"
              }`}
            >
              <UserRound className="w-4 h-4" /> Client
            </button>
            <button
              type="button"
              onClick={() => switchPanel("admin")}
              className={`flex-1 inline-flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-lg transition-all cursor-pointer ${
                isAdmin ? "bg-[#091124] text-white" : "text-[#CBD5E1] hover:text-white"
              }`}
            >
              <Shield className="w-4 h-4" /> Admin
            </button>
          </div>

          <form onSubmit={submit} className="space-y-5">
            {!isAdmin && mode === "signup" && (
              <div className="space-y-2">
                <label className="text-[11px] font-medium text-[#CBD5E1] uppercase tracking-wider ml-1">
                  Full name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-[#111C38] border border-[#1E293B] rounded-xl text-sm focus:outline-none focus:border-[#2DD4BF]"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[11px] font-medium text-[#CBD5E1] uppercase tracking-wider ml-1">
                Email address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  required
                  className="w-full pl-10 pr-4 py-3 bg-[#111C38] border border-[#1E293B] rounded-xl text-sm focus:outline-none focus:border-[#2DD4BF]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-medium text-[#CBD5E1] uppercase tracking-wider ml-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  minLength={8}
                  required
                  className="w-full pl-10 pr-4 py-3 bg-[#111C38] border border-[#1E293B] rounded-xl text-sm focus:outline-none focus:border-[#2DD4BF]"
                />
              </div>
            </div>

            {error && (
              <p role="alert" className="text-xs text-rose-300 bg-[#DC2626]/10 border border-[#DC2626]/30 rounded-md px-3 py-2">
                {error}
              </p>
            )}
            {info && (
              <p className="text-xs text-emerald-300 bg-[#059669]/10 border border-[#059669]/30 rounded-md px-3 py-2">
                {info}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 text-[#091124] bg-[#2DD4BF] hover:bg-[#14B8A6] font-bold rounded-xl transition-colors disabled:opacity-50 cursor-pointer"
            >
              {loading
                ? "Please wait…"
                : isAdmin
                  ? "Sign in to admin"
                  : mode === "signin"
                    ? "Sign in to account"
                    : "Create account"}
            </button>
          </form>

          {!isAdmin && (
            <button
              type="button"
              onClick={() => {
                setMode(mode === "signin" ? "signup" : "signin");
                setError(null);
                setInfo(null);
              }}
              className="w-full text-sm text-[#CBD5E1] hover:text-white transition-colors cursor-pointer"
            >
              {mode === "signin"
                ? "Don't have an account? Create one"
                : "Already have an account? Sign in"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
