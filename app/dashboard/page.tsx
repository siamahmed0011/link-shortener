"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Link2,
  MousePointerClick,
  CalendarDays,
  Zap,
  Plus,
  ArrowRight,
  QrCode,
  BarChart3,
} from "lucide-react";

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
    <div className="saas-card p-4">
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

export default function DashboardPage() {
  const router = useRouter();

  const [rows, setRows] = useState<Row[]>([]);
  const [email, setEmail] = useState("");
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

    setEmail(data.user.email || "");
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

  const stats = useMemo(() => {
    const totalLinks = rows.length;
    const totalClicks = rows.reduce((sum, row) => sum + (row.clicks || 0), 0);

    const today = new Date();
    const clicksToday = rows
      .filter((row) => {
        const d = new Date(row.created_at);
        return (
          d.getFullYear() === today.getFullYear() &&
          d.getMonth() === today.getMonth() &&
          d.getDate() === today.getDate()
        );
      })
      .reduce((sum, row) => sum + (row.clicks || 0), 0);

    const activeLinks = rows.length;
    const recentLinks = rows.slice(0, 5);

    return {
      totalLinks,
      totalClicks,
      clicksToday,
      activeLinks,
      recentLinks,
    };
  }, [rows]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        subtitle="Overview of your short links, activity, and quick actions."
        right={
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => router.push("/dashboard/create")}
              className="saas-btn-primary px-4 py-2 text-sm inline-flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Create link
            </button>

            <button
              onClick={loadLinks}
              className="saas-btn px-4 py-2 text-sm"
            >
              Refresh
            </button>
          </div>
        }
      />

      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
        <div className="absolute inset-0 bg-[radial-gradient(600px_circle_at_0%_0%,rgba(124,58,237,.22),transparent_40%),radial-gradient(500px_circle_at_100%_0%,rgba(34,211,238,.15),transparent_35%)]" />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/65">
              Welcome back{email ? `, ${email.split("@")[0]}` : ""}
            </div>

            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Manage links like a real SaaS product
            </h2>

            <p className="mt-2 text-sm leading-6 text-white/60 sm:text-base">
              Create short links, organize them, open QR tools, and jump into analytics only when you need deeper insights.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <button
                onClick={() => router.push("/dashboard/links")}
                className="saas-btn px-4 py-2 text-sm inline-flex items-center gap-2"
              >
                View all links
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => router.push("/dashboard/analytics")}
                className="saas-btn px-4 py-2 text-sm inline-flex items-center gap-2"
              >
                <BarChart3 className="h-4 w-4" />
                Open analytics
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:w-[320px]">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="text-xs text-white/50">Short links</div>
              <div className="mt-2 text-xl font-semibold text-white">
                {stats.totalLinks}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="text-xs text-white/50">Total clicks</div>
              <div className="mt-2 text-xl font-semibold text-white">
                {stats.totalClicks}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="text-xs text-white/50">Clicks today</div>
              <div className="mt-2 text-xl font-semibold text-white">
                {stats.clicksToday}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="text-xs text-white/50">Active links</div>
              <div className="mt-2 text-xl font-semibold text-white">
                {stats.activeLinks}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Links"
          value={String(stats.totalLinks)}
          subtitle="All created short links"
          icon={Link2}
        />
        <StatCard
          title="Total Clicks"
          value={String(stats.totalClicks)}
          subtitle="Across all links"
          icon={MousePointerClick}
        />
        <StatCard
          title="Clicks Today"
          value={String(stats.clicksToday)}
          subtitle="Today’s activity"
          icon={CalendarDays}
        />
        <StatCard
          title="Active Links"
          value={String(stats.activeLinks)}
          subtitle="Currently available"
          icon={Zap}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_.9fr]">
        <div className="saas-card p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-white font-semibold">Recent links</div>
              <div className="text-sm text-white/60">
                Your latest created items
              </div>
            </div>

            <button
              onClick={() => router.push("/dashboard/links")}
              className="text-xs text-cyan-300 hover:text-cyan-200 transition"
            >
              View all
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {loading ? (
              <div className="text-sm text-white/50">Loading...</div>
            ) : stats.recentLinks.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/55">
                No links yet. Create your first short link.
              </div>
            ) : (
              stats.recentLinks.map((row) => (
                <div
                  key={row.id}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-mono text-sm text-white truncate">
                        /s/{row.code}
                      </div>
                      <div
                        className="mt-1 truncate text-xs text-white/50"
                        title={row.long_url}
                      >
                        {row.long_url}
                      </div>
                    </div>

                    <div className="shrink-0 rounded-lg border border-white/10 bg-black/20 px-2.5 py-1 text-xs text-white/75">
                      {row.clicks} clicks
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="saas-card p-5">
          <div className="text-white font-semibold">Quick actions</div>
          <div className="mt-1 text-sm text-white/60">
            Only the actions that actually work.
          </div>

          <div className="mt-4 grid gap-3">
            <button
              onClick={() => router.push("/dashboard/create")}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition hover:bg-white/10"
            >
              <div className="text-sm font-medium text-white">Create new link</div>
              <div className="mt-1 text-xs text-white/55">
                Generate a fresh short URL
              </div>
            </button>

            <button
              onClick={() => router.push("/dashboard/links")}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition hover:bg-white/10"
            >
              <div className="text-sm font-medium text-white">Manage links</div>
              <div className="mt-1 text-xs text-white/55">
                Copy, open, edit, or delete
              </div>
            </button>

            <button
              onClick={() => router.push("/dashboard/analytics")}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition hover:bg-white/10"
            >
              <div className="text-sm font-medium text-white">Open analytics</div>
              <div className="mt-1 text-xs text-white/55">
                See charts and performance insights
              </div>
            </button>

            <button
              onClick={() => router.push("/dashboard/qr")}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition hover:bg-white/10"
            >
              <div className="text-sm font-medium text-white">Open QR tools</div>
              <div className="mt-1 text-xs text-white/55">
                Generate QR codes for short links
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}