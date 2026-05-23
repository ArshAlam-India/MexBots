import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useApp, PLANS } from "@/lib/store";
import { useState } from "react";
import { Ticket, Trash2, Plus, Crown, Percent, IndianRupee } from "lucide-react";

export const Route = createFileRoute("/admin/coupons")({
  head: () => ({ meta: [{ title: "Admin Coupons - MexBots" }] }),
  component: CouponsPage,
});

function CouponsPage() {
  const { user, coupons, addCoupon, deleteCoupon } = useApp();
  const [code, setCode] = useState("");
  const [maxUses, setMaxUses] = useState(1);
  const [discount, setDiscount] = useState(50);
  const [discountType, setDiscountType] = useState<"amount" | "percent">("amount");
  const [planIds, setPlanIds] = useState<string[]>([]);

  if (!user?.isAdmin) {
    return (
      <SiteLayout>
        <section className="max-w-md mx-auto px-6 py-24 text-center animate-page-in">
          <h2 className="font-display text-3xl mb-3">Admins only</h2>
          <p className="text-muted-foreground mb-5">This area is locked to the master account.</p>
          <Link to="/login" className="text-primary underline underline-offset-4">Sign in</Link>
        </section>
      </SiteLayout>
    );
  }

  function togglePlan(id: string) {
    setPlanIds(prev => prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]);
  }

  function create(e: React.FormEvent) {
    e.preventDefault();
    if (!code.trim() || discount <= 0 || maxUses <= 0) return;
    addCoupon({ code: code.trim().toUpperCase(), maxUses, discount, discountType, planIds });
    setCode(""); setMaxUses(1); setDiscount(50); setDiscountType("amount"); setPlanIds([]);
  }

  return (
    <SiteLayout>
      <section className="max-w-6xl mx-auto px-6 py-14 animate-page-in">
        <div className="flex items-center gap-2 mb-2">
          <Crown className="w-4 h-4 text-primary" />
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Admin - Coupon Codes</p>
        </div>
        <h2 className="font-display text-5xl mb-10 font-black">Make a coupon</h2>

        <div className="grid lg:grid-cols-2 gap-6">
          <form onSubmit={create} className="bg-card border border-border rounded-2xl p-7 shadow-petal-lg smooth-card">
            <h3 className="font-display text-2xl mb-5 flex items-center gap-2 font-black"><Ticket className="w-5 h-5 text-primary" /> New coupon</h3>

            <label className="block mb-4">
              <span className="text-xs font-bold text-muted-foreground mb-1.5 block">Coupon code</span>
              <input
                value={code} onChange={e => setCode(e.target.value.toUpperCase())}
                placeholder="NEXT50"
                className="w-full px-4 py-2.5 rounded-xl bg-blush border border-border focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/15 transition text-sm font-mono font-bold uppercase tracking-wider"
                required
              />
            </label>

            <label className="block mb-4">
              <span className="text-xs font-bold text-muted-foreground mb-1.5 block">For how many users</span>
              <input
                type="number" min={1} value={maxUses} onChange={e => setMaxUses(parseInt(e.target.value) || 1)}
                className="w-full px-4 py-2.5 rounded-xl bg-blush border border-border focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/15 transition text-sm font-bold"
                required
              />
            </label>

            <div className="mb-4">
              <span className="text-xs font-bold text-muted-foreground mb-1.5 block">Discount type</span>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => setDiscountType("amount")} className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition ${discountType === "amount" ? "bg-primary text-primary-foreground border-primary shadow-petal" : "bg-white border-border text-muted-foreground hover:text-foreground"}`}>
                  <IndianRupee className="w-4 h-4" /> Direct number
                </button>
                <button type="button" onClick={() => setDiscountType("percent")} className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition ${discountType === "percent" ? "bg-primary text-primary-foreground border-primary shadow-petal" : "bg-white border-border text-muted-foreground hover:text-foreground"}`}>
                  <Percent className="w-4 h-4" /> Percentage
                </button>
              </div>
            </div>

            <label className="block mb-4">
              <span className="text-xs font-bold text-muted-foreground mb-1.5 block">Discount {discountType === "percent" ? "(%)" : "(Rs)"}</span>
              <input
                type="number" min={1} max={discountType === "percent" ? 100 : undefined} value={discount} onChange={e => setDiscount(parseInt(e.target.value) || 0)}
                className="w-full px-4 py-2.5 rounded-xl bg-blush border border-border focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/15 transition text-sm font-bold"
                required
              />
            </label>

            <div className="mb-5">
              <p className="text-xs font-bold text-muted-foreground mb-2">Eligible plans <span className="text-foreground">(none selected = all plans)</span></p>
              <div className="max-h-64 overflow-y-auto border border-border rounded-xl p-2 bg-blush/40 space-y-1">
                {PLANS.map(p => (
                  <label key={p.id} className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-white cursor-pointer transition">
                    <input type="checkbox" checked={planIds.includes(p.id)} onChange={() => togglePlan(p.id)} className="accent-[var(--color-primary)]" />
                    <span className="text-sm flex-1 font-semibold">{p.name}</span>
                    <span className="text-xs text-muted-foreground">Rs {p.price}</span>
                  </label>
                ))}
              </div>
            </div>

            <button type="submit" className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-bold py-3 rounded-xl shadow-petal hover:shadow-petal-lg transition hover:scale-[1.01] active:scale-[0.99]">
              <Plus className="w-4 h-4" /> Create coupon
            </button>
          </form>

          <div className="bg-card border border-border rounded-2xl p-7 shadow-petal smooth-card">
            <h3 className="font-display text-2xl mb-5 font-black">Active coupons ({coupons.length})</h3>
            {coupons.length === 0 ? (
              <p className="text-sm text-muted-foreground py-10 text-center">No coupons yet. Create your first one.</p>
            ) : (
              <div className="space-y-3">
                {coupons.map(c => (
                  <div key={c.id} className="border border-border rounded-xl p-4 flex items-start justify-between gap-3 bg-blush/30 smooth-card">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="font-mono font-black text-primary">{c.code}</span>
                        <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full font-bold">{c.discountType === "percent" ? `${c.discount}%` : `Rs ${c.discount}`} off</span>
                        <span className="text-xs bg-white border border-border px-2 py-0.5 rounded-full font-bold text-muted-foreground">{c.maxUses} users</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {c.planIds.length === 0 ? "All plans" : c.planIds.map(id => PLANS.find(p => p.id === id)?.name).filter(Boolean).join(", ")}
                      </p>
                      <p className="text-[10px] text-muted-foreground mt-1">Created {c.createdAt}</p>
                    </div>
                    <button onClick={() => deleteCoupon(c.id)} className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-white transition flex-shrink-0">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
