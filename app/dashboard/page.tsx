"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle, Hammer, HomeIcon, Loader2, MessageCircle, Sparkles, Wand2 } from "lucide-react";
import { useSupabaseSession } from "@/components/use-supabase-session";
import { RolePicker } from "@/components/role-picker";
import { ChatBox } from "@/components/chat-box";
import { StartProjectForm } from "@/components/start-project-form";
import { supabase } from "@/lib/supabaseClient";
import { LicensingCoach } from "@/components/licensing-coach";
import { fakeLeads } from "@/components/sample-data";

export default function DashboardPage() {
  const { session, loading } = useSupabaseSession();
  const [role, setRole] = useState<string>("");
  const [roleStatus, setRoleStatus] = useState<string>("");

  useEffect(() => {
    if (!session) return;
    const loadRole = async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", session.user.id)
        .single();
      if (!error && data?.role) setRole(data.role);
    };
    loadRole();
  }, [session]);

  const homeownerContent = useMemo(
    () => (
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass">
          <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-brand-200">
            <MessageCircle className="h-4 w-4" /> AI Chat
          </div>
          <p className="text-sm text-slate-300">Type questions like "How to fix a leaky faucet?" and watch the streaming response.</p>
          <div className="mt-4">
            <ChatBox presetPrompt="How to fix a leaky faucet?" />
          </div>
        </div>
        <div className="glass">
          <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-brand-200">
            <HomeIcon className="h-4 w-4" /> Start Project
          </div>
          <p className="text-sm text-slate-300">Fill in a simple form. We save it to Supabase so you can see it later.</p>
          <div className="mt-4">
            <StartProjectForm />
          </div>
        </div>
      </div>
    ),
    []
  );

  const contractorContent = (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="glass space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-brand-200">
          <Hammer className="h-4 w-4" /> My Leads
        </div>
        <p className="text-sm text-slate-300">Sample leads (replace with Supabase data later).</p>
        <ul className="space-y-3 text-sm">
          {fakeLeads.map((lead) => (
            <li key={lead.name} className="rounded-lg border border-white/10 bg-slate-900/40 p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white">{lead.name}</p>
                  <p className="text-xs text-slate-300">{lead.project}</p>
                </div>
                <span className="rounded-full bg-brand-500/20 px-3 py-1 text-xs font-semibold text-brand-50">{lead.zip}</span>
              </div>
              <p className="mt-2 text-xs text-slate-300">Budget: {lead.budget}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="glass">
        <LicensingCoach />
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex h-80 items-center justify-center text-slate-200">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading your session...
      </div>
    );
  }

  if (!session) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-center">
        <p className="text-lg font-semibold text-white">Login first</p>
        <p className="mt-2 text-sm text-slate-300">Go back to the home page, log in, then return to this dashboard.</p>
      </div>
    );
  }

  return (
    <div className="px-6 pb-16 pt-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <div className="glass">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-brand-100">Welcome back</p>
              <h1 className="text-2xl font-semibold text-white">Dashboard</h1>
              <p className="text-sm text-slate-300">Choose your role to unlock the right tools.</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <Sparkles className="h-4 w-4 text-brand-300" /> Session email: {session.user.email}
            </div>
          </div>
          <RolePicker onRoleChange={(value) => setRole(value)} onStatus={(msg) => setRoleStatus(msg)} selectedRole={role} />
          {roleStatus && <p className="mt-2 text-sm text-brand-100">{roleStatus}</p>}
        </div>

        {role === "homeowner" && homeownerContent}
        {role === "contractor" && contractorContent}
        {!role && (
          <div className="glass flex items-center gap-3 text-sm text-slate-300">
            <Wand2 className="h-4 w-4 text-brand-300" /> Pick a role above to reveal your tools.
          </div>
        )}

        <div className="glass flex items-center gap-3 text-sm text-slate-300">
          <CheckCircle className="h-4 w-4 text-brand-300" /> Need help? Ask the AI chat or start a project to see Supabase writes.
        </div>
      </div>
    </div>
  );
}
