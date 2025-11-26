"use client";

import Link from "next/link";
import { LogOut, Sparkles } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { supabase } from "@/lib/supabaseClient";
import { useSupabaseSession } from "./use-supabase-session";

export function Navbar() {
  const { session } = useSupabaseSession();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <nav className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-white">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-500/30">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-brand-100">TradedU</p>
            <p className="text-sm text-slate-200">AI for projects & pros</p>
          </div>
        </Link>
        <div className="flex items-center gap-3 text-sm font-medium text-slate-100">
          <Link className="rounded-lg px-3 py-2 hover:bg-white/5" href="/grading-directory">
            Grading Directory
          </Link>
          <Link className="rounded-lg px-3 py-2 hover:bg-white/5" href="/dashboard">
            Dashboard
          </Link>
          <ThemeToggle />
          {session ? (
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:border-brand-500 hover:text-brand-50"
            >
              <LogOut className="h-4 w-4" /> Logout
            </button>
          ) : (
            <Link
              href="/"
              className="rounded-lg border border-white/10 bg-brand-600 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-brand-500/20 transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
