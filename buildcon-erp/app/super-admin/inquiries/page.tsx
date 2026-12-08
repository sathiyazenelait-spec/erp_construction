"use client";
import React, { useEffect, useState } from "react";
import { MessageSquare, Mail, Phone, Building2, CheckCircle2, Trash2, RefreshCcw } from "lucide-react";

interface ContactQueryItem {
  id: number;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject?: string;
  message: string;
  status: string;
  createdAt?: string;
}

export default function SuperAdminInquiries() {
  const [queries, setQueries] = useState<ContactQueryItem[]>([]);
  const [loading, setLoading] = useState(true);

  const getHeaders = () => {
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  const loadQueries = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:8081/api/contact-queries", {
        headers: getHeaders(),
        cache: "no-store",
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) setQueries(data);
      }
    } catch {}
    finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQueries();
  }, []);

  const updateStatus = async (id: number, status: string) => {
    try {
      const res = await fetch(`http://localhost:8081/api/contact-queries/${id}/status?status=${encodeURIComponent(status)}`, {
        method: "PUT",
        headers: getHeaders(),
      });
      if (res.ok) loadQueries();
    } catch {}
  };

  const deleteQuery = async (id: number) => {
    if (!confirm("Delete this contact query?")) return;
    try {
      const res = await fetch(`http://localhost:8081/api/contact-queries/${id}`, {
        method: "DELETE",
        headers: getHeaders(),
      });
      if (res.ok) loadQueries();
    } catch {}
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-emerald-400" />
            PUBLIC CONTACT QUERIES
          </h2>
          <p className="text-xs text-slate-400">
            Inquiries submitted from the public website Contact form (persisted in MySQL)
          </p>
        </div>
        <button
          onClick={loadQueries}
          className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1.5"
        >
          <RefreshCcw className="h-3.5 w-3.5" /> Refresh
        </button>
      </div>

      {loading ? (
        <div className="p-10 text-center text-xs text-slate-400">Loading contact queries...</div>
      ) : queries.length === 0 ? (
        <div className="bg-[#0e1628] border border-slate-800 rounded-xl p-10 text-center text-xs text-slate-400">
          No contact queries received yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {queries.map((q) => (
            <div key={q.id} className="bg-[#0e1628] border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white">{q.name}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                        q.status === "Resolved"
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                          : q.status === "Reviewed"
                          ? "bg-blue-500/10 text-blue-400 border-blue-500/30"
                          : "bg-amber-500/10 text-amber-300 border-amber-500/30"
                      }`}
                    >
                      {q.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400 mt-1">
                    <span className="flex items-center gap-1">
                      <Mail className="h-3 w-3 text-cyan-400" /> {q.email}
                    </span>
                    {q.phone && (
                      <span className="flex items-center gap-1">
                        <Phone className="h-3 w-3 text-emerald-400" /> {q.phone}
                      </span>
                    )}
                    {q.company && (
                      <span className="flex items-center gap-1">
                        <Building2 className="h-3 w-3 text-[#FF2E93]" /> {q.company}
                      </span>
                    )}
                    {q.createdAt && (
                      <span>{String(q.createdAt).replace("T", " ").slice(0, 16)}</span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {q.status !== "Reviewed" && (
                    <button
                      onClick={() => updateStatus(q.id, "Reviewed")}
                      className="px-2.5 py-1 rounded text-[10px] font-bold bg-blue-500/15 text-blue-300 border border-blue-500/30 hover:bg-blue-500 hover:text-white transition"
                    >
                      Mark Reviewed
                    </button>
                  )}
                  {q.status !== "Resolved" && (
                    <button
                      onClick={() => updateStatus(q.id, "Resolved")}
                      className="px-2.5 py-1 rounded text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500 hover:text-white transition flex items-center gap-1"
                    >
                      <CheckCircle2 className="h-3 w-3" /> Resolve
                    </button>
                  )}
                  <button
                    onClick={() => deleteQuery(q.id)}
                    className="p-1.5 rounded text-rose-400 hover:bg-rose-500/15 transition"
                    title="Delete Query"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {q.subject && (
                <div className="text-xs font-semibold text-cyan-300">Subject: {q.subject}</div>
              )}
              <p className="text-xs text-slate-300 bg-[#080d18] border border-slate-800/80 rounded-lg p-3 leading-relaxed">
                {q.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
