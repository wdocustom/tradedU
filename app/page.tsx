"use client";

import type React from "react";
import Link from "next/link";
import { SupabaseAuth } from "@/components/supabase-auth";
import { ArrowRight, Hammer, HomeIcon, Wand2 } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { useSupabaseSession } from "@/components/use-supabase-session";

export default function Home() {
  const { session } = useSupabaseSession();

  return (
    <div className="px-6 pb-16 pt-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <header className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-brand-500/20">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-wide text-brand-100">Welcome</p>
              <h1 className="text-4xl font-semibold text-white sm:text-5xl">TradedU</h1>
              <p className="mt-2 max-w-3xl text-lg text-slate-200">
                Ask questions, start projects, and find graded contractors. Contractors get
                leads, AI coaching, and licensing guidance.
              </p>
            </div>
            <ThemeToggle />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <FeatureCard
              icon={<HomeIcon className="h-6 w-6 text-brand-400" />}
              title="Homeowners"
              description="Ask AI for fixes, start projects, and browse graded pros."
            />
            <FeatureCard
              icon={<Hammer className="h-6 w-6 text-brand-400" />}
              title="Contractors"
              description="Grab leads, get AI coaching, and stay on top of licensing."
            />
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
            <div className="flex items-center gap-2 rounded-full bg-brand-500/10 px-3 py-1 text-brand-100">
              <Wand2 className="h-4 w-4" /> AI answers with streaming
            </div>
            <div className="flex items-center gap-2 rounded-full bg-brand-500/10 px-3 py-1 text-brand-100">
              <Hammer className="h-4 w-4" /> Contractor grading directory
            </div>
            <div className="flex items-center gap-2 rounded-full bg-brand-500/10 px-3 py-1 text-brand-100">
              <HomeIcon className="h-4 w-4" /> Role picker saved to Supabase
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:-translate-y-0.5"
            >
              Go to dashboard <ArrowRight className="h-4 w-4" />
            </Link>
            {!session && <p className="text-sm text-slate-300">Login first, then pick your role.</p>}
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="glass">
            <h2 className="text-xl font-semibold">1) Login / Sign up</h2>
            <p className="mb-4 text-sm text-slate-300">
              Use email or Google. After logging in, click “Go to dashboard" and pick your role.
            </p>
            <SupabaseAuth />
          </div>

          <div className="glass space-y-4">
            <h2 className="text-xl font-semibold">Setup checklist (you only do this once)</h2>
            <ol className="list-decimal space-y-2 pl-5 text-sm text-slate-200">
              <li>Make a free account at supabase.com and start a project.</li>
              <li>Copy your <strong>Project URL</strong> and <strong>anon key</strong> into a new file named <code>.env.local</code>.</li>
              <li>Run <code>npm install</code> then <code>npm run dev</code>. Visit http://localhost:3000.</li>
              <li>Login, pick your role, test chat, and add a sample project.</li>
            </ol>
            <div className="rounded-lg bg-black/30 p-4 text-sm text-slate-200">
              <p className="font-semibold text-white">.env.local example</p>
              <pre className="mt-2 overflow-x-auto rounded-md bg-slate-900/70 p-3 text-xs text-slate-100">NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key</pre>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="glass flex items-start gap-3">
      <div className="rounded-full bg-brand-500/10 p-3">{icon}</div>
      <div>
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="text-sm text-slate-300">{description}</p>
      </div>
    </div>
  );
}
