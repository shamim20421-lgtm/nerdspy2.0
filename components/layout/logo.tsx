import Link from "next/link";
import { Radar } from "lucide-react";

import { cn } from "@/lib/utils/cn";

export function Logo({ className, href = "/" }: { className?: string; href?: string }) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-3", className)}>
      <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-primary shadow-glow">
        <span className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/30 to-transparent" />
        <Radar className="relative h-5 w-5" />
      </span>
      <span className="flex flex-col">
        <span className="font-[var(--font-display)] text-lg font-bold tracking-tight text-ink">
          Nerd Spy 2.0
        </span>
        <span className="text-xs font-medium uppercase tracking-[0.24em] text-slate-500">
          Seller intelligence
        </span>
      </span>
    </Link>
  );
}
