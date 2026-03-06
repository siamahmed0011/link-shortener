"use client";

import { useMemo, useState } from "react";
import PageHeader from "@/components/dashboard/PageHeader";
import { Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";

type Plan = {
  name: string;
  monthly: number;
  yearly: number;
  description: string;
  badge?: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

const plans: Plan[] = [
  {
    name: "Free",
    monthly: 0,
    yearly: 0,
    description: "For testing and simple personal use.",
    features: [
      "Basic short links",
      "Basic clicks tracking",
      "Standard redirects",
      "Single user access",
    ],
    cta: "Current plan",
  },
  {
    name: "Pro",
    monthly: 9,
    yearly: 90,
    description: "Best for creators, marketers, and client work.",
    badge: "Most popular",
    featured: true,
    features: [
      "Custom domains",
      "QR codes",
      "Link expiry",
      "Password protection",
      "Advanced analytics",
      "Priority support",
    ],
    cta: "Upgrade to Pro",
  },
  {
    name: "Business",
    monthly: 29,
    yearly: 290,
    description: "For teams managing branded links at scale.",
    features: [
      "Everything in Pro",
      "Team members",
      "API access",
      "Shared analytics",
      "Advanced reporting",
      "Faster support",
    ],
    cta: "Contact sales",
  },
];

function PriceCard({
  plan,
  yearly,
}: {
  plan: Plan;
  yearly: boolean;
}) {
  const price = yearly ? plan.yearly : plan.monthly;
  const suffix = yearly ? "/yr" : "/mo";

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-3xl border transition-all duration-300",
        "bg-white/5 backdrop-blur-xl",
        plan.featured
          ? "border-cyan-400/30 shadow-[0_0_0_1px_rgba(34,211,238,0.15),0_0_40px_rgba(34,211,238,0.12)] hover:shadow-[0_0_0_1px_rgba(34,211,238,0.25),0_0_60px_rgba(124,58,237,0.18)]"
          : "border-white/10 hover:border-white/20 hover:bg-white/[0.07]"
      )}
    >
      {plan.featured && (
        <>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-r from-violet-500/20 via-cyan-400/20 to-transparent blur-2xl" />
          <div className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-100">
            <Sparkles className="h-3.5 w-3.5" />
            {plan.badge}
          </div>
        </>
      )}

      <div className="relative p-6">
        <div className="pr-24">
          <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
          <p className="mt-2 text-sm leading-6 text-white/60">
            {plan.description}
          </p>
        </div>

        <div className="mt-6 flex items-end gap-1">
          <span className="text-4xl font-semibold tracking-tight text-white">
            ${price}
          </span>
          <span className="pb-1 text-sm text-white/50">{suffix}</span>
        </div>

        {yearly && price > 0 && (
          <div className="mt-2 inline-flex rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-xs text-emerald-200">
            Save 2 months
          </div>
        )}

        <button
          className={cn(
            "mt-6 w-full rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-300",
            plan.featured
              ? "bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 text-white shadow-lg shadow-cyan-500/10 hover:translate-y-[-1px] hover:brightness-110"
              : "border border-white/10 bg-white/5 text-white/85 hover:bg-white/10"
          )}
        >
          {plan.cta}
        </button>

        <div className="mt-6 h-px w-full bg-white/10" />

        <ul className="mt-6 space-y-3">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm text-white/72">
              <span
                className={cn(
                  "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                  plan.featured
                    ? "border-cyan-300/30 bg-cyan-300/10 text-cyan-200"
                    : "border-white/10 bg-white/5 text-white/70"
                )}
              >
                <Check className="h-3.5 w-3.5" />
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function BillingPage() {
  const [yearly, setYearly] = useState(false);

  const summary = useMemo(() => {
    return yearly ? "Yearly billing enabled" : "Monthly billing enabled";
  }, [yearly]);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Billing"
        subtitle="Choose the plan that fits your product stage."
        right={
          <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-1.5 backdrop-blur">
            <button
              onClick={() => setYearly(false)}
              className={cn(
                "rounded-xl px-4 py-2 text-sm transition",
                !yearly
                  ? "bg-white text-black shadow-sm"
                  : "text-white/65 hover:text-white"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={cn(
                "rounded-xl px-4 py-2 text-sm transition",
                yearly
                  ? "bg-white text-black shadow-sm"
                  : "text-white/65 hover:text-white"
              )}
            >
              Yearly
            </button>
          </div>
        }
      />

      <div className="flex items-center gap-2 text-xs text-white/45">
        <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
        {summary}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        {plans.map((plan) => (
          <PriceCard key={plan.name} plan={plan} yearly={yearly} />
        ))}
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-medium text-white">Need something custom?</div>
            <div className="mt-1 text-sm text-white/55">
              For agencies or larger teams, you can add seat-based pricing and custom SLAs later.
            </div>
          </div>
          <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white/85 transition hover:bg-white/10">
            Talk to sales
          </button>
        </div>
      </div>
    </div>
  );
}