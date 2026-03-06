"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  MousePointerClick,
  Link2,
  Trophy,
  Download,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { supabase } from "@/lib/supabaseClient";
import PageHeader from "@/components/dashboard/PageHeader";

type Row = {
  id: number;
  code: string;
  long_url: string;
  clicks: number;
  created_at: string;
};

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="saas-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs uppercase tracking-wider text-white/50">
            {title}
          </div>
          <div className="mt-2 text-2xl font-semibold text-white">{value}</div>
          <div className="mt-1 text-xs text-white/50">{subtitle}</div>
        </div>

        <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5">
          <Icon className="h-5 w-5 text-white/80" />
        </div>
      </div>
    </div>
  );
}

export default function AnalyticsPage() {
  const router = useRouter();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function init() {
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      router.push("/login");
      return;
    }

    await loadLinks();
    setLoading(false);
  }

  async function loadLinks() {
    const { data, error } = await supabase
      .from("short_links")
      .select("id,code,long_url,clicks,created_at")
      .order("created_at", { ascending: false });

    if (!error && data) setRows(data as Row[]);
  }

  const analytics = useMemo(() => {
    const totalClicks = rows.reduce((sum, row) => sum + (row.clicks || 0), 0);
    const activeLinks = rows.length;

    const sorted = [...rows].sort((a, b) => (b.clicks || 0) - (a.clicks || 0));
    const topLink = sorted[0] || null;
    const topLinks = sorted.slice(0, 5);

    // last 7 days labels
    const today = new Date();
    const days = Array.from({ length: 7 }).map((_, i) => {
      const d = new Date();
      d.setDate(today.getDate() - (6 - i));
      return d;
    });

    // basic chart from existing rows by created_at day
    const chartData = days.map((date) => {
      const label = date.toLocaleDateString("en-US", { weekday: "short" });

      const clicks = rows
        .filter((row) => {
          const d = new Date(row.created_at);
          return (
            d.getFullYear() === date.getFullYear() &&
            d.getMonth() === date.getMonth() &&
            d.getDate() === date.getDate()
          );
        })
        .reduce((sum, row) => sum + (row.clicks || 0), 0);

      return { day: label, clicks };
    });

    return {
      totalClicks,
      activeLinks,
      topLink,
      topLinks,
      chartData,
    };
  }, [rows]);

  function exportCsv() {
    const header = "code,long_url,clicks,created_at\n";
    const body = rows
      .map((r) => `"${r.code}","${r.long_url}",${r.clicks},"${r.created_at}"`)
      .join("\n");

    const csv = header + body;
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "analytics-links.csv";
    a.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        subtitle="Track total clicks, active links, and your best-performing short links."
        right={
          <button
            onClick={exportCsv}
            className="saas-btn px-4 py-2 text-sm inline-flex items-center gap-2"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Total Clicks"
          value={String(analytics.totalClicks)}
          subtitle="Across all short links"
          icon={MousePointerClick}
        />
        <StatCard
          title="Active Links"
          value={String(analytics.activeLinks)}
          subtitle="Currently available links"
          icon={Link2}
        />
        <StatCard
          title="Top Link"
          value={analytics.topLink ? `/s/${analytics.topLink.code}` : "-"}
          subtitle={
            analytics.topLink
              ? `${analytics.topLink.clicks} clicks`
              : "No data yet"
          }
          icon={Trophy}
        />
      </div>

      <div className="saas-card p-6">
        <div className="mb-4">
          <div className="text-white font-semibold">Clicks last 7 days</div>
          <div className="text-sm text-white/60">
            Based on current links grouped by created date
          </div>
        </div>

        <div className="h-[320px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={analytics.chartData}
              margin={{ top: 10, right: 16, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
              <XAxis dataKey="day" tick={{ fill: "rgba(255,255,255,0.7)" }} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.7)" }} allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  background: "rgba(12,12,18,0.95)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                  color: "#fff",
                }}
              />
              <Line
                type="monotone"
                dataKey="clicks"
                strokeWidth={3}
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="saas-card p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-white font-semibold">Top links</div>
            <div className="text-sm text-white/60">
              Best performing short links by click count
            </div>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-left text-white/50">
              <tr className="border-b border-white/10">
                <th className="py-3 pr-4 font-medium">Short</th>
                <th className="py-3 pr-4 font-medium">Long URL</th>
                <th className="py-3 pr-4 font-medium">Clicks</th>
                <th className="py-3 font-medium">Created</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td className="py-6 text-white/50" colSpan={4}>
                    Loading...
                  </td>
                </tr>
              ) : analytics.topLinks.length === 0 ? (
                <tr>
                  <td className="py-6 text-white/50" colSpan={4}>
                    No analytics data yet.
                  </td>
                </tr>
              ) : (
                analytics.topLinks.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-white/10 last:border-0"
                  >
                    <td className="py-4 pr-4 font-mono text-white">
                      /s/{row.code}
                    </td>
                    <td className="py-4 pr-4 text-white/70">
                      <div className="max-w-[520px] truncate" title={row.long_url}>
                        {row.long_url}
                      </div>
                    </td>
                    <td className="py-4 pr-4">
                      <span className="inline-flex items-center rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-white/80">
                        {row.clicks}
                      </span>
                    </td>
                    <td className="py-4 text-white/55">
                      {new Date(row.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}