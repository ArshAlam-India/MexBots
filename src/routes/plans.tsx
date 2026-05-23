import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ArrowRight, Bot, Server, Users, Clock, ShieldCheck } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { PLANS, Plan } from "@/lib/store";
import { useState } from "react";

export const Route = createFileRoute("/plans")({
  head: () => ({
    meta: [
      { title: "Plans — MexBots™" },
      { name: "description", content: "All MexBots plans: Discord bots and full server setups. Pick what fits and check out fast." },
      { property: "og:title", content: "MexBots Plans" },
      { property: "og:description", content: "Bots and server setups starting at ₹99." },
    ],
  }),
  component: PlansPage,
});

function PlansPage() {
  const [filter, setFilter] = useState<"all" | "bot" | "server">("all");
  const list = PLANS.filter(p => filter === "all" || p.category === filter);

  return (
    <SiteLayout>
      <section className="max-w-7xl mx-auto px-6 pt-14 pb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-primary font-bold mb-3">Our plans</p>
        <h2 className="font-display text-5xl md:text-6xl mb-4 font-black">Pick your <em className="text-primary not-italic font-black">vibe</em>.</h2>
        <p className="text-muted-foreground max-w-2xl text-lg font-medium">Every plan is hand-built. Hover for a sparkle, click Purchase when you're ready.</p>

        <div className="mt-8 inline-flex p-1 bg-white border border-border rounded-full shadow-petal">
          {[
            { k: "all", label: "All Plans" },
            { k: "bot", label: "Discord Bots", icon: Bot },
            { k: "server", label: "Server Setups", icon: Server },
          ].map((f: any) => {
            const active = filter === f.k;
            return (
              <button
                key={f.k}
                onClick={() => setFilter(f.k)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition cursor-pointer ${active ? "bg-primary text-primary-foreground shadow-petal" : "text-muted-foreground hover:text-foreground hover:bg-[#FFF0F2]/40"}`}
              >
                {f.icon && <f.icon className="w-4 h-4" />}
                {f.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="max-w-7xl mx-auto px-6 pb-10">
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-card border border-border rounded-2xl p-5 shadow-petal flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blush flex items-center justify-center flex-shrink-0">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-display text-xl leading-none font-black">500+</p>
              <p className="text-xs text-muted-foreground font-semibold">Happy Customers</p>
            </div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-5 shadow-petal flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blush flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-display text-xl leading-none font-black">24/7</p>
              <p className="text-xs text-muted-foreground font-semibold">Support Online</p>
            </div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-5 shadow-petal flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blush flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-display text-xl leading-none font-black">100%</p>
              <p className="text-xs text-muted-foreground font-semibold">Safe Payment</p>
            </div>
          </div>
        </div>
      </section>

      {/* PLAN GRID - Vertical cards */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map(p => <PlanCard key={p.id} plan={p} />)}
        </div>
      </section>
    </SiteLayout>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  const Icon = plan.icon;
  return (
    <article className="glint group relative bg-card border border-border rounded-2xl shadow-petal hover:shadow-petal-lg hover:-translate-y-1 transition-all overflow-hidden flex flex-col duration-300">
      <div className="p-6 flex-1 flex flex-col relative z-[2]">
        {/* Top */}
        <div className="flex items-center justify-between mb-5">
          <div className="w-12 h-12 rounded-2xl bg-blush flex items-center justify-center shadow-petal">
            <Icon className="w-6 h-6 text-primary" strokeWidth={2} />
          </div>
          {plan.badge ? (
            <span className="text-[10px] uppercase tracking-wider bg-primary text-primary-foreground px-2.5 py-1 rounded-full font-bold">{plan.badge}</span>
          ) : (
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">{plan.category === "bot" ? "Discord Bot" : "Server Setup"}</span>
          )}
        </div>

        {/* Name + Tagline */}
        <h3 className="font-display text-2xl mb-1.5 font-black">{plan.name}</h3>
        <p className="text-sm text-muted-foreground mb-5 font-medium">{plan.tagline}</p>

        {/* Features */}
        <ul className="space-y-2.5 mb-6 flex-1">
          {plan.features.map((f, i) => (
            <li key={i} className="flex gap-2 text-sm text-muted-foreground font-semibold">
              <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" strokeWidth={2.5} />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div>
            <div className="font-display text-3.5xl text-primary leading-none font-black">₹{plan.price}</div>
            <p className="text-[10px] text-muted-foreground mt-1 font-semibold">One-time payment</p>
          </div>
          <Link
            to="/billing/$planId"
            params={{ planId: plan.id }}
            className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-bold shadow-petal hover:shadow-petal-lg transition hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap cursor-pointer"
          >
            Purchase <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
