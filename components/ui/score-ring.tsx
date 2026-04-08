"use client";

import { cn } from "@/lib/utils/cn";

export function ScoreRing({
  score,
  size = 88,
  className,
}: {
  score: number | null;
  size?: number;
  className?: string;
}) {
  const safeScore = Math.max(0, Math.min(100, score ?? 0));
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safeScore / 100) * circumference;

  const tone =
    safeScore >= 80
      ? "text-emerald-500"
      : safeScore >= 60
        ? "text-orange-500"
        : safeScore >= 40
          ? "text-amber-500"
          : "text-rose-500";

  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <span className="absolute h-full w-full rounded-full border border-orange-200/70 animate-pulseRing" />
      <svg viewBox="0 0 88 88" className="h-full w-full -rotate-90">
        <circle
          cx="44"
          cy="44"
          r={radius}
          className="fill-none stroke-slate-200"
          strokeWidth="8"
        />
        <circle
          cx="44"
          cy="44"
          r={radius}
          className={cn("fill-none stroke-current transition-all duration-700", tone)}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-xl font-bold text-ink">{Math.round(safeScore)}</span>
        <span className="text-[10px] uppercase tracking-[0.24em] text-slate-400">Score</span>
      </div>
    </div>
  );
}
