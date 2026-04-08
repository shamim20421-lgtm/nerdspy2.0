import Link from "next/link";
import { ArrowRight, BarChart3, Layers3, Radar, ShieldCheck, Sparkles } from "lucide-react";

import { HeroPreview } from "@/components/marketing/hero-preview";
import { Logo } from "@/components/layout/logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";

const features = [
  {
    title: "Demand-first research",
    description: "Bought-in-past-month signals take priority, with rank-based estimation as a reliable fallback.",
    icon: Radar,
  },
  {
    title: "Premium opportunity scoring",
    description: "Transparent 0-100 scoring blends demand, price, reviews, ratings, and monetization strength.",
    icon: Sparkles,
  },
  {
    title: "Seller-ready analysis",
    description: "Compare products, estimate margin, save ideas, and track early winners without switching tools.",
    icon: BarChart3,
  },
];

const highlightRows = [
  {
    title: "Research",
    description: "Keyword and ASIN analysis with premium product cards.",
    icon: Layers3,
  },
  {
    title: "Protection",
    description: "Supabase auth, RLS policies, caching, and provider abstraction.",
    icon: ShieldCheck,
  },
  {
    title: "Expansion",
    description: "Tracker and saved products structure ready for historical data.",
    icon: BarChart3,
  },
];

export default function LandingPage() {
  return (
    <div className="overflow-hidden bg-hero-grid text-white">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
        <Logo className="[&_span:last-child>span:first-child]:text-white [&_span:last-child>span:last-child]:text-slate-300" />
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="secondary">Log in</Button>
          </Link>
          <Link href="/signup">
            <Button>Start free</Button>
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6 lg:px-8 lg:pt-20">
        <div className="mx-auto max-w-4xl text-center">
          <Badge className="bg-white/10 text-white">Spy smarter. Sell better.</Badge>
          <h1 className="mt-8 font-[var(--font-display)] text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Find winning Amazon products with real demand signals.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Nerd Spy 2.0 helps Amazon sellers discover profitable product opportunities using ranking intelligence,
            bought-in-past-month signals, estimated sales, and margin analysis.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/signup">
              <Button size="lg">
                Start researching
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="secondary" size="lg">
                View demo workspace
              </Button>
            </Link>
          </div>
        </div>
        <div className="mt-20">
          <HeroPreview />
        </div>
      </section>

      <section className="bg-soft py-24 text-ink">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Seller intelligence"
            title="A cleaner, sharper alternative to bulky research dashboards"
            description="Nerd Spy 2.0 pairs premium product discovery visuals with a workflow built for fast, confident sourcing decisions."
            align="center"
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="bg-panel-glow">
                <CardContent className="space-y-4 p-7">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-primary">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-[var(--font-display)] text-2xl font-bold">{feature.title}</h3>
                  <p className="leading-7 text-slate-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <Card className="bg-white">
              <CardContent className="space-y-5 p-8">
                <Badge tone="outline">Problem</Badge>
                <h3 className="font-[var(--font-display)] text-3xl font-bold">
                  Sellers waste hours cross-checking weak signals.
                </h3>
                <p className="text-slate-600">
                  Rank data alone can mislead. Review counts hide competition realities. Manual profit math slows down sourcing.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-ink via-navy to-slateRich text-white">
              <CardContent className="space-y-5 p-8">
                <Badge className="bg-primary/15 text-primary">Solution</Badge>
                <h3 className="font-[var(--font-display)] text-3xl font-bold">
                  One intelligence layer for demand, competition, and margin.
                </h3>
                <p className="text-slate-300">
                  Search by keyword or ASIN, inspect opportunity scores, compare products side by side, and validate unit economics instantly.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {highlightRows.map((item) => (
              <Card key={item.title}>
                <CardContent className="space-y-4 p-7">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-primary">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-[var(--font-display)] text-2xl font-bold">{item.title}</h3>
                  <p className="text-slate-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="overflow-hidden bg-gradient-to-r from-ink via-navy to-slateRich text-white">
            <CardContent className="flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center">
              <div>
                <Badge className="bg-primary/15 text-primary">Pricing placeholder</Badge>
                <h3 className="mt-4 font-[var(--font-display)] text-3xl font-bold">Premium intelligence for ambitious Amazon sellers.</h3>
                <p className="mt-3 max-w-2xl text-slate-300">
                  Launch with demo data today, connect live providers when you are ready, and bring a polished research experience to paying SaaS users immediately.
                </p>
              </div>
              <Link href="/signup">
                <Button size="lg">Create account</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
