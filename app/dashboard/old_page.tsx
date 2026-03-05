"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

type Row = {
  id: number;
  code: string;
  long_url: string;
  clicks: number;
  created_at: string;
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function formatCompact(n: number) {
  try {
    return new Intl.NumberFormat(undefined, { notation: "compact" }).format(n);
  } catch {
    return String(n);
  }
}

export default function Dashboard() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState<string>("");

  const [longUrl, setLongUrl] = useState("");
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState<"success" | "error" | "info">("info");
  const [loading, setLoading] = useState(false);

  const [rows, setRows] = useState<Row[]>([]);
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState<string>("");

  const baseUrl = useMemo(() => {
    if (typeof window === "undefined") return "";
    return window.location.origin;
  }, []);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (r) =>
        r.code.toLowerCase().includes(q) ||
        r.long_url.toLowerCase().includes(q)
    );
  }, [rows, search]);

  const stats = useMemo(() => {
    const totalLinks = rows.length;
    const totalClicks = rows.reduce((a, r) => a + (r.clicks || 0), 0);
    const top = [...rows].sort((a, b) => (b.clicks ?? 0) - (a.clicks ?? 0))[0];
    const topClicks = top?.clicks ?? 0;
    const topCode = top?.code ?? "-";
    return { totalLinks, totalClicks, topClicks, topCode };
  }, [rows]);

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

  function setBanner(text: string, type: "success" | "error" | "info" = "info") {
    setMsg(text);
    setMsgType(type);
  }

  async function generate() {
    setMsg("");
    setLoading(true);

    const { data: u } = await supabase.auth.getUser();
    const uid = u.user?.id;

    if (!uid) {
      router.push("/login");
      return;
    }

    // validation
    const trimmed = longUrl.trim();
    try {
      const url = new URL(trimmed);
      if (!["http:", "https:"].includes(url.protocol)) throw new Error();
    } catch {
      setBanner("Please enter a valid URL (http/https).", "error");
      setLoading(false);
      return;
    }

    // code (trim added as you asked)
    const { nanoid } = await import("nanoid");
    const code = nanoid(7).trim();

    const { error } = await supabase.from("short_links").insert({
      user_id: uid,
      code,
      long_url: trimmed,
    });

    setLoading(false);

    if (error) {
      setBanner(error.message, "error");
      return;
    }

    setLongUrl("");
    setBanner(`Created: ${baseUrl}/s/${code}`, "success");
    await loadLinks();
  }

  async function logout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied(""), 1200);
    } catch {
      // ignore
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-slate-100">
      {/* Topbar */}
      <div className="sticky top-0 z-30 border-b border-white/10 bg-black/30 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 shadow-sm" />
            <div>
              <div className="text-sm opacity-80">Link Shortener</div>
              <div className="text-base font-semibold leading-tight">
                Dashboard
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <div className="text-sm">{email}</div>
              <div className="text-xs opacity-60 truncate max-w-[260px]">
                {userId}
              </div>
            </div>
            <button
              onClick={logout}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
        {/* Sidebar */}
        <aside className="lg:sticky lg:top-[72px] h-fit rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-4">
          <div className="text-xs uppercase tracking-wider opacity-60">
            Menu
          </div>

          <nav className="mt-3 space-y-2">
            <a
              className="flex items-center justify-between rounded-xl px-3 py-2 bg-white/10 border border-white/10"
              href="#"
            >
              <span className="text-sm font-medium">Dashboard</span>
              <span className="text-xs opacity-70">Home</span>
            </a>

            <a
              className="flex items-center justify-between rounded-xl px-3 py-2 hover:bg-white/5 border border-transparent hover:border-white/10 transition"
              href="#create"
            >
              <span className="text-sm font-medium">Create Link</span>
              <span className="text-xs opacity-70">New</span>
            </a>

            <a
              className="flex items-center justify-between rounded-xl px-3 py-2 hover:bg-white/5 border border-transparent hover:border-white/10 transition"
              href="#links"
            >
              <span className="text-sm font-medium">All Links</span>
              <span className="text-xs opacity-70">{rows.length}</span>
            </a>
          </nav>

          <div className="mt-6 rounded-xl border border-white/10 bg-black/20 p-3">
            <div className="text-xs opacity-70">Tip</div>
            <div className="text-sm mt-1 opacity-90">
              Short link open করবে: <span className="font-mono">/s/abc123</span>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="space-y-6">
          {/* Welcome banner */}
          <section className="rounded-2xl border border-white/10 bg-gradient-to-r from-indigo-600/20 via-cyan-500/10 to-fuchsia-500/10 p-6">
            <div className="text-2xl font-semibold">
              Welcome back{email ? `, ${email.split("@")[0]}` : ""}!
            </div>
            <div className="mt-1 opacity-80">
              Here’s what’s happening with your links today.
            </div>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard
                title="Total Links"
                value={formatCompact(stats.totalLinks)}
                subtitle="All created links"
              />
              <StatCard
                title="Total Views"
                value={formatCompact(stats.totalClicks)}
                subtitle="Total clicks"
              />
              <StatCard
                title="Top Link"
                value={stats.topCode}
                subtitle={`${stats.topClicks} clicks`}
                mono
              />
            </div>
          </section>

          {/* Create */}
          <section
            id="create"
            className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <div className="text-lg font-semibold">Create New Link</div>
                <div className="text-sm opacity-70">
                  Paste a long URL and generate a short one.
                </div>
              </div>

              <button
                onClick={generate}
                disabled={loading}
                className={cn(
                  "rounded-xl px-4 py-2 text-sm font-medium border border-white/10 transition",
                  loading
                    ? "bg-white/10 opacity-70 cursor-not-allowed"
                    : "bg-gradient-to-r from-indigo-500 to-cyan-400 text-black hover:opacity-95"
                )}
              >
                {loading ? "Generating..." : "Generate"}
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3">
              <label className="text-sm opacity-70">Long URL</label>
              <input
                className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20"
                placeholder="https://drive.google.com/file/d/...."
                value={longUrl}
                onChange={(e) => setLongUrl(e.target.value)}
              />
            </div>

            {msg && (
              <div
                className={cn(
                  "mt-4 rounded-xl border px-4 py-3 text-sm break-all",
                  msgType === "success" &&
                    "border-emerald-400/20 bg-emerald-400/10 text-emerald-100",
                  msgType === "error" &&
                    "border-rose-400/20 bg-rose-400/10 text-rose-100",
                  msgType === "info" &&
                    "border-white/10 bg-white/5 text-slate-100"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>{msg}</div>
                  {msgType === "success" && msg.startsWith("Created:") && (
                    <button
                      onClick={() => copy(msg.replace("Created:", "").trim())}
                      className="shrink-0 rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs hover:bg-white/10 transition"
                    >
                      {copied === msg.replace("Created:", "").trim()
                        ? "Copied!"
                        : "Copy"}
                    </button>
                  )}
                </div>
              </div>
            )}
          </section>

          {/* Links table */}
          <section
            id="links"
            className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div>
                <div className="text-lg font-semibold">All Links</div>
                <div className="text-sm opacity-70">
                  Manage and share your short links.
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  className="w-full md:w-[320px] rounded-xl border border-white/10 bg-black/30 px-4 py-2 text-sm outline-none focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-400/20"
                  placeholder="Search by code or url..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button
                  onClick={loadLinks}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10 transition"
                >
                  Refresh
                </button>
              </div>
            </div>

            <div className="mt-4 overflow-auto rounded-xl border border-white/10">
              <table className="w-full text-sm">
                <thead className="bg-black/30">
                  <tr className="text-left">
                    <th className="p-3 font-medium">Short</th>
                    <th className="p-3 font-medium">Long URL</th>
                    <th className="p-3 font-medium">Clicks</th>
                    <th className="p-3 font-medium">Created</th>
                    <th className="p-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRows.map((r) => {
                    const shortFull = `${baseUrl}/s/${r.code}`;
                    return (
                      <tr
                        key={r.id}
                        className="border-t border-white/10 hover:bg-white/5 transition"
                      >
                        <td className="p-3">
                          <a
                            className="font-mono underline underline-offset-4 hover:opacity-90"
                            href={`/s/${r.code}`}
                            target="_blank"
                            rel="noreferrer"
                          >
                            /s/{r.code}
                          </a>
                          <div className="text-xs opacity-60 mt-1">
                            {shortFull}
                          </div>
                        </td>

                        <td className="p-3 break-all opacity-90">
                          {r.long_url}
                        </td>

                        <td className="p-3">
                          <span className="inline-flex items-center rounded-lg border border-white/10 bg-black/20 px-2 py-1">
                            {r.clicks}
                          </span>
                        </td>

                        <td className="p-3 opacity-80">
                          {new Date(r.created_at).toLocaleString()}
                        </td>

                        <td className="p-3">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => copy(shortFull)}
                              className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs hover:bg-white/10 transition"
                            >
                              {copied === shortFull ? "Copied!" : "Copy"}
                            </button>
                            <a
                              href={r.long_url}
                              target="_blank"
                              rel="noreferrer"
                              className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs hover:bg-white/10 transition"
                            >
                              Open
                            </a>
                          </div>
                        </td>
                      </tr>
                    );
                  })}

                  {filteredRows.length === 0 && (
                    <tr>
                      <td className="p-6 opacity-70" colSpan={5}>
                        No links found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="mt-3 text-xs opacity-60">
              Showing {filteredRows.length} of {rows.length}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  mono,
}: {
  title: string;
  value: string;
  subtitle: string;
  mono?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="text-xs uppercase tracking-wider opacity-60">{title}</div>
      <div className={cn("mt-2 text-2xl font-semibold", mono && "font-mono")}>
        {value}
      </div>
      <div className="mt-1 text-sm opacity-70">{subtitle}</div>
    </div>
  );
}