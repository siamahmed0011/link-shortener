import PageHeader from "@/components/dashboard/PageHeader";
import ClicksChart from "@/components/dashboard/ClicksChart";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { MousePointerClick, Globe2, Share2, Link2 } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        subtitle="Track clicks, referrers, and countries across your short links."
        right={
          <button className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white hover:bg-white/10 transition">
            Export CSV
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Total Clicks" value="—" icon={MousePointerClick} />
        <StatsCard title="Top Country" value="—" icon={Globe2} />
        <StatsCard title="Top Referrer" value="—" icon={Share2} />
        <StatsCard title="Active Links" value="—" icon={Link2} />
      </div>

      <ClicksChart />

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="text-white font-semibold">Top links</div>
          <div className="text-sm text-white/60 mt-1">
            Your most-clicked links will appear here.
          </div>

          <div className="mt-4 rounded-xl border border-white/10 bg-black/30 p-4 text-sm text-white/70">
            No analytics data yet. Once users start clicking your links, you’ll see insights here.
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="text-white font-semibold">Audience insights</div>
          <div className="text-sm text-white/60 mt-1">
            Countries and referrers breakdown.
          </div>

          <div className="mt-4 grid gap-3">
            <div className="rounded-xl border border-white/10 bg-black/30 p-4">
              <div className="text-xs text-white/50">Top country</div>
              <div className="mt-1 text-white/70">No data</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/30 p-4">
              <div className="text-xs text-white/50">Top referrer</div>
              <div className="mt-1 text-white/70">No data</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}