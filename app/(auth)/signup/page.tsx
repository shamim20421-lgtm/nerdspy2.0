import Link from "next/link";

import { AuthForm } from "@/components/auth/auth-form";
import { Logo } from "@/components/layout/logo";

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,rgba(255,153,0,0.14),transparent_24%),linear-gradient(180deg,#0f172a_0%,#1e293b_55%,#f8fafc_100%)] px-4 py-10">
      <div className="space-y-6">
        <Logo className="[&_span:last-child>span:first-child]:text-white [&_span:last-child>span:last-child]:text-slate-300" />
        <AuthForm mode="signup" />
        <p className="text-center text-sm text-white/80">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-primary">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
