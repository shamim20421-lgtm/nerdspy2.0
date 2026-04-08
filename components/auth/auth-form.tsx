"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError("Supabase env vars are missing. Demo mode is active until auth is configured.");
      return;
    }

    setLoading(true);
    setError(null);

    const result =
      mode === "login"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });

    setLoading(false);

    if (result.error) {
      setError(result.error.message);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <Card className="w-full max-w-md">
      <CardContent className="space-y-5 p-7">
        <div>
          <Badge>{mode === "login" ? "Welcome back" : "Create account"}</Badge>
          <h1 className="mt-4 font-[var(--font-display)] text-3xl font-bold text-ink">
            {mode === "login" ? "Access your intelligence workspace." : "Start finding better products."}
          </h1>
        </div>
        <div className="space-y-4">
          <input
            className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4"
            placeholder="Email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <input
            className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        {error ? <p className="text-sm text-rose-600">{error}</p> : null}
        <Button className="w-full" size="lg" onClick={handleSubmit} disabled={loading}>
          {loading ? "Please wait..." : mode === "login" ? "Log in" : "Create account"}
        </Button>
      </CardContent>
    </Card>
  );
}
