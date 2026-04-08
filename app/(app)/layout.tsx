import { AppShell } from "@/components/layout/app-shell";
import { requireSession } from "@/lib/supabase/auth";
import { isSupabaseConfigured } from "@/lib/env";

export default async function ProtectedAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (isSupabaseConfigured()) {
    await requireSession();
  }

  return <AppShell>{children}</AppShell>;
}
