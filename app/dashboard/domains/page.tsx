"use client";

import PageHeader from "@/components/dashboard/PageHeader";
import { Globe2, CheckCircle2, Copy } from "lucide-react";

export default function DomainsPage() {
  function copyExample() {
    navigator.clipboard.writeText(
      "Type: CNAME\nName: go\nValue: your-app.vercel.app"
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Domains"
        subtitle="Bring your own domain for branded short links (Pro)."
        right={
          <button className="saas-btn px-4 py-2 text-sm inline-flex items-center gap-2">
            <Globe2 className="h-4 w-4" />
            Add domain
          </button>
        }
      />

      <div className="saas-card p-6">
        <div className="flex items-start gap-4">
          <div className="h-10 w-10 rounded-xl bg-white/10 grid place-items-center">
            <Globe2 className="h-5 w-5 text-white/80" />
          </div>

          <div className="min-w-0">
            <div className="text-white font-semibold">How it works</div>

            <p className="mt-1 text-white/60 text-sm leading-relaxed">
              Add a domain, point DNS, and you&apos;ll get branded links like{" "}
              <span className="saas-chip mx-1">go.example.com/abc123</span>.
            </p>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="saas-card-strong p-4">
                <div className="text-sm text-white font-medium">
                  1) Add domain
                </div>
                <div className="text-xs text-white/60 mt-1">
                  Example: go.example.com
                </div>
              </div>

              <div className="saas-card-strong p-4">
                <div className="text-sm text-white font-medium">
                  2) Set DNS record
                </div>
                <div className="text-xs text-white/60 mt-1">
                  CNAME → your app
                </div>
              </div>

              <div className="saas-card-strong p-4">
                <div className="text-sm text-white font-medium">
                  3) Verify & use
                </div>
                <div className="text-xs text-white/60 mt-1">
                  Create branded short links
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="saas-chip inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                SSL auto-enabled
              </span>
              <span className="saas-chip">Custom slugs</span>
              <span className="saas-chip">Link expiry</span>
              <span className="saas-chip">Password protected</span>
            </div>
          </div>
        </div>
      </div>

      <div className="saas-card p-6">
        <div className="text-white font-semibold">DNS record example</div>
        <p className="text-white/60 text-sm mt-1">
          Use this sample record in your DNS provider:
        </p>

        <div className="mt-4 rounded-xl border border-white/10 bg-black/30 p-4 font-mono text-sm text-white/80 overflow-auto">
          <div>Type: CNAME</div>
          <div>Name: go</div>
          <div>Value: your-app.vercel.app</div>
        </div>

        <button
          className="mt-4 saas-btn px-4 py-2 text-sm inline-flex items-center gap-2"
          onClick={copyExample}
        >
          <Copy className="h-4 w-4" />
          Copy example
        </button>
      </div>
    </div>
  );
}