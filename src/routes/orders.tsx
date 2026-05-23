import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useApp, Order } from "@/lib/store";
import { Clock, BadgeCheck, X, ShoppingBag } from "lucide-react";

export const Route = createFileRoute("/orders")({
  head: () => ({
    meta: [
      { title: "My Orders - MexBots" },
      { name: "description", content: "Check the status of your MexBots orders." },
    ],
  }),
  component: OrdersPage,
});

function OrdersPage() {
  const { user, orders } = useApp();

  if (!user) {
    return (
      <SiteLayout>
        <section className="max-w-2xl mx-auto px-6 py-24 text-center animate-page-in">
          <div className="w-16 h-16 rounded-full bg-blush mx-auto flex items-center justify-center mb-6">
            <ShoppingBag className="w-7 h-7 text-primary" />
          </div>
          <h2 className="font-display text-4xl mb-3">Sign in to see your orders</h2>
          <p className="text-muted-foreground mb-6">You need an account to view your order history.</p>
          <Link to="/login" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium shadow-petal hover:shadow-petal-lg transition">
            Sign in / Sign up
          </Link>
        </section>
      </SiteLayout>
    );
  }

  const mine = orders.filter(o => o.userEmail === user.email);

  return (
    <SiteLayout>
      <section className="max-w-5xl mx-auto px-6 py-16 animate-page-in">
        <p className="text-xs uppercase tracking-[0.2em] text-primary font-bold mb-3">My Orders</p>
        <h2 className="font-display text-5xl mb-2 font-black">Your stuff</h2>
        <p className="text-muted-foreground mb-10 font-medium">Signed in as {user.email}</p>

        {mine.length === 0 ? (
          <div className="bg-card border border-border rounded-2xl p-16 text-center shadow-petal smooth-card">
            <Clock className="w-10 h-10 mx-auto mb-3 text-primary/40 animate-pulse" />
            <p className="text-muted-foreground mb-5 font-bold">No orders yet. Time to grab a plan!</p>
            <Link to="/plans" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-bold shadow-petal hover:shadow-petal-lg transition hover:scale-[1.02] active:scale-[0.98] cursor-pointer">
              Browse Plans
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {mine.map(o => <OrderCard key={o.id} order={o} />)}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}

function OrderCard({ order }: { order: Order }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-5 shadow-petal hover:shadow-petal-lg hover:-translate-y-0.5 transition grid md:grid-cols-[1fr_auto] gap-4 items-center duration-300 smooth-card">
      <div>
        <div className="flex items-center gap-3 mb-1.5 flex-wrap">
          <h3 className="font-display text-2xl font-black">{order.planName}</h3>
          <StatusBadge status={order.status} />
        </div>
        <p className="text-xs text-muted-foreground font-semibold">{order.date}</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground font-medium">
          <span>Code: <span className="font-mono text-foreground font-black">{order.code}</span></span>
          {order.couponUsed && <span>Coupon: <span className="text-primary font-bold">{order.couponUsed}</span></span>}
          {order.status === "Approved" && order.confirmationId && <span>Confirmation ID: <span className="font-mono text-emerald-700 font-black">{order.confirmationId}</span></span>}
        </div>
      </div>
      <div className="text-right">
        <div className="font-display text-3xl text-primary leading-none font-black">Rs {order.finalPrice}</div>
        {order.finalPrice !== order.price && (
          <p className="text-xs text-muted-foreground mt-1 line-through font-semibold">Rs {order.price}</p>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: Order["status"] }) {
  const cfg = {
    "Pending Verification": { bg: "bg-rose-soft/50", text: "text-primary", icon: Clock },
    Approved: { bg: "bg-emerald-50", text: "text-emerald-700", icon: BadgeCheck },
    Rejected: { bg: "bg-gray-100", text: "text-gray-500", icon: X },
  }[status];
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${cfg.bg} ${cfg.text}`}>
      <Icon className="w-3 h-3" />
      {status}
    </span>
  );
}
