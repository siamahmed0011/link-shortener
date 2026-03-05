"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  { day: "Mon", clicks: 5 },
  { day: "Tue", clicks: 3 },
  { day: "Wed", clicks: 7 },
  { day: "Thu", clicks: 10 },
  { day: "Fri", clicks: 4 },
  { day: "Sat", clicks: 6 },
  { day: "Sun", clicks: 2 },
];

export default function ClicksChart() {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm w-full min-w-0">
      <div>
        <div className="font-semibold text-neutral-900">Clicks last 7 days</div>
        <div className="text-xs text-neutral-500">Bitly-style overview</div>
      </div>

      {/* IMPORTANT: give real height + allow shrink in flex/grid */}
      <div className="mt-4 h-[280px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Line type="monotone" dataKey="clicks" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}