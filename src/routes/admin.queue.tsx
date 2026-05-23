import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useApp, Order } from "@/lib/store";
import { useState } from "react";
import { ShieldCheck, Crown, Check, X, Search } from "lucide-react";

export const Route = createFileRoute("/admin/queue")({
  head: () => ({ meta: [{ title: "Admin Verification Queue - MexBots" }] }),
  component: QueuePage,
});

function QueuePage() {
  const { user, orders, updateOrderStatus } = useApp();
  const [query, setQuery] = useState("");

  if (!user?.isAdmin) {
    return (
      <SiteLayout>
        <section className="max-w-md mx-auto px-6 py-24 text-center animate-page-in">
          <h2 className="font-display text-3xl mb-3">Admins only</h2>
          <Link to="/login" className="text-primary underline">Sign in</Link>
        </section>
      </SiteLayout>
    );
  }

  const q = query.trim().toUpperCase();
  const allOrders = [...orders]
    .filter(o => !q || o.confirmationId?.toUpperCase().includes(q) || o.id.toUpperCase().includes(q) || o.userEmail.toUpperCase().includes(q))
    .sort((a, b) => statusRank(a.status) - statusRank(b.status));

  const approved = allOrders.filter(o => o.status === "Approved");
  const rejected = allOrders.filter(o => o.status === "Rejected");
  const pending = allOrders.filter(o => o.status === "Pending Verification");

  return (
    <SiteLayout>
      <section className="max-w-6xl mx-auto px-6 py-14 animate-page-in">
        <div className="flex items-center gap-2 mb-2">
          <Crown className="w-4 h-4 text-primary" />
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Admin - Live Queue</p>
        </div>
        <h2 className="font-display text-5xl mb-2 flex items-center gap-3 font-black"><ShieldCheck className="w-10 h-10 text-primary" /> Verification queue</h2>
        <p className="text-muted-foreground mb-6">Approve or reject pending orders. Approved orders get a confirmation ID visible on the user's My Orders page.</p>

        <label className="mb-6 flex max-w-xl items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3 shadow-petal focus-within:ring-2 focus-within:ring-primary/15">
          <Search className="w-4 h-4 text-primary" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search confirmation ID, order ID, or email"
            className="w-full bg-transparent text-sm font-semibold outline-none"
          />
        </label>

        <OrderTable title="Pending verification" orders={pending} updateOrderStatus={updateOrderStatus} />
        <OrderTable title="Confirmed orders" orders={approved} updateOrderStatus={updateOrderStatus} />
        <OrderTable title="Rejected orders" orders={rejected} updateOrderStatus={updateOrderStatus} />
      </section>
    </SiteLayout>
  );
}

function OrderTable({ title, orders, updateOrderStatus }: { title: string; orders: Order[]; updateOrderStatus: (id: string, status: Order["status"]) => void }) {
  return (
    <div className="mb-8 bg-card border-2 border-primary/20 rounded-2xl shadow-petal-lg overflow-hidden smooth-card">
      <div className="flex items-center justify-between border-b border-border bg-blush/40 px-4 py-3">
        <h3 className="font-display text-2xl font-black">{title}</h3>
        <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-primary shadow-sm">{orders.length}</span>
      </div>
      {orders.length === 0 ? (
        <p className="text-sm text-muted-foreground py-10 text-center">No orders here.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-[0.12em] text-muted-foreground border-b border-border">
                <th className="font-medium py-3 px-4">User</th>
                <th className="font-medium py-3 px-4">Plan</th>
                <th className="font-medium py-3 px-4">Confirmation ID</th>
                <th className="font-medium py-3 px-4">Price</th>
                <th className="font-medium py-3 px-4">Redeem Code</th>
                <th className="font-medium py-3 px-4">Status</th>
                <th className="font-medium py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id} className="border-b border-border/60 last:border-0 hover:bg-blush/20 transition">
                  <td className="py-4 px-4 text-xs"><span className="font-bold text-foreground">{o.userEmail}</span><br /><span className="text-muted-foreground">{o.date}</span></td>
                  <td className="py-4 px-4 font-medium">{o.planName}</td>
                  <td className="py-4 px-4 font-mono text-xs font-black text-primary">{o.confirmationId ?? "Waiting approval"}</td>
                  <td className="py-4 px-4 text-primary font-medium">Rs {o.finalPrice}{o.couponUsed && <span className="text-[10px] text-muted-foreground ml-1">({o.couponUsed})</span>}</td>
                  <td className="py-4 px-4 font-mono text-xs">{o.code}</td>
                  <td className="py-4 px-4"><Status status={o.status} /></td>
                  <td className="py-4 px-4 text-right">
                    {o.status === "Pending Verification" ? (
                      <div className="flex gap-2 justify-end">
                        <button onClick={() => updateOrderStatus(o.id, "Approved")} className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-primary text-primary-foreground hover:shadow-petal transition"><Check className="w-3 h-3" /> Approve</button>
                        <button onClick={() => updateOrderStatus(o.id, "Rejected")} className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border border-border hover:bg-blush transition"><X className="w-3 h-3" /> Reject</button>
                      </div>
                    ) : <span className="text-xs text-muted-foreground">Done</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function Status({ status }: { status: Order["status"] }) {
  return <span className={`inline-block text-[11px] px-2 py-0.5 rounded-full ${status === "Pending Verification" ? "bg-rose-soft/60 text-primary" : status === "Approved" ? "bg-emerald-50 text-emerald-700" : "bg-gray-100 text-gray-500"}`}>{status}</span>;
}

function statusRank(status: Order["status"]) {
  if (status === "Pending Verification") return 0;
  if (status === "Approved") return 1;
  return 2;
}
