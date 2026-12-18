"use client";
import { Sparkles, Send, Loader2, X, Bot } from "lucide-react";
import { useState } from "react";
import { getSession } from "@/lib/auth";

const AI_API_KEY = "BuildconERPSecretKeyForSecurityAuthenticationJWT";

interface ChatTurn {
  question: string;
  answer: string;
}

export default function AIAssistantBar({ suggestions }: { suggestions: string[] }) {
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<ChatTurn[]>([]);
  const [error, setError] = useState("");

  const askAi = async (promptText: string) => {
    const clean = promptText.trim();
    if (!clean || loading) return;

    setLoading(true);
    setError("");
    setQ("");

    const s = getSession();
    try {
      const res = await fetch("http://localhost:8001/api/ai/generic-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-Key": AI_API_KEY,
        },
        body: JSON.stringify({
          message: clean,
          role: s?.role || "chairman",
          profileName: s?.name || "Executive User",
          organizationId: String(s?.organizationId || 1),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.detail || "AI service returned an error.");
      }
      setHistory((prev) => [
        ...prev,
        { question: clean, answer: data.response || "No response received." },
      ]);
    } catch (err: any) {
      setError(err?.message || "Unable to reach AI Assistant on port 8001.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      {(history.length > 0 || error) && (
        <div className="rounded-2xl bg-[#0e1628] border border-slate-700/80 p-4 space-y-3 text-xs shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-bold text-white flex items-center gap-2">
              <Bot className="h-4 w-4 text-blue-400" />
              AI Business Assistant Response
            </span>
            <button
              type="button"
              onClick={() => {
                setHistory([]);
                setError("");
              }}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              title="Clear chat"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {error && (
            <div className="rounded-xl bg-red-500/10 border border-red-500/30 px-3 py-2 text-red-300">
              {error}
            </div>
          )}

          <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="text-slate-300 font-semibold">
                  You: <span className="text-white">{item.question}</span>
                </div>
                <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 text-slate-200 leading-relaxed whitespace-pre-line">
                  {item.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          askAi(q);
        }}
        className="ai-assistant-bar card p-3 flex flex-wrap sm:flex-nowrap items-center gap-3 bg-gradient-to-r from-slate-900 to-slate-800 text-white border-0"
      >
        <div className="flex items-center gap-2 pl-2 shrink-0">
          <Sparkles className="h-5 w-5 text-blue-400" />
          <span className="text-sm font-medium">AI Business Assistant</span>
        </div>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Ask me anything about your business..."
          className="flex-1 min-w-[180px] bg-white/5 rounded-lg px-3 py-2 text-sm outline-none placeholder:text-slate-400 text-white"
        />
        <div className="hidden lg:flex gap-2 flex-wrap">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              disabled={loading}
              onClick={() => askAi(s)}
              className="text-xs px-2.5 py-1.5 rounded-md bg-white/10 hover:bg-white/20 transition cursor-pointer disabled:opacity-50"
            >
              {s}
            </button>
          ))}
        </div>
        <button
          type="submit"
          disabled={loading || !q.trim()}
          className="h-9 w-9 shrink-0 grid place-items-center rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 transition cursor-pointer"
          title="Send to AI Assistant"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        </button>
      </form>
    </div>
  );
}
