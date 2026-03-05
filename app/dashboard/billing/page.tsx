import PageHeader from "@/components/dashboard/PageHeader";
import { CheckCircle2 } from "lucide-react";

export default function BillingPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Billing"
        subtitle="Upgrade to unlock Pro features."
        right={
          <button className="saas-btn px-4 py-2 text-sm">
            Manage billing
          </button>
        }
      />

      {/* centered small container */}
      <div className="mx-auto max-w-3xl grid md:grid-cols-2 gap-5">

        {/* FREE */}
        <div className="saas-card p-5">
          <h3 className="text-lg font-semibold text-white">Free</h3>
          <p className="text-sm text-white/60 mt-1">
            For testing & small use.
          </p>

          <div className="text-2xl font-bold text-white mt-4">
            $0<span className="text-sm text-white/60">/mo</span>
          </div>

          <ul className="space-y-2 mt-4 text-sm text-white/70">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Basic short links
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Basic clicks count
            </li>
          </ul>

          <button className="mt-5 w-full rounded-lg border border-white/10 py-2 text-sm text-white/70">
            Current plan
          </button>
        </div>

        {/* PRO */}
        <div className="saas-card p-5 relative">
          <span className="absolute top-4 right-4 text-xs bg-white/10 px-2 py-1 rounded-lg text-white/70">
            Most popular
          </span>

          <h3 className="text-lg font-semibold text-white">Pro</h3>
          <p className="text-sm text-white/60 mt-1">
            Branded links + full analytics.
          </p>

          <div className="text-2xl font-bold text-white mt-4">
            $9<span className="text-sm text-white/60">/mo</span>
          </div>

          <ul className="space-y-2 mt-4 text-sm text-white/70">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-cyan-400" />
              Custom domains
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-cyan-400" />
              QR codes
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-cyan-400" />
              Link expiry
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-cyan-400" />
              Password protection
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-cyan-400" />
              Advanced analytics
            </li>
          </ul>

          <button className="mt-5 w-full rounded-lg bg-gradient-to-r from-purple-500 to-cyan-500 py-2 text-sm font-medium text-white">
            Upgrade to Pro
          </button>

          <p className="text-xs text-white/40 mt-3">
            * Billing UI only (Stripe later)
          </p>
        </div>

      </div>
    </div>
  );
}