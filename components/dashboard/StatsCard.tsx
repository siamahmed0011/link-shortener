import { cn } from "@/lib/cn";
import { LucideIcon } from "lucide-react";

export function StatsCard({
  title,
  value,
  icon: Icon,
  hint,
}: {
  title: string;
  value: string;
  icon: LucideIcon;
  hint?: string;
}) {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="text-sm text-neutral-600">{title}</div>
        <div className={cn("h-9 w-9 rounded-xl bg-neutral-100 grid place-items-center")}>
          <Icon className="h-4 w-4 text-neutral-800" />
        </div>
      </div>
      <div className="mt-2 text-2xl font-semibold text-neutral-900">{value}</div>
      {hint && <div className="mt-1 text-xs text-neutral-500">{hint}</div>}
    </div>
  );
}