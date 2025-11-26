"use client";

import { useState } from "react";

export function ChatBox({ presetPrompt }: { presetPrompt?: string }) {
  const [input, setInput] = useState(presetPrompt || "");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async (prompt?: string) => {
    const question = prompt || input;
    if (!question) return;
    setLoading(true);
    setResponse("");
    const res = await fetch("/api/chat", {
      method: "POST",
      body: JSON.stringify({ prompt: question }),
    });

    if (!res.body) {
      setLoading(false);
      return;
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const text = decoder.decode(value, { stream: true });
      setResponse((prev) => prev + text);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-3 rounded-xl border border-white/10 bg-slate-900/50 p-4">
      <div className="flex flex-col gap-2">
        <label className="text-sm text-slate-200">Ask anything</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="How do I fix a leaky faucet?"
          className="min-h-[100px] rounded-lg border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-slate-50 outline-none focus:border-brand-500"
        />
      </div>
      <div className="flex flex-wrap gap-2 text-sm text-slate-300">
        <button
          onClick={() => handleAsk()}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-white shadow-md shadow-brand-500/30 transition hover:-translate-y-0.5 disabled:opacity-50"
        >
          {loading ? "Thinking..." : "Ask AI"}
        </button>
        <button
          onClick={() => handleAsk("Give me 3 safety tips for DIY plumbing")}
          className="rounded-lg border border-white/10 px-3 py-2 transition hover:border-brand-500"
          type="button"
        >
          Quick prompt
        </button>
      </div>
      <div className="rounded-lg border border-white/5 bg-slate-950/40 p-3 text-sm text-slate-100">
        {response || "AI will stream its answer here."}
      </div>
    </div>
  );
}
