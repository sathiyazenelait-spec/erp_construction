"use client";
import React, { useEffect, useState } from "react";
import { CalendarClock, Check, CheckCircle2, Plus, RefreshCw, X, XCircle } from "lucide-react";
import { getOrgAdminHeaders, getOrgAdminOrgId } from "@/lib/orgAdminApi";

export default function OrgAdminAppointmentsPage() {
  const [orgId, setOrgId] = useState<number>(1);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [showNew, setShowNew] = useState(false);
  const [apptForm, setApptForm] = useState({
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    projectName: "",
    purpose: "",
    appointmentDate: "",
    appointmentTime: "11:00 AM",
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const loadAppointments = async (currentOrgId: number) => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8081/api/org-admin/appointments/org/${currentOrgId}`, {
        headers: getOrgAdminHeaders(),
        cache: "no-store",
      });
      if (res.ok) setAppointments(await res.json());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const id = getOrgAdminOrgId();
    setOrgId(id);
    loadAppointments(id);
  }, []);

  const handleAction = async (id: number, status: string, remarks?: string) => {
    const res = await fetch(`http://localhost:8081/api/org-admin/appointments/${id}/status`, {
      method: "PUT",
      headers: getOrgAdminHeaders(),
      body: JSON.stringify({ status, adminRemarks: remarks || `Updated to ${status}` }),
    });
    if (res.ok) {
      const updated = await res.json();
      setAppointments((prev) => prev.map((a) => (a.id === id ? updated : a)));
      showToast(`Appointment #${id} marked as ${status}`);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("http://localhost:8081/api/org-admin/appointments", {
      method: "POST",
      headers: getOrgAdminHeaders(),
      body: JSON.stringify({ ...apptForm, organizationId: orgId }),
    });
    if (res.ok) {
      const created = await res.json();
      setAppointments((prev) => [created, ...prev]);
      setShowNew(false);
      setApptForm({
        clientName: "",
        clientEmail: "",
        clientPhone: "",
        projectName: "",
        purpose: "",
        appointmentDate: "",
        appointmentTime: "11:00 AM",
      });
      showToast("Client appointment scheduled");
    }
  };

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
            <CalendarClock className="h-6 w-6 text-amber-400" /> Client Appointments &amp; Approvals
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Review client site visit requests, schedule meetings, and approve or reject appointments.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => loadAppointments(orgId)}
            className="px-3.5 py-2 rounded-xl bg-[#0e1628] border border-slate-800 text-xs font-semibold text-slate-200 hover:text-white flex items-center gap-1.5"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
          <button
            onClick={() => setShowNew(true)}
            className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1.5"
          >
            <Plus className="h-3.5 w-3.5" /> New Appointment
          </button>
        </div>
      </div>

      <section className="bg-[#0e1628] border border-slate-800 rounded-2xl p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-slate-300">
            <thead className="bg-[#080d18] text-[10px] uppercase text-slate-400">
              <tr>
                <th className="p-3">Client</th>
                <th className="p-3">Project &amp; Purpose</th>
                <th className="p-3">Requested Slot</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {appointments.map((a) => (
                <tr key={a.id} className="hover:bg-slate-800/30">
                  <td className="p-3">
                    <div className="font-bold text-white">{a.clientName}</div>
                    <div className="text-[11px] text-slate-400">{a.clientEmail} • {a.clientPhone}</div>
                  </td>
                  <td className="p-3">
                    <div className="font-semibold text-slate-200">{a.projectName}</div>
                    <div className="text-[11px] text-slate-400">{a.purpose}</div>
                  </td>
                  <td className="p-3 font-mono text-slate-300">{a.appointmentDate} @ {a.appointmentTime}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      a.status === "Approved"
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                        : a.status === "Rejected"
                        ? "bg-red-500/20 text-red-300 border border-red-500/30"
                        : a.status === "Completed"
                        ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                        : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                    }`}>
                      {a.status}
                    </span>
                  </td>
                  <td className="p-3 text-right space-x-2">
                    {a.status === "Pending" && (
                      <>
                        <button onClick={() => handleAction(a.id, "Approved", "Confirmed by Admin")} className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold inline-flex items-center gap-1">
                          <Check className="h-3 w-3" /> Approve
                        </button>
                        <button onClick={() => handleAction(a.id, "Rejected", "Reschedule requested")} className="px-2.5 py-1 rounded-lg bg-red-600/80 hover:bg-red-600 text-white font-semibold inline-flex items-center gap-1">
                          <XCircle className="h-3 w-3" /> Reject
                        </button>
                      </>
                    )}
                    {a.status === "Approved" && (
                      <button onClick={() => handleAction(a.id, "Completed", "Visit completed")} className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold">
                        Mark Completed
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {showNew && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <form onSubmit={handleCreate} className="bg-[#0e1628] border border-slate-700 rounded-2xl p-6 w-full max-w-md space-y-3 text-xs">
            <div className="flex justify-between items-center"><h3 className="text-sm font-bold text-white">New Client Appointment</h3><button type="button" onClick={() => setShowNew(false)}><X className="h-4 w-4 text-slate-400" /></button></div>
            <input required placeholder="Client Name" value={apptForm.clientName} onChange={(e) => setApptForm({ ...apptForm, clientName: e.target.value })} className="w-full bg-[#080d18] border border-slate-700 rounded-lg px-3 py-2 text-white" />
            <input placeholder="Client Email" value={apptForm.clientEmail} onChange={(e) => setApptForm({ ...apptForm, clientEmail: e.target.value })} className="w-full bg-[#080d18] border border-slate-700 rounded-lg px-3 py-2 text-white" />
            <input placeholder="Client Phone" value={apptForm.clientPhone} onChange={(e) => setApptForm({ ...apptForm, clientPhone: e.target.value })} className="w-full bg-[#080d18] border border-slate-700 rounded-lg px-3 py-2 text-white" />
            <input required placeholder="Project Name" value={apptForm.projectName} onChange={(e) => setApptForm({ ...apptForm, projectName: e.target.value })} className="w-full bg-[#080d18] border border-slate-700 rounded-lg px-3 py-2 text-white" />
            <input required placeholder="Purpose of Visit" value={apptForm.purpose} onChange={(e) => setApptForm({ ...apptForm, purpose: e.target.value })} className="w-full bg-[#080d18] border border-slate-700 rounded-lg px-3 py-2 text-white" />
            <div className="grid grid-cols-2 gap-2">
              <input type="date" required value={apptForm.appointmentDate} onChange={(e) => setApptForm({ ...apptForm, appointmentDate: e.target.value })} className="bg-[#080d18] border border-slate-700 rounded-lg px-3 py-2 text-white" />
              <input required placeholder="11:00 AM" value={apptForm.appointmentTime} onChange={(e) => setApptForm({ ...apptForm, appointmentTime: e.target.value })} className="bg-[#080d18] border border-slate-700 rounded-lg px-3 py-2 text-white" />
            </div>
            <button type="submit" className="w-full py-2.5 rounded-xl bg-red-600 text-white font-bold">Save Appointment</button>
          </form>
        </div>
      )}
    </div>
  );
}
