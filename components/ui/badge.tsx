import React from "react";

import { cn } from "@/lib/utils/cn";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "default" | "success" | "warning" | "danger" | "dark" | "outline";
};

export function Badge({ className, tone = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
        {
          "bg-orange-100 text-orange-700": tone === "default",
          "bg-emerald-100 text-emerald-700": tone === "success",
          "bg-amber-100 text-amber-700": tone === "warning",
          "bg-rose-100 text-rose-700": tone === "danger",
          "bg-slate-900 text-white": tone === "dark",
          "border border-slate-200 bg-white text-slate-600": tone === "outline",
        },
        className,
      )}
      {...props}
    />
  );
}
