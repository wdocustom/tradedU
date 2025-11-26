"use client";

import { useState } from "react";
import { ClipboardList, Sparkles } from "lucide-react";
import { ChatBox } from "./chat-box";

const steps = [
  "Check local requirements",
  "Verify insurance & bonding",
  "Complete training hours",
  "Schedule the licensing exam",
  "Prepare renewal reminders",
];

export function LicensingCoach() {
  const [showChat, setShowChat] = useState(false);
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-brand-200">
        <ClipboardList className="h-4 w-4" /> Licensing Coach
      </div>
      <p className="text-sm text-slate-300">Follow this checklist. Click the AI button if you want help.</p>
      <ol className="space-y-2 rounded-lg border border-white/10 bg-slate-900/50 p-3 text-sm text-slate-100">
        {steps.map((step, index) => (
          <li key={step} className="flex items-start gap-2">
            <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-500/20 text-xs text-brand-50">
              {index + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
      <button
        onClick={() => setShowChat((v) => !v)}
        className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-white shadow-brand-500/20 transition hover:-translate-y-0.5"
      >
        <Sparkles className="h-4 w-4" /> {showChat ? "Hide" : "Open"} AI helper
      </button>
      {showChat && <ChatBox presetPrompt="Give me a quick plan to pass my contractor license exam" />}
    </div>
  );
}
