export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } }
);

function getCountryFromHeaders(req: Request) {
  // Vercel / Cloudflare / proxy headers (best-effort)
  const h = req.headers;
  return (
    h.get("x-vercel-ip-country") ||
    h.get("cf-ipcountry") ||
    h.get("x-country") ||
    null
  );
}

function getIPFromHeaders(req: Request) {
  const h = req.headers;
  const xff = h.get("x-forwarded-for");
  if (xff) return xff.split(",")[0]?.trim() || null;
  return h.get("x-real-ip") || null;
}

export async function GET(req: Request, ctx: any) {
  const params = await ctx.params;

  // Next.js params bug workaround
  const rawCode = Object.values(params)[0];
  const code =
    typeof rawCode === "string" ? decodeURIComponent(rawCode).trim() : "";

  if (!code) return new NextResponse("Code missing", { status: 400 });

  // 1) Find link
  const { data, error } = await supabase
    .from("short_links")
    .select("id,user_id,long_url,clicks")
    .eq("code", code)
    .maybeSingle();

  if (error || !data) return new NextResponse("Not found", { status: 404 });

  // 2) Collect analytics info (best-effort)
  const referrer = req.headers.get("referer") || null;
  const country = getCountryFromHeaders(req);
  const ip = getIPFromHeaders(req);
  const userAgent = req.headers.get("user-agent") || null;

  // 3) Update clicks + insert event (do not block redirect if event insert fails)
  await Promise.allSettled([
    supabase
      .from("short_links")
      .update({ clicks: (data.clicks ?? 0) + 1 })
      .eq("id", data.id),

    supabase.from("click_events").insert({
      user_id: data.user_id,
      code,
      referrer,
      country,
      ip,
      user_agent: userAgent,
    }),
  ]);

  return NextResponse.redirect(data.long_url, { status: 302 });
}