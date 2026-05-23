import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { Bot, Server, Hexagon, Sparkles, ShieldCheck, Crown } from "lucide-react";

export type Plan = {
  id: string;
  name: string;
  price: number;
  category: "bot" | "server";
  tagline: string;
  features: string[];
  badge?: string;
  icon: typeof Bot;
};

export const PLANS: Plan[] = [
  { id: "bot-core", category: "bot", name: "Byte Core", price: 99, icon: Hexagon, tagline: "Starter bot - just the code.", features: ["Raw source code", "Setup text file", "Discord help anytime"] },
  { id: "bot-pro", category: "bot", name: "Byte Pro", price: 249, icon: Sparkles, badge: "Best Seller", tagline: "Hosted bot, fully managed.", features: ["Source code", "24/7 managed hosting", "1 month support"] },
  { id: "bot-elite", category: "bot", name: "Byte Elite", price: 449, icon: ShieldCheck, tagline: "Pro bot + longer support.", features: ["Source code", "24/7 hosting", "3 months support"] },
  { id: "bot-infinite", category: "bot", name: "Byte Infinite", price: 699, icon: Bot, tagline: "Year-long peace of mind.", features: ["Source code", "24/7 hosting", "1 year support"] },
  { id: "bot-overlord", category: "bot", name: "Byte Overlord", price: 999, icon: Crown, tagline: "Top tier with a dashboard.", features: ["Source code", "24/7 hosting", "1 year support", "Custom web dashboard"] },
  { id: "srv-base", category: "server", name: "Byte Base", price: 99, icon: Hexagon, tagline: "Clean Discord server layout.", features: ["Channels & categories", "Cool gaming emojis"] },
  { id: "srv-adv", category: "server", name: "Byte Advanced", price: 249, icon: Sparkles, tagline: "Roles + perms done right.", features: ["Channels & categories", "Roles & permissions", "3 months support"] },
  { id: "srv-elite", category: "server", name: "Byte Elite Setup", price: 449, icon: ShieldCheck, badge: "Popular", tagline: "Full setup with public bots.", features: ["Channels & roles", "Public bots (welcome, mod, music)", "3 months support"] },
  { id: "srv-iron", category: "server", name: "Byte Ironclad", price: 699, icon: Server, tagline: "Locked-in for a year.", features: ["Channels, roles, public bots", "1 year premium support"] },
  { id: "srv-myth", category: "server", name: "Byte Mythic", price: 999, icon: Crown, tagline: "Server + your custom bot.", features: ["Channels & roles", "Your custom bot integrated", "3 months bot support", "1 year server support"] },
];

export type User = { email: string; isAdmin: boolean };

export type Order = {
  id: string;
  confirmationId?: string;
  userEmail: string;
  planId: string;
  planName: string;
  price: number;
  finalPrice: number;
  couponUsed?: string;
  date: string;
  code: string;
  status: "Pending Verification" | "Approved" | "Rejected";
};

export type Coupon = {
  id: string;
  code: string;
  maxUses: number;
  discount: number;
  discountType: "amount" | "percent";
  planIds: string[]; // empty = all
  createdAt: string;
};

export const ADMIN_EMAIL = "alam.arsh09852@gmail.com";
const ADMIN_PASS = "hogakuch";

type Account = { email: string; password: string };

type Ctx = {
  user: User | null;
  signup: (email: string, password: string) => string | null;
  login: (email: string, password: string) => string | null;
  logout: () => void;
  orders: Order[];
  addOrder: (o: Omit<Order, "id" | "date" | "status" | "userEmail">) => void;
  updateOrderStatus: (id: string, status: Order["status"]) => void;
  coupons: Coupon[];
  addCoupon: (c: Omit<Coupon, "id" | "createdAt">) => void;
  deleteCoupon: (id: string) => void;
  applyCoupon: (code: string, planId: string, price: number) => { discount: number; coupon: Coupon } | null;
};

const AppCtx = createContext<Ctx | null>(null);

function load<T>(k: string, fb: T): T {
  if (typeof window === "undefined") return fb;
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; }
}

