"use client";
import React, { useEffect, useState } from "react";
import { CheckCircle2, MessageSquareWarning, Plus, RefreshCw, X } from "lucide-react";
import { getOrgAdminHeaders, getOrgAdminOrgId } from "@/lib/orgAdminApi";

export default function OrgAdminComplaintsPage() {
  const [orgId, setOrgId] = useState<number>(1);
  const [complaints, setComplaints] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [filter, setFilter] = useState<"ALL" | "Open" | "In Review" | "Resolved">("ALL");

  const [showNew, setShowNew] = useState(false);
  const [compForm, setCompForm] = useState({
    submittedBy: "",
    userRole: "Client",
    projectName: "",
    category: "Complaint",
    subject: "",
    message: "",
    priority: "Medium",
  });

  const [replying, setReplying] = useState<any | null>(null);
  const [replyStatus, setReplyStatus] = useState("Resolved");
  const [replyText, setReplyText] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const loadComplaints = async (currentOrgId: number) => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8081/api/org-admin/complaints/org/${currentOrgId}`, {
        headers: getOrgAdminHeaders(),
        cache: "no-store",
      });
      if (res.ok) setComplaints(await res.json());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const id = getOrgAdminOrgId();
    setOrgId(id);
    loadComplaints(id);
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("http://localhost:8081/api/org-admin/complaints", {
      method: "POST",
      headers: getOrgAdminHeaders(),
      body: JSON.stringify({ ...compForm, organizationId: orgId }),
    });
    if (res.ok) {
      const created = await res.json();
      setComplaints((prev) => [created, ...prev]);
      setShowNew(false);
      setCompForm({
        submittedBy: "",
        userRole: "Client",
        projectName: "",
        category: "Complaint",
        subject: "",
        message: "",
        priority: "Medium",
      });
      showToast("Complaint / Feedback logged");
    }
  };

  const handleReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replying) return;
    const res = await fetch(`http://localhost:8081/api/org-admin/complaints/${replying.id}/respond`, {
      method: "PUT",
      headers: getOrgAdminHeaders(),
      body: JSON.stringify({ status: replyStatus, adminReply: replyText }),
    });
    if (res.ok) {
      const updated = await res.json();
      setComplaints((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
      setReplying(null);
      setReplyText("");
      showToast(`Ticket #${updated.id} updated to ${replyStatus}`);
    }
  };

  const visible = filter === "ALL" ? complaints : complaints.filter((c) => c.status === filter);

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white text-xs font-bold px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-widest text-red-400">Organization Admin</div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2 mt-0.5">
            <MessageSquareWarning className="h-6 w-6 text-red-400" /> Complaint &amp; Feedback Management
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Track, prioritize, and resolve client, vendor, and worker complaints or feedback.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => loadComplaints(orgId)}
            className="px-3.5 py-2 rounded-xl bg-[#0e1628] border border-slate-800 text-xs font-semibold text-slate-200 hover:text-white flex items-center gap-1.5"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
          <button
            onClick={() => setShowNew(true)}
            className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1.5"
          >
            <Plus className="h-3.5 w-3.5" /> Log Complaint / Feedback
          </button>
        </div>
      </div>

      <section className="bg-[#0e1628] border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {(["ALL", "Open", "In Review", "Resolved"] as const).map((st) => (
            <button
              key={st}
              onClick={() => setFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold border ${
                filter === st ? "bg-red-600 border-red-500 text-white" : "bg-[#080d18] border-slate-700 text-slate-300"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {visible.map((c) => (
            <div key={c.id} className="bg-[#080d18] border border-slate-800 rounded-xl p-4 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-sm font-bold text-white">{c.subject}</div>
                  <div className="text-[11px] text-slate-400">
                    {c.submittedBy} ({c.userRole}) • {c.projectName} • <span className="text-amber-300">{c.category}</span>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  c.status === "Resolved"
                    ? "bg-emerald-500/20 text-emerald-300"
                    : c.status === "In Review"
                    ? "bg-blue-500/20 text-blue-300"
                    : "bg-red-500/20 text-red-300"
                }`}>
                  {c.status}
                </span>
              </div>
              <p className="text-xs text-slate-300">{c.message}</p>
              {c.adminReply && (
                <div className="text-[11px] bg-emerald-950/30 border border-emerald-500/20 rounded-lg px-3 py-2 text-emerald-200">
                  <strong>Admin Reply:</strong> {c.adminReply}
                </div>
              )}
              <div className="flex items-center justify-between pt-1">
                <span className="text-[10px] text-slate-500">Priority: {c.priority}</span>
                <button
                  onClick={() => {
                    setReplying(c);
                    setReplyStatus(c.status === "Open" ? "Resolved" : c.status);
                    setReplyText(c.adminReply || "");
                  }}
                  className="text-xs font-semibold text-red-400 hover:text-red-300"
                >
                  Respond / Update
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {showNew && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <form onSubmit={handleCreate} className="bg-[#0e1628] border border-slate-700 rounded-2xl p-6 w-full max-w-md space-y-3 text-xs">
            <div className="flex justify-between items-center"><h3 className="text-sm font-bold text-white">Log Complaint / Feedback</h3><button type="button" onClick={() => setShowNew(false)}><X className="h-4 w-4 text-slate-400" /></button></div>
            <input required placeholder="Submitted By" value={compForm.submittedBy} onChange={(e) => setCompForm({ ...compForm, submittedBy: e.target.value })} className="w-full bg-[#080d18] border border-slate-700 rounded-lg px-3 py-2 text-white" />
            <div className="grid grid-cols-2 gap-2">
              <select value={compForm.category} onChange={(e) => setCompForm({ ...compForm, category: e.target.value })} className="bg-[#080d18] border border-slate-700 rounded-lg px-3 py-2 text-white">
                <option value="Complaint">Complaint</option>
                <option value="Feedback">Feedback</option>
                <option value="Safety">Safety</option>
              </select>
              <select value={compForm.priority} onChange={(e) => setCompForm({ ...compForm, priority: e.target.value })} className="bg-[#080d18] border border-slate-700 rounded-lg px-3 py-2 text-white">
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
            <input required placeholder="Project Name" value={compForm.projectName} onChange={(e) => setCompForm({ ...compForm, projectName: e.target.value })} className="w-full bg-[#080d18] border border-slate-700 rounded-lg px-3 py-2 text-white" />
            <input required placeholder="Subject" value={compForm.subject} onChange={(e) => setCompForm({ ...compForm, subject: e.target.value })} className="w-full bg-[#080d18] border border-slate-700 rounded-lg px-3 py-2 text-white" />
            <textarea required rows={3} placeholder="Details..." value={compForm.message} onChange={(e) => setCompForm({ ...compForm, message: e.target.value })} className="w-full bg-[#080d18] border border-slate-700 rounded-lg px-3 py-2 text-white" />
            <button type="submit" className="w-full py-2.5 rounded-xl bg-red-600 text-white font-bold">Submit Entry</button>
          </form>
        </div>
      )}

      {replying && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <form onSubmit={handleReply} className="bg-[#0e1628] border border-slate-700 rounded-2xl p-6 w-full max-w-md space-y-3 text-xs">
            <div className="flex justify-between items-center"><h3 className="text-sm font-bold text-white">Respond to #{replying.id}</h3><button type="button" onClick={() => setReplying(null)}><X className="h-4 w-4 text-slate-400" /></button></div>
            <div className="text-slate-300 font-semibold">{replying.subject}</div>
            <select value={replyStatus} onChange={(e) => setReplyStatus(e.target.value)} className="w-full bg-[#080d18] border border-slate-700 rounded-lg px-3 py-2 text-white">
              <option value="Open">Open</option>
              <option value="In Review">In Review</option>
              <option value="Resolved">Resolved</option>
            </select>
            <textarea required rows={3} placeholder="Admin response / resolution notes..." value={replyText} onChange={(e) => setReplyText(e.target.value)} className="w-full bg-[#080d18] border border-slate-700 rounded-lg px-3 py-2 text-white" />
            <button type="submit" className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold">Save Response</button>
          </form>
        </div>
      )}
    </div>
  );
}
