"use client";

import { supabase } from "@/lib/supabaseClient";
import { useSupabaseSession } from "./use-supabase-session";
import { HomeIcon, Hammer } from "lucide-react";

const roles = [
  { id: "homeowner", label: "Homeowner", icon: HomeIcon, helper: "Ask AI, start projects" },
  { id: "contractor", label: "Contractor", icon: Hammer, helper: "See leads, licensing coach" },
];

export function RolePicker({
  onRoleChange,
  onStatus,
  selectedRole,
}: {
  onRoleChange: (value: string) => void;
  onStatus: (msg: string) => void;
  selectedRole: string;
}) {
  const { session } = useSupabaseSession();

  const handlePick = async (value: string) => {
    if (!session) {
      onStatus("Please login first.");
      return;
    }
    const { error } = await supabase.from("profiles").upsert({ id: session.user.id, role: value });
    if (error) {
      onStatus("Supabase table missing? Create 'profiles' with columns id (uuid) + role (text)." + ` Error: ${error.message}`);
    } else {
      onRoleChange(value);
      onStatus("Saved! Role stored in Supabase.");
    }
  };

  return (
    <div className="mt-4 grid gap-3 sm:grid-cols-2">
      {roles.map((role) => {
        const Icon = role.icon;
        const isSelected = selectedRole === role.id;
        return (
          <button
            key={role.id}
            onClick={() => handlePick(role.id)}
            className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-left shadow-sm transition hover:-translate-y-0.5 ${
              isSelected ? "border-brand-500 bg-brand-500/10" : "border-white/10 bg-slate-900/40"
            }`}
          >
            <div className="rounded-full bg-brand-500/10 p-2">
              <Icon className="h-5 w-5 text-brand-300" />
            </div>
            <div>
              <p className="font-semibold text-white">{role.label}</p>
              <p className="text-xs text-slate-300">{role.helper}</p>
            </div>
            {isSelected && <span className="ml-auto text-xs text-brand-100">Selected</span>}
          </button>
        );
      })}
    </div>
  );
}
