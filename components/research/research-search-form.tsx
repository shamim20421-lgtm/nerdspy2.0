"use client";

import React from "react";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ResearchSearchForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("query") ?? "desk accessories");
  const [type, setType] = useState<"keyword" | "asin">(
    searchParams.get("type") === "asin" ? "asin" : "keyword",
  );
  const [marketplace, setMarketplace] = useState(searchParams.get("marketplace") ?? "US");

  function submit() {
    const params = new URLSearchParams({
      query,
      type,
      marketplace,
    });
    router.push(`/research?${params.toString()}`);
  }

  return (
    <div className="rounded-[2rem] border border-white/60 bg-gradient-to-br from-ink via-navy to-slateRich p-5 text-white shadow-[0_25px_80px_rgba(15,23,42,0.22)] sm:p-7">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <Badge className="bg-white/10 text-white">Command palette search</Badge>
        <Badge className="bg-primary/15 text-primary">Marketplace-aware intelligence</Badge>
      </div>
      <div className="grid gap-4 lg:grid-cols-[1fr_auto_auto_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <Input
            className="h-14 border-white/10 bg-white/95 pl-12 text-base"
            placeholder="Search by keyword or paste an ASIN"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <select
          className="h-14 rounded-2xl border border-white/10 bg-white/10 px-4 text-sm font-medium text-white outline-none"
          value={type}
          onChange={(event) => setType(event.target.value as "keyword" | "asin")}
        >
          <option value="keyword" className="text-ink">
            Keyword
          </option>
          <option value="asin" className="text-ink">
            ASIN
          </option>
        </select>
        <select
          className="h-14 rounded-2xl border border-white/10 bg-white/10 px-4 text-sm font-medium text-white outline-none"
          value={marketplace}
          onChange={(event) => setMarketplace(event.target.value)}
        >
          <option value="US" className="text-ink">
            Amazon US
          </option>
          <option value="UK" className="text-ink">
            Amazon UK
          </option>
          <option value="DE" className="text-ink">
            Amazon DE
          </option>
        </select>
        <Button size="lg" className="h-14" onClick={submit}>
          <Sparkles className="mr-2 h-4 w-4" />
          Analyze
        </Button>
      </div>
    </div>
  );
}
