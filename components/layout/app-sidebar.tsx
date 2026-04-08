"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Bookmark, Cog, LayoutDashboard, Scale, Search, Waves } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Logo } from "@/components/layout/logo";
import { cn } from "@/lib/utils/cn";

const navigation = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/research", label: "Research", icon: Search },
  { href: "/saved", label: "Saved Products", icon: Bookmark },
  { href: "/tracker", label: "Tracker", icon: Waves },
  { href: "/compare", label: "Compare", icon: Scale },
  { href: "/settings", label: "Settings", icon: Cog },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="glass-panel sticky top-6 hidden h-[calc(100vh-3rem)] w-[280px] shrink-0 flex-col rounded-[2rem] p-5 lg:flex">
      <Logo href="/dashboard" className="px-1" />
      <div className="mt-10 space-y-2">
        {navigation.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-all",
                active
                  ? "bg-ink text-white shadow-panel"
                  : "text-slate-600 hover:bg-white hover:text-ink",
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </div>
      <div className="mt-auto rounded-3xl bg-gradient-to-br from-ink via-navy to-slateRich p-5 text-white shadow-panel">
        <Badge tone="default" className="bg-primary/15 text-primary">
          Premium Signal Engine
        </Badge>
        <h3 className="mt-4 font-[var(--font-display)] text-xl font-bold">Demand signals first.</h3>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Bought-in-past-month data, BSR estimation, and profit intelligence in one flow.
        </p>
        <div className="mt-5 flex items-center gap-3 rounded-2xl bg-white/8 px-4 py-3">
          <BarChart3 className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-slate-100">Mock-safe fallback enabled</span>
        </div>
      </div>
    </aside>
  );
}
