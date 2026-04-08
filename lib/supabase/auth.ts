import { redirect } from "next/navigation";

import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function getOptionalSession() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return null;
  }

  const {
    data: { session },
  } = await supabase.auth.getSession();
  return session;
}

export async function requireSession() {
  const session = await getOptionalSession();
  if (!session) {
    redirect("/login");
  }

  return session;
}
