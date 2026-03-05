"use client";

import { useEffect, useMemo, useState } from "react";
import PageHeader from "@/components/dashboard/PageHeader";
import ClicksChart from "@/components/dashboard/ClicksChart";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import {
  Link2,
  MousePointerClick,
  CalendarDays,
  Zap,
} from "lucide-react";

type Row = {
  id: number;
  code: string;
  long_url: string;
  clicks: number;
  created_at: string;
};

export default function DashboardPage() {
  const router = useRouter();
  const [rows, setRows] = useState<Row[]>([]);
  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState("");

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
    setUserId(data.user.id);
    await loadLinks();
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
    const totalClicks = rows.reduce((a, r) => a + (r.clicks || 0), 0);

    // “Clicks today” (simple calc by created_at day, demo-ish)
    const today = new Date();
    const isSameDay = (d: Date) =>
      d.getFullYear() === today.getFullYear() &&
      d.getMonth() === today.getMonth() &&
      d.getDate() === today.getDate();

    const clicksToday = rows
      .filter((r) => isSameDay(new Date(r.created_at)))
      .reduce((a, r) => a + (r.clicks || 0), 0);

    const activeLinks = rows.length; // placeholder (later expiry feature)
    return { totalLinks, totalClicks, clicksToday, activeLinks };
  }, [rows]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        subtitle="Overview of your links and performance."
        right={
          <button
            className="saas-btn px-4 py-2 text-sm"
            onClick={loadLinks}
          >
            Refresh
          </button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard title="Total Links" value={String(stats.totalLinks)} icon={Link2} />
        <StatsCard title="Total Clicks" value={String(stats.totalClicks)} icon={MousePointerClick} />
        <StatsCard title="Clicks Today" value={String(stats.clicksToday)} icon={CalendarDays} />
        <StatsCard title="Active Links" value={String(stats.activeLinks)} icon={Zap} />
      </div>

      <div className="saas-card p-6">
        <div className="mb-4">
          <div className="text-white font-semibold">Clicks last 7 days</div>
          <div className="text-white/60 text-sm">Bitly-style overview</div>
        </div>

        {/* important: chart container height */}
        <div className="h-[320px] w-full min-w-0">
          <ClicksChart />
        </div>
      </div>

      {/* optional: show user */}
      <div className="text-xs text-white/50">
        {email} • {userId}
      </div>
    </div>
  );
}