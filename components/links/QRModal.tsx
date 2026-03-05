"use client";

import React from "react";
import { QRCodeCanvas } from "qrcode.react";
import { X } from "lucide-react";

export default function QRModal({
  open,
  onClose,
  value,
}: {
  open: boolean;
  onClose: () => void;
  value: string;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="absolute left-1/2 top-1/2 w-[92%] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-4 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="font-semibold">QR Code</div>
          <button onClick={onClose} className="rounded-lg p-2 hover:bg-neutral-100">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 grid place-items-center">
          <div className="rounded-2xl border p-4">
            <QRCodeCanvas value={value} size={200} includeMargin />
          </div>
        </div>

        <div className="mt-4 text-xs text-neutral-600 break-all">{value}</div>
        <div className="mt-4 flex justify-end">
          <button onClick={onClose} className="rounded-xl border px-4 py-2 text-sm hover:bg-neutral-50">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}