function normalizeCoupons(coupons: Coupon[]) {
  return coupons.map(c => ({
    ...c,
    maxUses: typeof c.maxUses === "number" ? c.maxUses : 0,
    discountType: c.discountType ?? "amount",
  }));
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [accounts, setAccounts] = useState<Account[]>(() => load("mex_accounts", []));
  const [user, setUser] = useState<User | null>(() => load("mex_user", null));
  const [orders, setOrders] = useState<Order[]>(() => load("mex_orders", []));
  const [coupons, setCoupons] = useState<Coupon[]>(() => normalizeCoupons(load("mex_coupons", [])));

  useEffect(() => { localStorage.setItem("mex_accounts", JSON.stringify(accounts)); }, [accounts]);
  useEffect(() => { localStorage.setItem("mex_user", JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem("mex_orders", JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem("mex_coupons", JSON.stringify(coupons)); }, [coupons]);

  const value = useMemo<Ctx>(() => ({
    user,
    signup: (email, password) => {
      const e = email.trim().toLowerCase();
      if (!e || !password) return "Email and password are required.";
      if (accounts.some(a => a.email === e)) return "Account already exists. Try logging in.";
      setAccounts(prev => [...prev, { email: e, password }]);
      setUser({ email: e, isAdmin: e === ADMIN_EMAIL });
      return null;
    },
    login: (email, password) => {
      const e = email.trim().toLowerCase();
      if (e === ADMIN_EMAIL) {
        const a = accounts.find(acc => acc.email === e);
        if (password === ADMIN_PASS || (a && a.password === password) || !a) {
          if (!a) {
            setAccounts(prev => [...prev, { email: e, password }]);
          }
          setUser({ email: e, isAdmin: true });
          return null;
        }
        return "Wrong password for admin account.";
      }
      const a = accounts.find(a => a.email === e);
      if (!a) return "No account found. Sign up first.";
      if (a.password !== password) return "Wrong password.";
      setUser({ email: e, isAdmin: false });
      return null;
    },
    logout: () => setUser(null),
    orders,
    addOrder: (o) => {
      if (!user) return;
      const order: Order = {
        ...o,
        id: crypto.randomUUID(),
        userEmail: user.email,
        date: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
        status: "Pending Verification",
      };
      setOrders(prev => [order, ...prev]);
    },
    updateOrderStatus: (id, status) => setOrders(prev => prev.map(o => {
      if (o.id !== id) return o;
      return {
        ...o,
        status,
        confirmationId: status === "Approved" ? o.confirmationId ?? makeConfirmationId(o) : o.confirmationId,
      };
    })),
    coupons,
    addCoupon: (c) => setCoupons(prev => [{ ...c, id: crypto.randomUUID(), createdAt: new Date().toLocaleString("en-IN") }, ...prev]),
    deleteCoupon: (id) => setCoupons(prev => prev.filter(c => c.id !== id)),
    applyCoupon: (code, planId, price) => {
      const c = coupons.find(x => x.code.toUpperCase() === code.trim().toUpperCase());
      if (!c) return null;
      if (c.planIds.length > 0 && !c.planIds.includes(planId)) return null;
      const used = orders.filter(o => o.couponUsed?.toUpperCase() === c.code.toUpperCase()).length;
      if (c.maxUses > 0 && used >= c.maxUses) return null;
      const discount = c.discountType === "percent" ? Math.round((price * c.discount) / 100) : c.discount;
      return { discount: Math.min(price, discount), coupon: c };
    },
  }), [user, accounts, orders, coupons]);

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const v = useContext(AppCtx);
  if (!v) throw new Error("useApp outside AppProvider");
  return v;
}

export function getPlan(id: string) {
  return PLANS.find(p => p.id === id);
}

function makeConfirmationId(order: Order) {
  const source = `${order.id}-${order.userEmail}-${Date.now()}`;
  let hash = 0;
  for (let i = 0; i < source.length; i += 1) {
    hash = (hash * 31 + source.charCodeAt(i)) >>> 0;
  }
  return `MEX-${hash.toString(36).toUpperCase().padStart(7, "0").slice(0, 7)}`;
}
