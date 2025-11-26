"use client";

import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { supabase } from "@/lib/supabaseClient";
import { AlertTriangle } from "lucide-react";

export function SupabaseAuth() {
  const missingKeys = !process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  return (
    <div className="space-y-4 text-sm text-slate-200">
      {missingKeys && (
        <div className="flex items-center gap-2 rounded-md border border-yellow-400/50 bg-yellow-500/10 px-3 py-2 text-yellow-100">
          <AlertTriangle className="h-4 w-4" /> Add your Supabase URL + anon key in .env.local to enable login.
        </div>
      )}
      <Auth
        supabaseClient={supabase}
        providers={["google"]}
        onlyThirdPartyProviders={false}
        appearance={{
          theme: ThemeSupa,
          className: {
            button: "bg-brand-600 text-white hover:bg-brand-500",
            input: "bg-slate-900/70 text-white border border-white/10",
          },
        }}
        redirectTo={`${typeof window !== "undefined" ? window.location.origin : ""}/dashboard`}
      />
    </div>
  );
}
