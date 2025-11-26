"use client";

import { FormEvent, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useSupabaseSession } from "./use-supabase-session";
import { CheckCircle, AlertCircle } from "lucide-react";

export function StartProjectForm() {
  const { session } = useSupabaseSession();
  const [status, setStatus] = useState<string>("");
  const [form, setForm] = useState({ projectType: "Kitchen remodel", zip: "", budget: "" });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!session) {
      setStatus("Login first to save projects.");
      return;
    }
    const { error } = await supabase.from("projects").insert({
      user_id: session.user.id,
      project_type: form.projectType,
      zip: form.zip,
      budget: form.budget,
    });
    if (error) {
      setStatus("Create a 'projects' table with columns: user_id (uuid), project_type (text), zip (text), budget (text). " + error.message);
    } else {
      setStatus("Saved to Supabase! Check your table.");
      setForm({ projectType: "Kitchen remodel", zip: "", budget: "" });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 text-sm text-slate-200">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1">
          <span>Project type</span>
          <input
            value={form.projectType}
            onChange={(e) => setForm((p) => ({ ...p, projectType: e.target.value }))}
            className="w-full rounded-lg border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-white outline-none focus:border-brand-500"
            placeholder="Bathroom refresh"
          />
        </label>
        <label className="space-y-1">
          <span>ZIP code</span>
          <input
            value={form.zip}
            onChange={(e) => setForm((p) => ({ ...p, zip: e.target.value }))}
            className="w-full rounded-lg border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-white outline-none focus:border-brand-500"
            placeholder="90210"
          />
        </label>
      </div>
      <label className="space-y-1">
        <span>Budget</span>
        <input
          value={form.budget}
          onChange={(e) => setForm((p) => ({ ...p, budget: e.target.value }))}
          className="w-full rounded-lg border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-white outline-none focus:border-brand-500"
          placeholder="$5,000"
        />
      </label>
      <button
        type="submit"
        className="rounded-lg bg-brand-600 px-4 py-2 font-semibold text-white shadow-brand-500/20 transition hover:-translate-y-0.5"
      >
        Start project
      </button>
      {status && (
        <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-slate-950/60 px-3 py-2 text-xs text-slate-100">
          {status.includes("Saved") ? <CheckCircle className="h-4 w-4 text-green-400" /> : <AlertCircle className="h-4 w-4 text-yellow-400" />}
          {status}
        </div>
      )}
    </form>
  );
}
