import React, { useState, useRef, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { 
  Bot, Server, Sparkles, ArrowRight, ShieldCheck, Zap, Heart, 
  Users, Clock, BadgeCheck, Ticket, ListOrdered, 
  Plus, Check, X, Trash2, Tag
} from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { PLANS, useApp } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MexBots™ — Premium Discord Bots & Server Setups" },
      { name: "description", content: "Discord bots and full server setups made simple. Pick a plan, pay with a Google Play code, get hooked up fast." },
      { property: "og:title", content: "MexBots™ — Premium Discord Bots" },
      { property: "og:description", content: "Bots, servers, hosting. Built for gamers and creators." },
    ],
  }),
  component: HomePage,
});

function IndiaWatermark() {
  return (
    <div className="absolute -left-16 top-1/2 -translate-y-1/2 w-[340px] h-[340px] opacity-15 pointer-events-none animate-pulse-slow z-0 select-none">
      <svg viewBox="0 0 200 200" className="w-full h-full text-[#FF9933]/50" fill="currentColor">
        {/* Outer Wheel (Ashoka Chakra inspired) */}
        <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="100" cy="100" r="85" fill="none" stroke="currentColor" strokeWidth="0.5" />
        <circle cx="100" cy="100" r="40" fill="none" stroke="currentColor" strokeWidth="1" />
        
        {/* Spokes of Chakra */}
        {[...Array(24)].map((_, i) => {
          const angle = (i * 360) / 24;
          return (
            <line
              key={i}
              x1="100"
              y1="100"
              x2={100 + 85 * Math.cos((angle * Math.PI) / 180)}
              y2={100 + 85 * Math.sin((angle * Math.PI) / 180)}
              stroke="currentColor"
              strokeWidth="0.5"
            />
          );
        })}

        {/* Stylized Silhouette map of India */}
        <path
          d="M100,25 
             C110,25 112,35 110,40 
             C108,45 115,50 118,52 
             C121,54 125,50 128,55 
             C131,60 128,68 135,70 
             C142,72 148,80 152,85 
             C156,90 148,95 142,95 
             C136,95 132,105 130,110 
             C128,115 125,120 122,125 
             C119,130 115,138 112,145 
             C109,152 104,165 102,175 
             L98,175 
             C96,165 92,150 88,140 
             C84,130 78,125 76,120 
             C74,115 78,112 75,108 
             C72,104 60,105 58,100 
             C56,95 62,90 65,85 
             C68,80 62,75 60,70 
             C58,65 65,60 70,58 
             C75,56 80,45 85,42 
             C90,39 95,25 100,25 Z"
          fill="url(#india-gradient)"
          stroke="currentColor"
          strokeWidth="1.5"
          className="drop-shadow-lg"
        />

        <defs>
          <linearGradient id="india-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FF9933" stopOpacity="0.75" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#128807" stopOpacity="0.75" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function IPhoneMockup() {
  const [chatMessages, setChatMessages] = useState<Array<{ sender: "bot" | "user", text: string, options?: string[], id: string }>>([
    {
      sender: "bot",
      text: "Hey there! How can I help you configure your new Discord bot?\n\nSelect an option below to get started:",
      options: ["1. Setup Guide", "2. Plan Pricing", "3. Support Ticket"],
      id: "initial-bot"
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages, isTyping]);

  const handleOptionClick = (option: string) => {
    if (isTyping) return;
    
    // Add user response
    setChatMessages(prev => [...prev, { sender: "user", text: option, id: Math.random().toString() }]);
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
      let replyText = "";
      let newOptions: string[] = ["Back to Main Menu"];
      
      if (option.includes("Setup Guide")) {
        replyText = "Setting up your Discord bot is super simple:\n\n1. Pick a bot plan from our Plans page.\n2. Paste your Google Play code at checkout.\n3. Hop in our Discord server and open a ticket. Our staff will configure & host the bot for you 24/7! 🚀";
      } else if (option.includes("Plan Pricing")) {
        replyText = "We have high-performance bot plans:\n\n• Byte Core (₹99): Raw code + setup file.\n• Byte Pro (₹249): 24/7 Hosted + 1mo support.\n• Byte Elite (₹449): Hosted + 3mo support.\n• Byte Infinite (₹699): Hosted + 1yr support.\nCheck out the full specs in the plans page! 💎";
      } else if (option.includes("Support Ticket")) {
        replyText = "Need human assistance? Open a support ticket on our official Discord server at discord.gg/R5QSAqkecp.\n\nOur staff are online 24/7 and ready to help you deploy or configure! 🛠️";
      } else {
        replyText = "Let me know what else I can help you with:";
        newOptions = ["1. Setup Guide", "2. Plan Pricing", "3. Support Ticket"];
      }
      
      setChatMessages(prev => [...prev, {
        sender: "bot",
        text: replyText,
        options: newOptions,
        id: Math.random().toString()
      }]);
    }, 1200);
  };

  return (
    <div className="relative mx-auto w-[295px] sm:w-[315px] aspect-[9/18.5] bg-neutral-950 rounded-[44px] p-2.5 shadow-petal-lg border-[6px] border-neutral-800 animate-float flex flex-col overflow-hidden select-none z-10">
      {/* Screen Reflection Glass Shine */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none z-30 rounded-[34px]" />
      
      {/* Dynamic Island */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-5.5 bg-black rounded-full z-40 flex items-center justify-between px-3">
        <div className="w-1.5 h-1.5 rounded-full bg-blue-900/40" />
        <div className="w-3.5 h-1 bg-neutral-900 rounded-full" />
      </div>

      {/* Screen Frame */}
      <div className="w-full h-full bg-[#313338] rounded-[34px] overflow-hidden flex flex-col relative text-white text-left font-sans">
        {/* Status Bar */}
        <div className="h-10 pt-4 px-5 flex items-center justify-between text-[9px] font-semibold text-neutral-300 select-none bg-[#1e1f22]">
          <span>5:41</span>
          {/* Status Icons */}
          <div className="flex items-center gap-1.5">
            {/* India Flag mini icon inside status bar */}
            <svg viewBox="0 0 3 2" className="w-3.5 h-2 rounded-xs border border-white/10">
              <rect width="3" height="0.67" fill="#FF9933" />
              <rect y="0.67" width="3" height="0.67" fill="#FFFFFF" />
              <rect y="1.34" width="3" height="0.67" fill="#128807" />
            </svg>
            <div className="w-3.5 h-2 rounded-sm border border-neutral-400 p-[1px] flex items-center"><div className="w-full h-full bg-white rounded-2xs" /></div>
          </div>
        </div>

        {/* Discord Header */}
        <div className="h-12 border-b border-[#1f2023] bg-[#2b2d31] flex items-center justify-between px-3 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center relative flex-shrink-0 shadow-sm">
              <Sparkles className="w-4 h-4 text-white animate-pulse" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-500 border border-[#2b2d31]" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="font-bold text-xs">MaxBot</span>
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-[#f43f5e] fill-current" title="Verified Bot"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
              </div>
              <span className="text-[9px] text-green-400 block leading-none font-semibold">Online</span>
            </div>
          </div>
          <div className="flex items-center gap-3 text-neutral-300">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
          </div>
        </div>

        {/* Chat Area */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 space-y-4 select-text bg-[#313338] scrollbar-none">
          {chatMessages.map((msg) => (
            <div key={msg.id} className="flex gap-2.5 animate-message">
              {/* Message Avatar */}
              <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold ${msg.sender === "bot" ? "bg-primary text-white" : "bg-[#5865F2] text-white"}`}>
                {msg.sender === "bot" ? "MB" : "U"}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-1.5 mb-1 flex-wrap">
                  <span className={`font-semibold text-xs leading-none ${msg.sender === "bot" ? "text-primary" : "text-white"}`}>
                    {msg.sender === "bot" ? "MesBot" : "User"}
                  </span>
                  {msg.sender === "bot" && (
                    <span className="text-[7px] uppercase tracking-wide bg-[#5865F2] text-white px-1 py-0.5 rounded font-black leading-none">BOT</span>
                  )}
                  <span className="text-[8.5px] text-neutral-400">Today at 5:41 PM</span>
                </div>
                <div className="text-xs text-neutral-200 whitespace-pre-wrap leading-normal font-medium bg-[#2b2d31]/40 p-2.5 rounded-r-xl rounded-bl-xl border border-neutral-800/10 shadow-sm">
                  {msg.text}
                </div>
                
                {/* Options button items */}
                {msg.options && msg.options.length > 0 && (
                  <div className="mt-2.5 space-y-1.5">
                    {msg.options.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleOptionClick(opt)}
                        disabled={isTyping}
                        className="w-full text-left block bg-[#2b2d31] hover:bg-[#35373c] text-xs font-semibold py-2 px-3 rounded-lg border border-[#3f4248] hover:border-primary/50 transition text-neutral-200 hover:text-white cursor-pointer"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-2.5 items-center pl-1 animate-message">
              <div className="w-8 h-8 rounded-full bg-primary flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">
                MB
              </div>
              <div className="bg-[#2b2d31]/50 border border-neutral-800/20 px-3.5 py-2 rounded-full flex gap-1 items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-neutral-400 typing-dot" />
                <div className="w-1.5 h-1.5 rounded-full bg-neutral-400 typing-dot" />
                <div className="w-1.5 h-1.5 rounded-full bg-neutral-400 typing-dot" />
              </div>
            </div>
          )}
        </div>

        {/* Discord Chat Footer Input */}
        <div className="p-3 bg-[#313338] border-t border-[#3f4248]/10 flex-shrink-0">
          <div className="bg-[#383a40] h-9 rounded-full flex items-center justify-between px-3 gap-2 border border-[#4e5058]/10">
            <div className="flex items-center gap-2 text-neutral-400 flex-1 min-w-0">
              <div className="w-5 h-5 rounded-full bg-[#4e5058] flex items-center justify-center text-white text-xs font-bold cursor-pointer hover:bg-[#6d6f78] transition flex-shrink-0">+</div>
              <span className="text-[11px] font-semibold text-neutral-400 truncate">Message #general</span>
            </div>
            <div className="flex items-center gap-2.5 text-neutral-400 flex-shrink-0">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current cursor-pointer hover:text-white transition"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z"/></svg>
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current cursor-pointer hover:text-white transition"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z"/></svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HomePage() {
  const { user, coupons, addCoupon, deleteCoupon, orders, updateOrderStatus } = useApp();
  const [activeView, setActiveView] = useState<"home" | "coupons" | "queue">("home");
  const [newCoupon, setNewCoupon] = useState("");

  const pendingOrders = orders.filter(o => o.status === "Pending Verification");

  const featured = [
    PLANS.find(p => p.id === "bot-pro")!, 
    PLANS.find(p => p.id === "srv-elite")!, 
    PLANS.find(p => p.id === "bot-overlord")!
  ];

  const handleAddCoupon = () => {
    if (!newCoupon) return;
    addCoupon({
      code: newCoupon.trim().toUpperCase(),
      maxUses: 1,
      discount: 50,
      discountType: "amount",
      planIds: []
    });
    setNewCoupon("");
  };

  const handleUpdateOrderStatus = (id: string, status: 'Approved' | 'Rejected') => {
    updateOrderStatus(id, status);
  };

  return (
    <SiteLayout>
      {/* 2. ADMIN NAVIGATION OVERLAY (Internal State Switcher) */}
      {user?.isAdmin && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 bg-white/95 backdrop-blur-xl border border-border p-1.5 rounded-full shadow-petal">
          <button 
            onClick={() => setActiveView("home")}
            className={`px-4.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${activeView === "home" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-primary"}`}
          >
            Storefront
          </button>
          <button 
            onClick={() => setActiveView("coupons")}
            className={`px-4.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${activeView === "coupons" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-primary"}`}
          >
            Manage Coupons
          </button>
          <button 
            onClick={() => setActiveView("queue")}
            className={`px-4.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${activeView === "queue" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-primary"}`}
          >
            Verification Queue ({pendingOrders.length})
          </button>
        </div>
      )}

      {activeView === "home" && (
        <>
          {/* HERO */}
          <section className="relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-rose opacity-40 pointer-events-none" />
            <div className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full bg-rose-soft/40 blur-3xl pointer-events-none animate-pulse-slow" />
            <div className="absolute -bottom-32 -left-20 w-[400px] h-[400px] rounded-full bg-blush blur-3xl pointer-events-none" />

            <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28">
              <div className="grid lg:grid-cols-12 gap-12 items-center">
                {/* Hero Left Info */}
                <div className="lg:col-span-7 relative z-10">
                  {/* Glowing artistic watermark of India map outline behind text */}
                  <IndiaWatermark />

                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-border shadow-petal text-xs font-semibold text-primary mb-6">
                    <Sparkles className="w-3.5 h-3.5" /> New plans dropping every month
                  </div>
                  
                  <h2 className="font-display text-5xl sm:text-6xl md:text-[5.5rem] leading-[1.03] mb-6 font-black tracking-tight">
                    Discord bots & servers,<br />
                    made <em className="text-primary not-italic font-black">crazy simple</em>.
                  </h2>
                  
                  <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl mb-8 font-medium">
                    Pick a plan, pay with a Google Play redeem code, and your bot or full Discord server setup is on the way. No tech headaches.
                  </p>
                  
                  <div className="flex flex-wrap gap-4 relative z-20">
                    <Link to="/plans" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-4 rounded-full font-bold shadow-petal hover:shadow-petal-lg transition hover:scale-[1.02] active:scale-[0.98]">
                      See all plans <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link to="/about" className="inline-flex items-center gap-2 bg-white border border-border px-7 py-4 rounded-full font-bold hover:bg-blush transition hover:scale-[1.02] active:scale-[0.98]">
                      About us
                    </Link>
                  </div>
                </div>

                {/* Hero Right iPhone Mockup */}
                <div className="lg:col-span-5 flex justify-center items-center relative">
                  <div className="absolute -top-12 -left-12 w-48 h-48 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
                  <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />
                  <IPhoneMockup />
                </div>
              </div>
            </div>
          </section>

          {/* CATEGORIES */}
          <section className="max-w-7xl mx-auto px-6 py-12">
            <div className="grid md:grid-cols-2 gap-6">
              <CategoryCard
                icon={Bot}
                title="Discord Bots"
                desc="From a simple source code drop to fully hosted, custom-coded bots with dashboards."
                cta="Browse bots"
              />
              <CategoryCard
                icon={Server}
                title="Server Setups"
                desc="Channels, roles, public bots, custom emojis — your Discord server, done right."
                cta="Browse servers"
              />
            </div>
          </section>

          {/* FEATURED PLANS */}
          <section className="max-w-7xl mx-auto px-6 py-12">
            <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-primary font-bold mb-2">Top picks</p>
                <h3 className="font-display text-4xl sm:text-5xl font-black">Most loved this month</h3>
              </div>
              <Link to="/plans" className="text-sm text-primary font-bold hover:underline underline-offset-4">See all plans →</Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {featured.map(p => (
                <Link
                  key={p.id}
                  to="/billing/$planId"
                  params={{ planId: p.id }}
                  className="glint group bg-card border border-border rounded-2xl p-6 shadow-petal hover:shadow-petal-lg hover:-translate-y-1 transition-all"
                >
                  <div className="flex items-center justify-between mb-5 relative z-[2]">
                    <div className="w-10 h-10 rounded-xl bg-blush flex items-center justify-center shadow-sm">
                      <p.icon className="w-5 h-5 text-primary" />
                    </div>
                    {p.badge && <span className="text-[10px] uppercase tracking-wider bg-primary text-primary-foreground px-2.5 py-1 rounded-full font-bold">{p.badge}</span>}
                  </div>
                  <h4 className="font-display text-2xl mb-1.5 relative z-[2] font-black">{p.name}</h4>
                  <p className="text-sm text-muted-foreground mb-5 relative z-[2] font-medium">{p.tagline}</p>
                  <div className="flex items-baseline justify-between relative z-[2] pt-3 border-t border-border/40">
                    <span className="font-display text-3xl text-primary font-extrabold">₹{p.price}</span>
                    <span className="text-sm font-semibold text-muted-foreground group-hover:text-primary transition flex items-center gap-1">Purchase <ArrowRight className="w-3.5 h-3.5" /></span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </>
      )}

      {/* 3. COUPONS SUB-VIEW (REFERRAL CODE MANAGER) */}
      {activeView === "coupons" && (
        <section className="max-w-4xl mx-auto px-6 py-20 min-h-[80vh]">
          <div className="mb-10 text-center">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4 shadow-sm">
              <Ticket className="w-6 h-6" />
            </div>
            <h3 className="font-display text-4xl mb-2 font-black">Referral Code Manager</h3>
            <p className="text-muted-foreground font-medium">Create and manage your promo codes for the MexBots store.</p>
          </div>

          <div className="bg-white border border-border rounded-3xl p-8 shadow-petal mb-8">
            <div className="flex gap-3 mb-8">
              <div className="relative flex-1">
                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input 
                  type="text" 
                  value={newCoupon}
                  onChange={(e) => setNewCoupon(e.target.value)}
                  placeholder="e.g. SUMMER2024" 
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm font-semibold uppercase tracking-wider"
                />
              </div>
              <button 
                onClick={handleAddCoupon}
                className="bg-primary text-white px-6 py-3.5 rounded-2xl font-bold shadow-petal flex items-center gap-2 hover:opacity-90 transition cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Coupon
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#FFF0F2] border-b border-border">
                  <tr>
                    <th className="px-6 py-4 font-bold text-primary">Code</th>
                    <th className="px-6 py-4 font-bold text-primary">Discount</th>
                    <th className="px-6 py-4 font-bold text-primary">Target</th>
                    <th className="px-6 py-4 text-right font-bold text-primary">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {coupons.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-6 py-10 text-center text-muted-foreground font-medium">No coupons active in the system.</td>
                    </tr>
                  ) : (
                    coupons.map((c) => (
                      <tr key={c.id} className="group hover:bg-[#FFF0F2]/10 transition">
                        <td className="px-6 py-4 font-mono font-black text-primary tracking-wide">{c.code}</td>
                        <td className="px-6 py-4 text-muted-foreground font-bold">₹{c.discount} off</td>
                        <td className="px-6 py-4 text-muted-foreground font-medium">
                          {c.planIds && c.planIds.length > 0 ? c.planIds.map(pid => PLANS.find(p => p.id === pid)?.name).join(", ") : "All Plans"}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button onClick={() => deleteCoupon(c.id)} className="text-muted-foreground hover:text-red-500 transition p-1.5 rounded-lg hover:bg-red-50 cursor-pointer">
                            <Trash2 className="w-4 h-4 inline" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* 4. QUEUE SUB-VIEW (LIVE VERIFICATION) */}
      {activeView === "queue" && (
        <section className="max-w-4xl mx-auto px-6 py-20 min-h-[80vh]">
          <div className="mb-10 text-center">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4 shadow-sm">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-display text-4xl mb-2 font-black">Verification Queue</h3>
            <p className="text-muted-foreground font-medium">Incoming Google Play code redemptions requiring manual check.</p>
          </div>

          <div className="space-y-4">
            {pendingOrders.length === 0 ? (
              <div className="bg-card border border-border rounded-3xl p-12 text-center shadow-petal">
                <BadgeCheck className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20 animate-pulse" />
                <p className="text-muted-foreground font-bold">Queue is empty! All orders verified.</p>
              </div>
            ) : (
              pendingOrders.map((order) => (
                <div key={order.id} className="flex flex-col sm:flex-row sm:items-center justify-between bg-white border border-border rounded-2xl p-6 shadow-petal gap-4 transition-all hover:border-primary/20">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-xl bg-blush flex items-center justify-center text-primary shadow-sm">
                      <ListOrdered className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="font-black text-sm tracking-tight">{order.id.slice(0, 8)}...</span>
                        <span className="text-[10px] bg-rose-soft text-primary px-2.5 py-0.5 rounded-full font-bold border border-rose-100">Pending</span>
                      </div>
                      <p className="text-sm font-bold text-foreground">{order.userEmail}</p>
                      <p className="text-xs text-muted-foreground font-semibold">{order.planName} • Requested {order.date}</p>
                      <div className="mt-2 text-xs font-semibold text-muted-foreground">
                        Code: <span className="font-mono text-foreground font-black bg-neutral-100 px-1.5 py-0.5 rounded tracking-wider">{order.code}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 justify-end sm:justify-start">
                    <button 
                      onClick={() => handleUpdateOrderStatus(order.id, 'Rejected')}
                      className="p-2.5 rounded-xl border border-border text-muted-foreground hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition shadow-sm cursor-pointer"
                      title="Reject Code"
                    >
                      <X className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => handleUpdateOrderStatus(order.id, 'Approved')}
                      className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-bold shadow-petal hover:opacity-90 transition cursor-pointer"
                    >
                      <Check className="w-4 h-4" /> Approve
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      )}

      {/* WHY CHOOSE US & TRUST STATS (Shared across sections or kept on home) */}
      {activeView === "home" && (
        <>
          <section className="max-w-7xl mx-auto px-6 py-12">
            <div className="text-center mb-10">
              <p className="text-xs uppercase tracking-[0.2em] text-primary font-bold mb-2">The MexBots difference</p>
              <h3 className="font-display text-4xl md:text-5xl font-black">Why <em className="text-primary not-italic font-black">to choose</em> us?</h3>
            </div>
            <div className="grid sm:grid-cols-3 gap-6">
              <WhyCard
                icon={Zap}
                title="Blazing Fast Delivery"
                desc="Most orders are verified and delivered within a few hours. We don't keep you waiting for days — speed is our thing."
              />
              <WhyCard
                icon={ShieldCheck}
                title="Secure & Simple Payments"
                desc="Pay with Google Play redeem codes. No card details, no shady gateways — just a clean, safe checkout that anyone can use."
              />
              <WhyCard
                icon={Heart}
                title="Real Human Support"
                desc="Our Discord staff actually replies. Open a ticket anytime and get real help from real people who know their stuff."
              />
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-6 pb-16">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="glint group bg-card border border-border rounded-2xl p-8 shadow-petal text-center relative z-[2] hover:-translate-y-1 transition-all">
                <div className="w-14 h-14 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 shadow-petal">
                  <Users className="w-7 h-7" />
                </div>
                <div className="font-display text-5xl text-primary mb-1.5 font-black">500+</div>
                <p className="text-sm text-muted-foreground font-bold">Happy Customers Served</p>
              </div>
              <div className="glint group bg-card border border-border rounded-2xl p-8 shadow-petal text-center relative z-[2] hover:-translate-y-1 transition-all">
                <div className="w-14 h-14 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 shadow-petal">
                  <Clock className="w-7 h-7" />
                </div>
                <div className="font-display text-5xl text-primary mb-1.5 font-black">24/7</div>
                <p className="text-sm text-muted-foreground font-bold">Support & Delivery</p>
              </div>
              <div className="glint group bg-card border border-border rounded-2xl p-8 shadow-petal text-center relative z-[2] hover:-translate-y-1 transition-all">
                <div className="w-14 h-14 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 shadow-petal">
                  <BadgeCheck className="w-7 h-7" />
                </div>
                <div className="font-display text-5xl text-primary mb-1.5 font-black">100%</div>
                <p className="text-sm text-muted-foreground font-bold">Safe & Verified</p>
              </div>
            </div>
          </section>
        </>
      )}
    </SiteLayout>
  );
}

// --- SUB-COMPONENTS ---

function CategoryCard({ icon: Icon, title, desc, cta }: { icon: typeof Bot; title: string; desc: string; cta: string }) {
  return (
    <Link to="/plans" className="glint group relative bg-card border border-border rounded-3xl p-8 shadow-petal hover:shadow-petal-lg hover:-translate-y-1 transition-all overflow-hidden">
      <div className="relative z-[2]">
        <div className="w-12 h-12 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center mb-5 shadow-petal">
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="font-display text-3xl mb-2 font-black">{title}</h3>
        <p className="text-muted-foreground leading-relaxed mb-5 max-w-md font-medium text-sm">{desc}</p>
        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-primary">
          {cta} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
        </span>
      </div>
    </Link>
  );
}

function WhyCard({ icon: Icon, title, desc }: { icon: typeof Zap; title: string; desc: string }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-6 shadow-petal">
      <div className="w-10 h-10 rounded-xl bg-blush flex items-center justify-center mb-4 shadow-sm">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <h4 className="font-display text-xl mb-2 font-black">{title}</h4>
      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-medium">{desc}</p>
    </div>
  );
}

