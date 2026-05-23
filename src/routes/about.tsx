import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Heart, Sparkles, ChevronDown } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — MexBots™" },
      { name: "description", content: "Who we are at MexBots — a small team building Discord bots and server setups for gaming communities." },
      { property: "og:title", content: "About MexBots" },
      { property: "og:description", content: "A small team. Big love for Discord." },
    ],
  }),
  component: AboutPage,
});

const FAQS = [
  { q: "How do I pay?", a: "We only take Google Play redeem codes. After picking a plan, paste your 16-digit code on the billing page and submit. Easy." },
  { q: "How long until I get my bot or server?", a: "Most orders are checked and delivered within a few hours. Bigger setups (like custom bots) can take 1–3 days — we'll keep you posted in our Discord." },
  { q: "Can I get a refund?", a: "Since digital codes can't really be returned, all sales are final once the code is verified. If something goes wrong on our side, we'll always make it right." },
  { q: "I need help — where do I go?", a: "Click the 'Want Support?' button in the footer. It opens our Discord, where our staff replies super fast." },
  { q: "Do I need to be tech-savvy?", a: "Nope! Most of our plans are hands-off. We handle the setup. You just enjoy your shiny new bot or server." },
];

function AboutPage() {
  return (
    <SiteLayout>
      <section className="max-w-4xl mx-auto px-6 pt-16 pb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-border shadow-petal text-xs font-bold text-primary mb-6">
          <Heart className="w-3.5 h-3.5 animate-pulse" /> Made with love
        </div>
        <h2 className="font-display text-5xl md:text-6xl mb-8 font-black">About <em className="text-primary not-italic font-black">MexBots</em>.</h2>

        <div className="space-y-5 text-lg text-muted-foreground leading-relaxed font-medium">
          <p>
            Hey! We're a small crew of Discord nerds who got tired of seeing servers with messy setups and broken bots. So we started building clean, ready-to-go bots and server templates for gamers, creators, and small communities — the stuff <em>we</em> wished existed.
          </p>
          <p>
            Everything we sell is hand-built and tested. No sketchy bots, no copy-paste setups. Whether you grab the ₹99 starter or the ₹999 mythic bundle, you're getting something we actually put care into. Got questions? Just hop into our Discord, our staff is usually online and ready to help.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-primary" />
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-bold">Frequently asked</p>
        </div>
        <h3 className="font-display text-4xl mb-8 font-black">FAQs</h3>

        <div className="space-y-3">
          {FAQS.map((f, i) => <FaqItem key={i} q={f.q} a={f.a} />)}
        </div>
      </section>
    </SiteLayout>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-card border border-border rounded-2xl shadow-petal overflow-hidden transition-all duration-300">
      <button onClick={() => setOpen(o => !o)} className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-blush/30 transition-colors">
        <span className="font-bold text-foreground text-sm sm:text-base">{q}</span>
        <ChevronDown className={`w-4 h-4 text-primary transition-transform duration-300 flex-shrink-0 ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`grid transition-all duration-300 ease-in-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <div className="px-5 pb-5 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/10 pt-3">
            {a}
          </div>
        </div>
      </div>
    </div>
  );
}
