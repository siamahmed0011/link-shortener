import PageHeader from "@/components/dashboard/PageHeader";
import { QrCode } from "lucide-react";

export default function QRCodesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="QR Codes"
        subtitle="Generate QR codes for any short link."
        right={
          <button className="saas-btn px-4 py-2 text-sm inline-flex items-center gap-2">
            <QrCode className="h-4 w-4" />
            Create QR
          </button>
        }
      />

      <div className="saas-card p-6">
        <div className="flex items-start gap-4">
          <div className="h-10 w-10 rounded-xl bg-white/10 grid place-items-center">
            <QrCode className="h-5 w-5 text-white/80" />
          </div>
          <div>
            <div className="text-white font-semibold">QR Library</div>
            <div className="text-white/60 text-sm mt-1">
              This page is ready. When you enable{" "}
              <span className="saas-chip">qrcode.react</span>, you can show QR
              cards here.
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="saas-card-strong p-4">
                <div className="text-white font-medium text-sm">
                  Pick a link
                </div>
                <div className="text-white/60 text-xs mt-1">
                  Choose from your short links
                </div>
              </div>
              <div className="saas-card-strong p-4">
                <div className="text-white font-medium text-sm">
                  Generate QR
                </div>
                <div className="text-white/60 text-xs mt-1">
                  Canvas / SVG output
                </div>
              </div>
              <div className="saas-card-strong p-4">
                <div className="text-white font-medium text-sm">
                  Download & share
                </div>
                <div className="text-white/60 text-xs mt-1">
                  Perfect for mobile users
                </div>
              </div>
            </div>

            <div className="mt-5 text-white/60 text-sm">
              Install later:
              <span className="ml-2 saas-chip font-mono">npm i qrcode.react</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}