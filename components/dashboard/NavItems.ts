import {
  LayoutDashboard,
  Plus,
  Link2,
  BarChart3,
  QrCode,
  Globe,
  Settings,
  CreditCard,
  LogOut,
} from "lucide-react";

export const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Create Link", href: "/dashboard/create", icon: Plus },
  { label: "All Links", href: "/dashboard/links", icon: Link2 },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { label: "QR Codes", href: "/dashboard/qr", icon: QrCode },
  { label: "Domains", href: "/dashboard/domains", icon: Globe },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
  { label: "Billing", href: "/dashboard/billing", icon: CreditCard },
] as const;

export const bottomItems = [{ label: "Logout", href: "/logout", icon: LogOut }] as const;