import Link from "next/link";
import { Command, Search, UserRound } from "lucide-react";

import { LogoutButton } from "@/components/auth/logout-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";

export function AppTopbar() {
  return (
    <div className="glass-panel sticky top-4 z-30 flex items-center justify-between gap-3 rounded-[1.75rem] px-4 py-3 lg:hidden">
      <Logo href="/dashboard" />
      <div className="flex items-center gap-2">
        <Button variant="secondary" size="icon">
          <Search className="h-4 w-4" />
        </Button>
        <Button variant="secondary" size="icon">
          <UserRound className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export function DesktopUtilityBar() {
  return (
    <div className="glass-panel mb-6 hidden items-center justify-between rounded-[1.75rem] px-5 py-4 lg:flex">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Nerd Spy Console</p>
        <h1 className="font-[var(--font-display)] text-2xl font-bold tracking-tight text-ink">
          Product intelligence, refined.
        </h1>
      </div>
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-500 shadow-sm transition hover:border-primary/50 hover:text-ink">
          <Command className="h-4 w-4 text-primary" />
          Search products
          <Badge tone="outline" className="rounded-lg px-2 py-0.5 text-[10px]">
            K
          </Badge>
        </button>
        <Link href="/settings">
          <Button variant="secondary">Workspace</Button>
        </Link>
        <LogoutButton />
      </div>
    </div>
  );
}
