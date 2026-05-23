import { createFileRoute, Link, useNavigate, useParams } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useApp, getPlan } from "@/lib/store";
import { useMemo, useState } from "react";
import { ArrowLeft, Check, KeyRound, Tag, ArrowRight, ExternalLink, AlertCircle } from "lucide-react";
import { DISCORD_URL } from "@/components/SiteLayout";

export const Route = createFileRoute("/billing/$planId")({
  head: ({ params }) => ({
    meta: [
      { title: `Checkout — MexBots™` },
      { name: "description", content: `Buy ${params.planId} on MexBots — pay with Google Play redeem code.` },
    ],
  }),
  component: BillingPage,
});

function BillingPage() {
  const { planId } = useParams({ from: "/billing/$planId" });
  const plan = getPlan(planId);
  const { user, addOrder, applyCoupon } = useApp();
  const navigate = useNavigate();

  const [code, setCode] = useState("");
  const [coupon, setCoupon] = useState("");
  const [couponErr, setCouponErr] = useState<string | null>(null);
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [done, setDone] = useState(false);

  const total = useMemo(() => {
    if (!plan) return 0;
    return Math.max(0, plan.price - (appliedCoupon?.discount ?? 0));
  }, [plan, appliedCoupon]);

  if (!plan) {
    return (
      <SiteLayout>
        <section className="max-w-2xl mx-auto px-6 py-24 text-center">
          <h2 className="font-display text-4xl mb-3">Plan not found</h2>
          <Link to="/plans" className="text-primary hover:underline">← Back to plans</Link>
        </section>
      </SiteLayout>
    );
  }

  function tryCoupon() {
    setCouponErr(null);
    if (!coupon.trim()) return;
    const r = applyCoupon(coupon, plan!.id, plan!.price);
    if (!r) { setCouponErr("Coupon not valid for this plan."); setAppliedCoupon(null); return; }
    setAppliedCoupon({ code: r.coupon.code.toUpperCase(), discount: r.discount });
  }

  function pay() {
    if (!user) {
      navigate({ to: "/login", search: { redirect: `/billing/${plan!.id}` } });
      return;
    }
    if (!code.trim()) return;
    addOrder({
      planId: plan!.id,
      planName: plan!.name,
      price: plan!.price,
      finalPrice: total,
      code: code.trim(),
      couponUsed: appliedCoupon?.code,
    });
    setDone(true);
  }

  if (done) {
    return (
      <SiteLayout>
        <section className="max-w-2xl mx-auto px-6 py-20 text-center animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="w-16 h-16 rounded-full bg-rose-soft mx-auto flex items-center justify-center mb-6 shadow-sm">
            <Check className="w-7 h-7 text-primary animate-bounce" strokeWidth={3} />
          </div>
          <h2 className="font-display text-4xl mb-4 font-black">Payment submitted!</h2>
          <p className="text-muted-foreground leading-relaxed mb-8 font-medium">
            Your order status will update on your <Link to="/orders" className="text-primary underline underline-offset-4 font-bold">My Orders</Link> page. Once your order is confirmed by our staff, you can create a ticket on our Discord server to take your Bot/Server.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-full font-bold shadow-petal hover:shadow-petal-lg transition hover:scale-[1.02] active:scale-[0.98] cursor-pointer">
              Open Discord <ExternalLink className="w-4 h-4" />
            </a>
            <Link to="/orders" className="inline-flex items-center gap-2 bg-white border border-border px-6 py-3.5 rounded-full font-bold hover:bg-blush transition hover:scale-[1.02] active:scale-[0.98] cursor-pointer">
              View my orders
            </Link>
          </div>
        </section>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <section className="max-w-5xl mx-auto px-6 py-12">
        <Link to="/plans" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary mb-6 font-semibold">
          <ArrowLeft className="w-4 h-4" /> Back to plans
        </Link>

        <p className="text-xs uppercase tracking-[0.2em] text-primary font-bold mb-2">Checkout</p>
        <h2 className="font-display text-5xl mb-10 font-black">You're getting <em className="text-primary not-italic font-black">{plan.name}</em>.</h2>

        {!user && (
          <div className="mb-6 bg-rose-soft/40 border border-primary/20 rounded-2xl p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <div className="text-sm">
              <p className="font-bold text-foreground">You need to sign in to purchase.</p>
              <p className="text-muted-foreground mt-0.5 font-medium">
                <Link to="/login" search={{ redirect: `/billing/${plan.id}` }} className="text-primary underline underline-offset-4 font-bold">Sign in or create an account</Link> to continue.
              </p>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Summary */}
          <div className="lg:col-span-3 bg-card border border-border rounded-2xl p-7 shadow-petal">
            <h3 className="font-display text-2xl mb-5 font-black">Order summary</h3>
            <div className="flex items-start gap-4 pb-5 border-b border-border">
              <div className="w-12 h-12 rounded-xl bg-blush flex items-center justify-center flex-shrink-0 shadow-sm">
                <plan.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-base">{plan.name}</h4>
                <p className="text-sm text-muted-foreground font-medium">{plan.tagline}</p>
              </div>
              <div className="font-display text-2xl text-primary font-black">₹{plan.price}</div>
            </div>

            <ul className="mt-5 space-y-2.5 text-sm text-muted-foreground font-semibold">
              {plan.features.map((f, i) => (
                <li key={i} className="flex gap-2"><Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" /><span>{f}</span></li>
              ))}
            </ul>

            <div className="mt-6 pt-5 border-t border-border space-y-2 text-sm font-semibold">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>₹{plan.price}</span></div>
              {appliedCoupon && (
                <div className="flex justify-between text-primary"><span>Coupon {appliedCoupon.code}</span><span>−₹{appliedCoupon.discount}</span></div>
              )}
              <div className="flex items-baseline justify-between pt-3 border-t border-border">
                <span className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Total</span>
                <span className="font-display text-4xl font-black text-primary">₹{total}</span>
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-7 shadow-petal-lg">
            <h3 className="font-display text-2xl mb-3 font-black">Payment</h3>
            <p className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-700">We only accept Google Play Redeem Codes.</p>

            <label className="block mb-4">
              <span className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground mb-1.5"><Tag className="w-3.5 h-3.5" /> Coupon code</span>
              <div className="flex gap-2">
                <input
                  value={coupon}
                  onChange={e => { setCoupon(e.target.value.toUpperCase()); setAppliedCoupon(null); }}
                  placeholder="e.g. NEXT50"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-blush border border-border focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/15 transition text-sm font-mono font-bold uppercase tracking-wider"
                />
                <button type="button" onClick={tryCoupon} className="px-4 py-2.5 rounded-xl bg-foreground text-background text-sm font-bold hover:opacity-90 transition cursor-pointer">Apply</button>
              </div>
              {couponErr && <p className="text-xs text-primary mt-1.5 font-semibold">{couponErr}</p>}
              {appliedCoupon && <p className="text-xs text-emerald-600 mt-1.5 font-bold">Coupon applied: Rs {appliedCoupon.discount} off</p>}
            </label>

            <label className="block mb-6">
              <span className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground mb-1.5"><KeyRound className="w-3.5 h-3.5" /> Google Play Redeem Code</span>
              <input
                value={code}
                onChange={e => setCode(e.target.value.toUpperCase())}
                placeholder="16-digit code"
                className="w-full px-4 py-2.5 rounded-xl bg-blush border border-border focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/15 transition text-sm font-mono tracking-wider font-black"
              />
            </label>

            <button
              disabled={!code.trim()}
              onClick={pay}
              className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-bold py-3.5 rounded-xl shadow-petal hover:shadow-petal-lg transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer hover:scale-[1.01] active:scale-[0.99]"
            >
              {user ? "Purchase" : "Sign in to purchase"}
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-xs text-muted-foreground mt-3 text-center font-medium">Pending payments are checked by MexBots staff before delivery.</p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

