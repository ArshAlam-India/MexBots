import { createFileRoute, Link, useNavigate, useSearch } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useApp } from "@/lib/store";
import { useState } from "react";
import { LogIn, UserPlus, Sparkles } from "lucide-react";

export const Route = createFileRoute("/login")({
  validateSearch: (s: Record<string, unknown>) => ({ redirect: typeof s.redirect === "string" ? s.redirect : "/" }),
  head: () => ({ meta: [{ title: "Sign in - MexBots" }] }),
  component: LoginPage,
});

function LoginPage() {
  const { user, login, signup } = useApp();
  const navigate = useNavigate();
  const { redirect } = useSearch({ from: "/login" });
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  if (user) {
    return (
      <SiteLayout>
        <section className="max-w-md mx-auto px-6 py-24 text-center animate-page-in">
          <h2 className="font-display text-4xl mb-3">You're signed in</h2>
          <p className="text-muted-foreground mb-6">As {user.email}</p>
          <Link to="/plans" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium shadow-petal">Go to Plans</Link>
        </section>
      </SiteLayout>
    );
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    if (!acceptedTerms) {
      setErr("Please accept our Terms of Service before signing in or creating an account.");
      return;
    }
    const fn = mode === "login" ? login : signup;
    const error = fn(email, pw);
    if (error) { setErr(error); return; }
    navigate({ to: redirect || "/" });
  }

  return (
    <SiteLayout>
      <section className="max-w-md mx-auto px-6 py-16 animate-page-in">
        <div className="bg-card border border-border rounded-3xl p-8 md:p-10 shadow-petal-lg smooth-card">
          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-petal mb-5">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <h2 className="font-display text-4xl mb-2 font-black">{mode === "login" ? "Welcome back" : "Create account"}</h2>
          <p className="text-sm text-muted-foreground mb-6 font-medium">
            {mode === "login" ? "Sign in to grab plans and track orders." : "Quick & free - just an email and password."}
          </p>

          <form onSubmit={submit} className="space-y-4">
            <label className="block">
              <span className="text-xs font-medium text-muted-foreground mb-1.5 block">Email</span>
              <input
                type="email" required value={email} onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-blush border border-border focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/15 transition text-sm"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-muted-foreground mb-1.5 block">Password</span>
              <input
                type="password" required value={pw} onChange={e => setPw(e.target.value)}
                placeholder="Password"
                className="w-full px-4 py-3 rounded-xl bg-blush border border-border focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/15 transition text-sm"
              />
            </label>

            <label className="flex items-start gap-3 rounded-xl border border-border bg-blush/40 px-3 py-3 text-sm text-muted-foreground">
              <input type="checkbox" checked={acceptedTerms} onChange={e => setAcceptedTerms(e.target.checked)} className="mt-0.5 accent-[var(--color-primary)]" />
              <span>
                I accept MexBots Terms of Service. You can read the full terms on the <Link to="/tos" className="font-bold text-primary underline underline-offset-4">TOS page</Link>.
              </span>
            </label>

            {err && <p className="text-sm text-primary bg-rose-soft/40 border border-primary/20 rounded-xl px-3 py-2">{err}</p>}

            <button type="submit" className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-medium py-3.5 rounded-xl shadow-petal hover:shadow-petal-lg transition hover:scale-[1.01] active:scale-[0.99]">
              {mode === "login" ? <><LogIn className="w-4 h-4" /> Sign in</> : <><UserPlus className="w-4 h-4" /> Sign up</>}
            </button>
          </form>

          <p className="text-sm text-center text-muted-foreground mt-6">
            {mode === "login" ? "New here?" : "Already have an account?"}{" "}
            <button onClick={() => { setMode(mode === "login" ? "signup" : "login"); setErr(null); }} className="text-primary font-medium hover:underline underline-offset-4">
              {mode === "login" ? "Create account" : "Sign in"}
            </button>
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}
