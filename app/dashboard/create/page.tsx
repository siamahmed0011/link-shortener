"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Link2,
  Copy,
  Check,
  Sparkles,
  ShieldCheck,
  Clock3,
  ArrowRight,
  BarChart3,
  QrCode,
} from "lucide-react";

import { supabase } from "@/lib/supabaseClient";
import PageHeader from "@/components/dashboard/PageHeader";

export default function CreateLinkPage() {
  const router = useRouter();

  const [longUrl, setLongUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [isError, setIsError] = useState(false);
  const [copied, setCopied] = useState(false);

  const baseUrl = useMemo(() => {
    if (typeof window === "undefined") return "";
    return window.location.origin;
  }, []);

  async function generate() {
    setLoading(true);
    setResult("");
    setIsError(false);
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
      setIsError(true);
      setResult("Please enter a valid URL (http/https).");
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
      setIsError(true);
      setResult(error.message);
      return;
    }

    setLongUrl("");
    setResult(`${baseUrl}/s/${code}`);
  }

  async function copyResult() {
    if (!result || isError) return;

    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {}
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create Link"
        subtitle="Generate short, branded-looking links in seconds."
        right={
          <div className="saas-chip inline-flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5" />
            Fast link creation
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_.8fr]">
        {/* Main form */}
        <div className="saas-card overflow-hidden">
          <div className="border-b border-white/10 bg-white/[0.03] px-6 py-5">
            <div className="text-white font-semibold">New short link</div>
            <div className="mt-1 text-sm text-white/60">
              Paste your long URL below and create a shareable short link.
            </div>
          </div>

          <div className="p-6 space-y-5">
            <div>
              <label className="mb-2 block text-sm text-white/70">Long URL</label>
              <input
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-white outline-none placeholder:text-white/35 focus:border-cyan-300/40 focus:ring-2 focus:ring-cyan-300/10"
                placeholder="https://example.com/very/long/link"
                value={longUrl}
                onChange={(e) => setLongUrl(e.target.value)}
              />
              <p className="mt-2 text-xs text-white/45">
                Supported: any valid http or https URL.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={generate}
                disabled={loading}
                className="saas-btn-primary inline-flex items-center gap-2 px-5 py-3 text-sm disabled:opacity-60"
              >
                <Link2 className="h-4 w-4" />
                {loading ? "Generating..." : "Generate short link"}
              </button>

              <button
                onClick={() => {
                  setLongUrl("");
                  setResult("");
                  setIsError(false);
                  setCopied(false);
                }}
                className="saas-btn px-4 py-3 text-sm"
              >
                Clear
              </button>
            </div>

            {result && (
              <div
                className={
                  isError
                    ? "rounded-2xl border border-rose-400/20 bg-rose-500/10 p-4"
                    : "rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-4"
                }
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <div
                      className={
                        isError
                          ? "text-sm font-medium text-rose-100"
                          : "text-sm font-medium text-emerald-50"
                      }
                    >
                      {isError ? "Couldn’t create link" : "Short link created"}
                    </div>

                    <div
                      className={
                        isError
                          ? "mt-1 text-sm text-rose-100/90 break-all"
                          : "mt-1 text-sm text-emerald-50 break-all"
                      }
                    >
                      {result}
                    </div>
                  </div>

                  {!isError && (
                    <button
                      onClick={copyResult}
                      className="shrink-0 rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs text-white transition hover:bg-white/15 inline-flex items-center gap-2"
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

        {/* Side actions */}
        <div className="space-y-6">
          <div className="saas-card p-5">
            <div className="text-white font-semibold">Quick navigation</div>
            <div className="mt-1 text-sm text-white/60">
              Everything below is clickable.
            </div>

            <div className="mt-4 space-y-3">
              <button
                onClick={() => router.push("/dashboard/links")}
                className="w-full text-left rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-medium text-white">Open All Links</div>
                    <div className="mt-1 text-xs text-white/55">
                      Manage, copy, edit, and share your created links.
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-white/55" />
                </div>
              </button>

              <button
                onClick={() => router.push("/dashboard/analytics")}
                className="w-full text-left rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-medium text-white">Open Analytics</div>
                    <div className="mt-1 text-xs text-white/55">
                      View click trends, referrers, and insights.
                    </div>
                  </div>
                  <BarChart3 className="h-4 w-4 text-white/55" />
                </div>
              </button>

              <button
                onClick={() => router.push("/dashboard/qr")}
                className="w-full text-left rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-medium text-white">Open QR Section</div>
                    <div className="mt-1 text-xs text-white/55">
                      Generate and manage QR codes for your links.
                    </div>
                  </div>
                  <QrCode className="h-4 w-4 text-white/55" />
                </div>
              </button>
            </div>
          </div>

          <div className="saas-card p-5">
            <div className="text-white font-semibold">Pro-ready features</div>

            <div className="mt-4 space-y-3">
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/10">
                  <ShieldCheck className="h-4 w-4 text-white/80" />
                </div>
                <div>
                  <div className="text-sm font-medium text-white">
                    Password protected links
                  </div>
                  <div className="mt-1 text-xs text-white/55">
                    Restrict redirects for private sharing.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/10">
                  <Clock3 className="h-4 w-4 text-white/80" />
                </div>
                <div>
                  <div className="text-sm font-medium text-white">Expiry links</div>
                  <div className="mt-1 text-xs text-white/55">
                    Set links to expire after a day, week, or month.
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 text-xs text-white/45">
              These can be enabled later from your database + dashboard settings.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}