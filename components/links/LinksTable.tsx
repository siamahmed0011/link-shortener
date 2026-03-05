"use client";

import React from "react";
import { ExternalLink, Copy, QrCode, Trash2, Pencil } from "lucide-react";
import QRModal from "./QRModal";
import { cn } from "@/lib/cn";

type LinkRow = {
  id: string;
  short: string;     // e.g. https://dl.app/s/abc123
  longUrl: string;
  clicks: number;
  createdAt: string; // e.g. 2026-03-05
};

const demo: LinkRow[] = [
  {
    id: "1",
    short: "https://dl.app/s/abc123",
    longUrl: "https://example.com/very/long/url",
    clicks: 54,
    createdAt: "2026-03-05",
  },
  {
    id: "2",
    short: "https://dl.app/s/xys21",
    longUrl: "https://movie.com/campaign?utm=fb",
    clicks: 120,
    createdAt: "2026-03-03",
  },
];

function ActionButton({
  onClick,
  children,
  title,
  danger,
}: {
  onClick: () => void;
  children: React.ReactNode;
  title: string;
  danger?: boolean;
}) {
  return (
    <button
      title={title}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm hover:bg-neutral-50 transition",
        danger && "border-red-200 text-red-600 hover:bg-red-50"
      )}
    >
      {children}
    </button>
  );
}

export default function LinksTable() {
  const [rows, setRows] = React.useState<LinkRow[]>(demo);
  const [qrValue, setQrValue] = React.useState<string | null>(null);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  async function copyText(id: string, text: string) {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((v) => (v === id ? null : v)), 900);
  }

  return (
    <div className="rounded-2xl border bg-white shadow-sm overflow-hidden">
      <div className="px-4 py-3 border-b">
        <div className="font-semibold">All Links</div>
        <div className="text-xs text-neutral-500">Manage, copy, edit, and generate QR.</div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-[900px] w-full text-sm">
          <thead className="bg-neutral-50 text-neutral-600">
            <tr className="text-left">
              <th className="px-4 py-3 font-medium">Short</th>
              <th className="px-4 py-3 font-medium">Long URL</th>
              <th className="px-4 py-3 font-medium">Clicks</th>
              <th className="px-4 py-3 font-medium">Created</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t">
                <td className="px-4 py-3">
                  <div className="font-medium text-neutral-900">{r.short}</div>
                </td>
                <td className="px-4 py-3">
                  <div className="max-w-[420px] truncate text-neutral-700" title={r.longUrl}>
                    {r.longUrl}
                  </div>
                </td>
                <td className="px-4 py-3">{r.clicks}</td>
                <td className="px-4 py-3 text-neutral-600">{r.createdAt}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-2">
                    <ActionButton
                      title="Copy"
                      onClick={() => copyText(r.id, r.short)}
                    >
                      <Copy className="h-4 w-4" />
                      {copiedId === r.id ? "Copied ✓" : "Copy"}
                    </ActionButton>

                    <ActionButton title="Open" onClick={() => window.open(r.short, "_blank")}>
                      <ExternalLink className="h-4 w-4" />
                      Open
                    </ActionButton>

                    <ActionButton title="QR" onClick={() => setQrValue(r.short)}>
                      <QrCode className="h-4 w-4" />
                      QR
                    </ActionButton>

                    <ActionButton
                      title="Edit"
                      onClick={() => alert("Edit modal/page open করো")}
                    >
                      <Pencil className="h-4 w-4" />
                      Edit
                    </ActionButton>

                    <ActionButton
                      danger
                      title="Delete"
                      onClick={() => setRows((prev) => prev.filter((x) => x.id !== r.id))}
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </ActionButton>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <QRModal open={!!qrValue} onClose={() => setQrValue(null)} value={qrValue ?? ""} />
    </div>
  );
}