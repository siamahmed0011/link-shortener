"use client";

import { useMemo, useState } from "react";
import PageHeader from "@/components/dashboard/PageHeader";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { Link2, Copy, Check } from "lucide-react";

export default function CreateLinkPage() {
  const router = useRouter();
  const [longUrl, setLongUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const [created, setCreated] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const baseUrl = useMemo(() => {
    if (typeof window === "undefined") return "";
    return window.location.origin;
  }, []);

  async function generate() {
    setLoading(true);
    setCreated("");
    setCopied(false);

    const { data: u } = await supabase.auth.getUser();
    const uid = u.user?.id;
    if (!uid) {
      router.push("/login");
      return;
    }

    const trimmed = longUrl.trim();
    try {
      const url = new URL(trimmed);
      if (!["http:", "https:"].includes(url.protocol)) throw new Error();
    } catch {
      setLoading(false);
      setCreated("ERROR: Please enter a valid URL (http/https).");
      return;
    }

    const { nanoid } = await import("nanoid");
    const code = nanoid(7).trim();

    const { error } = await supabase.from("short_links").insert({
      user_id: uid,
      code,
      long_url: trimmed,
    });

    setLoading(false);

    if (error) {
      setCreated("ERROR: " + error.message);
      return;
    }

    setLongUrl("");
    setCreated(`${baseUrl}/s/${code}`);
  }

  async function copy() {
    if (!created || created.startsWith("ERROR:")) return;
    await navigator.clipboard.writeText(created);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create Link"
        subtitle="Paste a long URL and generate a short one."
      />

      <div className="saas-card p-6">
        <div className="space-y-3">
          <label className="text-white/70 text-sm">Long URL</label>
          <input
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none text-white placeholder:text-white/40 focus:border-cyan-300/40 focus:ring-2 focus:ring-cyan-300/10"
            placeholder="https://drive.google.com/file/d/..."
            value={longUrl}
            onChange={(e) => setLongUrl(e.target.value)}
          />

          <div className="flex justify-end">
            <button
              onClick={generate}
              disabled={loading}
              className="saas-btn px-5 py-2.5 text-sm inline-flex items-center gap-2 disabled:opacity-60"
            >
              <Link2 className="h-4 w-4" />
              {loading ? "Generating..." : "Generate"}
            </button>
          </div>

          {created && (
            <div
              className={
                created.startsWith("ERROR:")
                  ? "mt-3 rounded-xl border border-rose-500/20 bg-rose-500/10 p-4 text-sm text-rose-100"
                  : "mt-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-50"
              }
            >
              <div className="flex items-start justify-between gap-3">
                <div className="break-all">
                  {created.startsWith("ERROR:") ? created : `Created: ${created}`}
                </div>

                {!created.startsWith("ERROR:") && (
                  <button
                    onClick={copy}
                    className="shrink-0 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs hover:bg-white/10 transition inline-flex items-center gap-2"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}