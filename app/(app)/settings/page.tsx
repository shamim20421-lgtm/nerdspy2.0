import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getSettingsSnapshot } from "@/lib/data/dashboard";

export default async function SettingsPage() {
  const snapshot = await getSettingsSnapshot();

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="outline">Settings</Badge>
        <h1 className="mt-3 font-[var(--font-display)] text-3xl font-bold text-ink">Provider and environment status</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardContent className="space-y-4">
            {[
              ["Selected provider", snapshot.providerStatus.selected],
              ["DataForSEO", snapshot.providerStatus.dataforseo ? "Connected" : "Missing credentials"],
              ["Rainforest", snapshot.providerStatus.rainforest ? "Connected" : "Missing credentials"],
              ["Mock mode", snapshot.providerStatus.mock ? "Available" : "Unavailable"],
              ["Supabase", snapshot.providerStatus.supabase ? "Connected" : "Missing public env vars"],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3">
                <span className="text-slate-500">{label}</span>
                <span className="font-semibold text-ink">{value}</span>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-ink via-navy to-slateRich text-white">
          <CardContent className="space-y-4">
            <Badge className="bg-primary/15 text-primary">Friendly hints</Badge>
            <p>{snapshot.modeLabel}</p>
            <p>Cache TTL: {snapshot.cacheTtlMinutes} minutes.</p>
            <div className="rounded-2xl bg-white/10 p-4 text-sm leading-6 text-slate-200">
              Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and a provider credential set to graduate from demo mode to live product research.
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
