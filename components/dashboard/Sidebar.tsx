"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React from "react";
import { ChevronLeft, Menu, LogOut } from "lucide-react";
import { cn } from "@/lib/cn";
import { navItems } from "./NavItems";
import { supabase } from "@/lib/supabaseClient";

function SidebarContent({
  collapsed,
  onNavigate,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await supabase.auth.signOut();
    router.push("/login");
    onNavigate?.();
  }

  return (
    <div className="flex h-full flex-col">
      <div
        className={cn(
          "flex items-center gap-2 px-4 py-4 border-b border-white/10",
          collapsed && "justify-center"
        )}
      >
        <div className="h-9 w-9 rounded-xl bg-white text-black grid place-items-center font-bold">
          DL
        </div>
        {!collapsed && (
          <div className="leading-tight">
            <div className="font-semibold text-white">Link Shortener</div>
            <div className="text-xs text-white/60">SaaS Dashboard</div>
          </div>
        )}
      </div>

      <div className="px-2">
        <div className="text-xs font-semibold text-white/50 px-2 py-2">
          {!collapsed ? "MAIN" : " "}
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const active =
              pathname === item.href || pathname?.startsWith(item.href + "/");
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition",
                  active
                    ? "bg-white/10 text-white border border-white/10"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto px-2 pb-4">
        <div className="text-xs font-semibold text-white/50 px-2 py-2">
          {!collapsed ? "ACCOUNT" : " "}
        </div>

        <button
          onClick={logout}
          className="w-full flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white transition"
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && <span className="truncate">Logout</span>}
        </button>

        {!collapsed && (
          <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-white/70">
            <div className="font-semibold text-white">Pro features</div>
            <div className="mt-1">Custom Domain • Expiry • Password</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Sidebar() {
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <>
      {/* Mobile top bar */}
      <div className="lg:hidden sticky top-0 z-40 bg-black border-b border-white/10">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={() => setMobileOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white hover:bg-white/10 transition"
          >
            <Menu className="h-4 w-4" />
            Menu
          </button>
          <div className="font-semibold text-white">DL Shortener</div>
          <div className="w-[64px]" />
        </div>
      </div>

      {/* Desktop sidebar */}
      <aside
        className={cn(
          "hidden lg:flex h-screen sticky top-0 border-r border-white/10 bg-black",
          collapsed ? "w-[76px]" : "w-[260px]"
        )}
      >
        <div className="relative w-full">
          <button
            onClick={() => setCollapsed((v) => !v)}
            className={cn(
              "absolute -right-3 top-6 z-10 grid h-7 w-7 place-items-center rounded-full border border-white/10 bg-black shadow-sm text-white",
              collapsed && "rotate-180"
            )}
            aria-label="Collapse sidebar"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <SidebarContent collapsed={collapsed} />
        </div>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-[82%] max-w-[320px] bg-black border-r border-white/10 shadow-xl">
            <SidebarContent
              collapsed={false}
              onNavigate={() => setMobileOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}