"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { cn } from "@/lib/cn";
import { requireAuthClient } from "@/lib/requireAuth";
import {
  Copy,
  ExternalLink,
  QrCode,
  Trash2,
  Pencil,
  RotateCw,
  X,
  Check,
} from "lucide-react";
import QRModal from "@/components/links/QRModal";
import PageHeader from "@/components/dashboard/PageHeader";
import TableSkeleton from "@/components/ui/TableSkeleton";

type Row = {
  id: number;
  code: string;
  long_url: string;
  clicks: number;
  created_at: string;
};

export default function LinksPage() {
  const router = useRouter();

  const [rows, setRows] = useState<Row[]>([]);
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState("");
  const [qrValue, setQrValue] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [editing, setEditing] = useState<Row | null>(null);
  const [editUrl, setEditUrl] = useState("");
  const [editLoading, setEditLoading] = useState(false);

  const [deleteLoadingId, setDeleteLoadingId] = useState<number | null>(null);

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

  useEffect(() => {
    (async () => {
      const user = await requireAuthClient();
      if (!user) {
        router.push("/login");
        return;
      }
      await loadLinks();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadLinks() {
    setLoading(true);

    const { data, error } = await supabase
      .from("short_links")
      .select("id,code,long_url,clicks,created_at")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("loadLinks error:", error.message);
      setRows([]);
      setLoading(false);
      return;
    }

    setRows((data || []) as Row[]);
    setLoading(false);
  }

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied(""), 1200);
    } catch {}
  }

  function openEdit(row: Row) {
    setEditing(row);
    setEditUrl(row.long_url);
  }

  function closeEdit() {
    setEditing(null);
    setEditUrl("");
    setEditLoading(false);
  }

  async function saveEdit() {
    if (!editing) return;

    const trimmed = editUrl.trim();

    try {
      const url = new URL(trimmed);
      if (!["http:", "https:"].includes(url.protocol)) throw new Error();
    } catch {
      alert("Please enter a valid URL (http/https).");
      return;
    }

    setEditLoading(true);

    const res = await fetch("/api/links/update", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: editing.id,
        long_url: trimmed,
      }),
    });

    const data = await res.json().catch(() => ({}));

    setEditLoading(false);

    if (!res.ok) {
      alert(data.error || "Update failed");
      return;
    }

    closeEdit();
    await loadLinks();
  }

  async function deleteLink(id: number) {
    const ok = confirm("Delete this link?");
    if (!ok) return;

    setDeleteLoadingId(id);

    const res = await fetch("/api/links/delete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    const data = await res.json().catch(() => ({}));

    setDeleteLoadingId(null);

    if (!res.ok) {
      alert(data.error || "Delete failed");
      return;
    }

    await loadLinks();
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="All Links"
        subtitle="Manage, copy, edit, and generate QR."
        right={
          <div className="flex items-center gap-2">
            <input
              className={cn(
                "w-[240px] sm:w-[340px] rounded-xl",
                "border border-white/10 bg-white/5 px-4 py-2.5 text-sm",
                "outline-none text-white placeholder:text-white/40",
                "focus:border-cyan-300/40 focus:ring-2 focus:ring-cyan-300/10"
              )}
              placeholder="Search by code or url..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              onClick={loadLinks}
              disabled={loading}
              className={cn(
                "saas-btn px-4 py-2.5 text-sm inline-flex items-center gap-2",
                "disabled:opacity-60"
              )}
            >
              <RotateCw className={cn("h-4 w-4", loading && "animate-spin")} />
              Refresh
            </button>
          </div>
        }
      />

      <div className="saas-card overflow-hidden">
        {loading ? (
          <TableSkeleton />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="min-w-[980px] w-full text-sm">
                <thead className="bg-white/5 text-white/60">
                  <tr className="text-left">
                    <th className="px-4 py-3 font-medium">Short</th>
                    <th className="px-4 py-3 font-medium">Long URL</th>
                    <th className="px-4 py-3 font-medium">Clicks</th>
                    <th className="px-4 py-3 font-medium">Created</th>
                    <th className="px-4 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredRows.map((r) => {
                    const shortFull = `${baseUrl}/s/${r.code}`;

                    return (
                      <tr
                        key={r.id}
                        className="border-t border-white/10 hover:bg-white/[0.04] transition"
                      >
                        <td className="px-4 py-3">
                          <a
                            className="font-mono text-white underline underline-offset-4 hover:opacity-90"
                            href={`/s/${r.code}`}
                            target="_blank"
                            rel="noreferrer"
                          >
                            /s/{r.code}
                          </a>
                          <div className="text-xs text-white/45 mt-1 break-all">
                            {shortFull}
                          </div>
                        </td>

                        <td className="px-4 py-3">
                          <div
                            className="max-w-[520px] truncate text-white/80"
                            title={r.long_url}
                          >
                            {r.long_url}
                          </div>
                        </td>

                        <td className="px-4 py-3">
                          <span className="inline-flex items-center rounded-lg border border-white/10 bg-black/20 px-2 py-1 text-white/80">
                            {r.clicks}
                          </span>
                        </td>

                        <td className="px-4 py-3 text-white/60">
                          {new Date(r.created_at).toLocaleString()}
                        </td>

                        <td className="px-4 py-3">
                          <div className="flex justify-end gap-2 flex-wrap">
                            <button
                              onClick={() => copy(shortFull)}
                              className={cn(
                                "inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs transition",
                                "border border-white/10 bg-white/5 hover:bg-white/10 text-white"
                              )}
                            >
                              {copied === shortFull ? (
                                <Check className="h-4 w-4" />
                              ) : (
                                <Copy className="h-4 w-4" />
                              )}
                              {copied === shortFull ? "Copied" : "Copy"}
                            </button>

                            <a
                              href={r.long_url}
                              target="_blank"
                              rel="noreferrer"
                              className={cn(
                                "inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs transition",
                                "border border-white/10 bg-white/5 hover:bg-white/10 text-white"
                              )}
                            >
                              <ExternalLink className="h-4 w-4" />
                              Open
                            </a>

                            <button
                              onClick={() => setQrValue(shortFull)}
                              className={cn(
                                "inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs transition",
                                "border border-white/10 bg-white/5 hover:bg-white/10 text-white"
                              )}
                            >
                              <QrCode className="h-4 w-4" />
                              QR
                            </button>

                            <button
                              onClick={() => openEdit(r)}
                              className={cn(
                                "inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs transition",
                                "border border-white/10 bg-white/5 hover:bg-white/10 text-white"
                              )}
                            >
                              <Pencil className="h-4 w-4" />
                              Edit
                            </button>

                            <button
                              onClick={() => deleteLink(r.id)}
                              disabled={deleteLoadingId === r.id}
                              className={cn(
                                "inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs transition",
                                "border border-rose-400/25 bg-rose-500/10 hover:bg-rose-500/15 text-rose-100",
                                deleteLoadingId === r.id && "opacity-60 cursor-not-allowed"
                              )}
                            >
                              <Trash2 className="h-4 w-4" />
                              {deleteLoadingId === r.id ? "Deleting..." : "Delete"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}

                  {filteredRows.length === 0 && (
                    <tr>
                      <td className="px-4 py-10 text-white/55" colSpan={5}>
                        No links found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="px-4 py-3 text-xs text-white/45 border-t border-white/10">
              Showing {filteredRows.length} of {rows.length}
            </div>
          </>
        )}
      </div>

      <QRModal
        open={!!qrValue}
        onClose={() => setQrValue(null)}
        value={qrValue ?? ""}
      />

      {editing && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60" onClick={closeEdit} />
          <div className="absolute left-1/2 top-1/2 w-[92%] max-w-lg -translate-x-1/2 -translate-y-1/2">
            <div className="saas-card-strong p-6 shadow-2xl">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-lg font-semibold text-white">Edit Link</div>
                  <div className="mt-1 text-sm text-white/60">
                    Update the destination URL for <span className="font-mono">/s/{editing.code}</span>
                  </div>
                </div>

                <button
                  onClick={closeEdit}
                  className="rounded-xl border border-white/10 bg-white/5 p-2 text-white/75 hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm text-white/70">Long URL</label>
                <input
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-cyan-300/40 focus:ring-2 focus:ring-cyan-300/10"
                  value={editUrl}
                  onChange={(e) => setEditUrl(e.target.value)}
                  placeholder="https://example.com/updated-url"
                />
              </div>

              <div className="mt-5 flex justify-end gap-3">
                <button onClick={closeEdit} className="saas-btn px-4 py-2 text-sm">
                  Cancel
                </button>

                <button
                  onClick={saveEdit}
                  disabled={editLoading}
                  className={cn(
                    "saas-btn-primary px-4 py-2 text-sm",
                    editLoading && "opacity-60 cursor-not-allowed"
                  )}
                >
                  {editLoading ? "Saving..." : "Save changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}