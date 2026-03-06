"use client";

import { useMemo, useState } from "react";
import PageHeader from "@/components/dashboard/PageHeader";
import { QrCode, Copy, Download, Check } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";

export default function QRCodesPage() {
  const [value, setValue] = useState("");
  const [generated, setGenerated] = useState("");
  const [copied, setCopied] = useState(false);

  const hasQr = useMemo(() => generated.trim().length > 0, [generated]);

  function generateQr() {
    const trimmed = value.trim();
    if (!trimmed) return;
    setGenerated(trimmed);
    setCopied(false);
  }

  async function copyLink() {
    if (!generated) return;
    try {
      await navigator.clipboard.writeText(generated);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {}
  }

  function downloadQr() {
    const canvas = document.getElementById("qr-canvas") as HTMLCanvasElement | null;
    if (!canvas) return;

    const pngUrl = canvas
      .toDataURL("image/png")
      .replace("image/png", "image/octet-stream");

    const link = document.createElement("a");
    link.href = pngUrl;
    link.download = "qr-code.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="QR Codes"
        subtitle="Generate QR codes for any short link."
        right={
          <div className="saas-chip inline-flex items-center gap-2">
            <QrCode className="h-3.5 w-3.5" />
            QR tools
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.1fr_.9fr]">
        {/* Generator */}
        <div className="saas-card overflow-hidden">
          <div className="border-b border-white/10 bg-white/[0.03] px-6 py-5">
            <div className="text-white font-semibold">Generate QR</div>
            <div className="mt-1 text-sm text-white/60">
              Paste a short link or any URL to generate a downloadable QR code.
            </div>
          </div>

          <div className="p-6 space-y-5">
            <div>
              <label className="mb-2 block text-sm text-white/70">Short link / URL</label>
              <input
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-white outline-none placeholder:text-white/35 focus:border-cyan-300/40 focus:ring-2 focus:ring-cyan-300/10"
                placeholder="https://yourdomain.com/s/abc123"
                value={value}
                onChange={(e) => setValue(e.target.value)}
              />
              <p className="mt-2 text-xs text-white/45">
                Tip: use your generated short link for best results.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={generateQr}
                className="saas-btn-primary inline-flex items-center gap-2 px-5 py-3 text-sm"
              >
                <QrCode className="h-4 w-4" />
                Generate QR
              </button>

              <button
                onClick={() => {
                  setValue("");
                  setGenerated("");
                  setCopied(false);
                }}
                className="saas-btn px-4 py-3 text-sm"
              >
                Clear
              </button>
            </div>

            {hasQr && (
              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-4 text-sm text-emerald-50">
                QR generated successfully for:
                <div className="mt-1 break-all text-emerald-100/95">{generated}</div>
              </div>
            )}
          </div>
        </div>

        {/* Preview */}
        <div className="saas-card p-6">
          <div className="text-white font-semibold">Preview</div>
          <div className="mt-1 text-sm text-white/60">
            Download and share your QR code.
          </div>

          <div className="mt-6 flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-6">
            {hasQr ? (
              <>
                <div className="rounded-2xl bg-white p-4 shadow-lg">
                  <QRCodeCanvas
                    id="qr-canvas"
                    value={generated}
                    size={220}
                    includeMargin
                  />
                </div>

                <div className="mt-4 max-w-full break-all text-center text-xs text-white/55">
                  {generated}
                </div>

                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={copyLink}
                    className="saas-btn inline-flex items-center gap-2 px-4 py-2 text-sm"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    {copied ? "Copied" : "Copy link"}
                  </button>

                  <button
                    onClick={downloadQr}
                    className="saas-btn-primary inline-flex items-center gap-2 px-4 py-2 text-sm"
                  >
                    <Download className="h-4 w-4" />
                    Download PNG
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/5">
                  <QrCode className="h-6 w-6 text-white/70" />
                </div>
                <div className="mt-4 text-sm font-medium text-white">
                  No QR generated yet
                </div>
                <div className="mt-1 text-sm text-white/50">
                  Enter a link on the left and click Generate QR.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Small usage note */}
      <div className="saas-card p-5">
        <div className="text-white font-semibold">Best use cases</div>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-sm font-medium text-white">Print materials</div>
            <div className="mt-1 text-xs text-white/55">
              Add QR codes to flyers, menus, and posters.
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-sm font-medium text-white">Client campaigns</div>
            <div className="mt-1 text-xs text-white/55">
              Share mobile-friendly links with campaign assets.
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-sm font-medium text-white">Quick access</div>
            <div className="mt-1 text-xs text-white/55">
              Let users scan and open pages instantly.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}