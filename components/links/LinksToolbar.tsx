"use client";

import React from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/cn";

const filters = ["Today", "Last 7 days", "Last 30 days"] as const;

export default function LinksToolbar() {
  const [q, setQ] = React.useState("");
  const [active, setActive] = React.useState<(typeof filters)[number]>("Last 7 days");

  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search short / long url..."
            className="w-full rounded-xl border bg-white pl-10 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={cn(
                "rounded-xl border px-3 py-2 text-sm transition",
                active === f ? "bg-neutral-900 text-white" : "hover:bg-neutral-50"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* এখানে q এবং active state ব্যবহার করে টেবিলের ডেটা filter করবে */}
      <div className="mt-2 text-xs text-neutral-500">
        Query: <span className="text-neutral-900">{q || "—"}</span> • Filter:{" "}
        <span className="text-neutral-900">{active}</span>
      </div>
    </div>
  );
}