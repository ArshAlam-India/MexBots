import { createFileRoute, Link } from "@tanstack/react-router";
import { ReactNode } from "react";
import { SiteLayout, DISCORD_URL } from "@/components/SiteLayout";
import { ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/tos")({
  head: () => ({ meta: [{ title: "Terms of Service - MexBots" }] }),
  component: TosPage,
});

function TosPage() {
  return (
    <SiteLayout>
      <section className="max-w-4xl mx-auto px-6 py-14 animate-page-in">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5 text-xs font-bold text-primary shadow-petal mb-4">
            <ShieldCheck className="w-4 h-4" /> Last Updated: May 23, 2026
          </div>
          <h2 className="font-display text-5xl font-black mb-3">Terms and Conditions for MexBots</h2>
          <p className="text-muted-foreground font-medium">By accessing or using our website, services, bots, or server setups, you agree to these terms before making any purchase.</p>
        </div>

        <div className="space-y-5 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-petal smooth-card">
          <Term title="1. Description of Services">
            MexBots provides digital automation tools, including custom Discord bots (source code and managed online hosting) and optimized Discord server infrastructure setups. All products are delivered digitally.
          </Term>
          <Term title="2. Payment Methods & Verification">
            MexBots exclusively accepts Google Play Redeem Codes as the valid form of payment. After a 16-digit code is submitted, the order enters Pending Verification. Our administrative team checks the code, then marks it Approved or Rejected. Delivery links are released only after approval.
          </Term>
          <Term title="3. Digital Delivery & Access">
            All approved products are delivered via digital links accessible directly through your client dashboard area. MexBots does not ship physical goods.
          </Term>
          <Term title="4. Refund & Cancellation Policy">
            Because source codes, bot templates, and server configurations are digital products, all approved transactions are final. Once the redeem code is verified and product access is exposed to your account, refunds, exchanges, and cancellations are not available.
          </Term>
          <Term title="5. Account Security">
            To track orders, access delivery links, or use administrative features, you must log in through your authenticated email session. You are responsible for your account credentials and activity.
          </Term>
          <Term title="6. Support & Community Guidelines">
            MexBots provides support through our official Discord Support Hub at <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-bold underline underline-offset-4">discord.gg/R5QSAqkecp</a>. We may terminate support or revoke service access for abusive behavior, repeated fraudulent code submissions, or community guideline violations.
          </Term>
          <Term title="7. Limitation of Liability">
            MexBots provides products on an as-is and as-available basis. We do not guarantee that Discord platform API updates will not require future bot or server setup changes. MexBots is not liable for direct, indirect, incidental, or consequential damages from use or inability to use our services.
          </Term>
          <Term title="8. Amendments to Terms">
            We reserve the right to modify these Terms and Conditions at any time. Continued use of the platform after updates means you accept the revised terms.
          </Term>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/login" className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-petal hover:shadow-petal-lg transition">Back to sign in</Link>
          <Link to="/plans" className="inline-flex items-center justify-center rounded-full border border-border bg-white px-6 py-3 text-sm font-bold transition hover:bg-blush">View plans</Link>
        </div>
      </section>
    </SiteLayout>
  );
}

function Term({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="font-display text-2xl font-black mb-2">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground font-medium">{children}</p>
    </section>
  );
}


