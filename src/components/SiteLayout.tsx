import { Link, useRouterState } from "@tanstack/react-router";
import { Sparkles, LogOut, LifeBuoy, Crown, Ticket, ShieldCheck, Clock } from "lucide-react";
import { useApp } from "@/lib/store";
import { ReactNode } from "react";

const DISCORD_URL = "https://discord.gg/R5QSAqkecp";

function IndiaFlag() {
  return (
    <svg viewBox="0 0 225 150" className="w-7 h-5 rounded shadow-sm border border-black/5 flex-shrink-0" aria-label="India Flag">
      <rect width="225" height="50" fill="#FF9933" />
      <rect y="50" width="225" height="50" fill="#FFFFFF" />
      <rect y="100" width="225" height="50" fill="#128807" />
      <circle cx="112.5" cy="75" r="15" fill="none" stroke="#000080" strokeWidth="2.5" />
      <circle cx="112.5" cy="75" r="2.5" fill="#000080" />
      <path d="M112.5,60 L112.5,90 M97.5,75 L127.5,75 M101.9,64.4 L123.1,85.6 M101.9,85.6 L123.1,64.4" stroke="#000080" strokeWidth="1" />
    </svg>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useApp();
  const path = useRouterState({ select: s => s.location.pathname });

  const nav = [
    { to: "/", label: "Home" },
    { to: "/plans", label: "Plans" },
    { to: "/about", label: "About" },
    { to: "/tos", label: "TOS" },
    { to: "/orders", label: "My Orders" },
  ];

  const userInitial = user ? user.email.charAt(0).toUpperCase() : "";
  const displayEmail = user ? (user.email.length > 20 ? user.email.slice(0, 16) + "..." : user.email) : "";

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-petal group-hover:scale-105 transition">
              <Sparkles className="w-4 h-4 text-primary-foreground" strokeWidth={2.5} />
            </div>
            <h1 className="font-display text-2xl leading-none font-extrabold">MexBots<span className="text-primary text-xs align-top font-bold">™</span></h1>
          </Link>

          <nav className="hidden md:flex items-center gap-1.5">
            {nav.map(n => {
              const active = n.to === "/" ? path === "/" : path.startsWith(n.to);
              return (
                <Link key={n.to} to={n.to} className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition ${active ? "bg-[#FFF0F2] text-primary" : "text-muted-foreground hover:text-foreground"}`}>
                  {n.label}
                </Link>
              );
            })}
            {user?.isAdmin && (
              <>
                <Link to="/admin/coupons" className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide flex items-center gap-1.5 transition ${path.startsWith("/admin/coupons") ? "bg-[#FFF0F2] text-primary" : "text-muted-foreground hover:text-foreground hover:bg-[#FFF0F2]/40"}`}>
                  <Ticket className="w-3.5 h-3.5 text-primary" /> Coupons
                </Link>
                <Link to="/admin/queue" className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide flex items-center gap-1.5 transition ${path.startsWith("/admin/queue") ? "bg-[#FFF0F2] text-primary" : "text-muted-foreground hover:text-foreground hover:bg-[#FFF0F2]/40"}`}>
                  <Clock className="w-3.5 h-3.5 text-primary" /> Queue
                </Link>
              </>
            )}
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex items-center">
              <IndiaFlag />
            </div>

            {user ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-white shadow-sm">
                  {user.isAdmin && <Crown className="w-3 h-3 text-primary flex-shrink-0" />}
                  <div className="w-6 h-6 rounded-full bg-[#FFD1D6] flex items-center justify-center text-primary font-bold text-xs flex-shrink-0">
                    {userInitial}
                  </div>
                  <span className="text-[11px] font-semibold text-muted-foreground tracking-tight max-w-[140px] truncate">{displayEmail}</span>
                </div>
                <button onClick={logout} title="Log out" className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-[#FFF0F2] text-muted-foreground hover:text-primary transition shadow-sm">
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <Link to="/login" className="px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold shadow-petal hover:shadow-petal-lg transition">
                Sign in
              </Link>
            )}
          </div>
        </div>

        {/* mobile nav */}
        <nav className="md:hidden border-t border-border bg-white/50 px-3 py-2 flex gap-1 overflow-x-auto">
          {nav.map(n => {
            const active = n.to === "/" ? path === "/" : path.startsWith(n.to);
            return (
              <Link key={n.to} to={n.to} className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap ${active ? "bg-[#FFF0F2] text-primary" : "text-muted-foreground"}`}>
                {n.label}
              </Link>
            );
          })}
          {user?.isAdmin && (
            <>
              <Link to="/admin/coupons" className="px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap text-primary flex items-center gap-1"><Ticket className="w-3 h-3" /> Coupons</Link>
              <Link to="/admin/queue" className="px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap text-primary flex items-center gap-1"><Clock className="w-3 h-3" /> Queue</Link>
            </>
          )}
        </nav>
      </header>

      <main className="flex-1 animate-page-in">{children}</main>

      <footer className="mt-20 border-t border-border bg-gradient-to-b from-transparent to-blush/40">
        <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-petal">
                <Sparkles className="w-4 h-4 text-primary-foreground" strokeWidth={2.5} />
              </div>
              <h3 className="font-display text-2xl">MexBots<span className="text-primary text-sm align-top">™</span></h3>
            </div>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              Premium Discord bots and server setups, built for creators and gaming communities. Simple, fast, and friendly.
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-primary font-semibold mb-3">Explore</p>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-muted-foreground hover:text-primary">Home</Link></li>
              <li><Link to="/plans" className="text-muted-foreground hover:text-primary">Plans</Link></li>
              <li><Link to="/about" className="text-muted-foreground hover:text-primary">About</Link></li>
              <li><Link to="/tos" className="text-muted-foreground hover:text-primary">Terms</Link></li>
              <li><Link to="/orders" className="text-muted-foreground hover:text-primary">My Orders</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-primary font-semibold mb-3">Need help?</p>
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-full text-sm font-medium shadow-petal hover:shadow-petal-lg transition"
            >
              <LifeBuoy className="w-4 h-4" /> Want Support?
            </a>
            <p className="text-xs text-muted-foreground mt-3">Open a ticket on our Discord — staff reply fast.</p>
          </div>
        </div>
        <div className="border-t border-border">
          <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} MexBots™ — Crafted with care.</p>
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="hover:text-primary">discord.gg/R5QSAqkecp</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export { DISCORD_URL };




