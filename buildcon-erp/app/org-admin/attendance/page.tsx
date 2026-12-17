"use client";
import React, { useEffect, useState } from "react";
import { CheckCircle2, ClipboardCheck, Plus, RefreshCw, X } from "lucide-react";
import { getOrgAdminHeaders, getOrgAdminOrgId } from "@/lib/orgAdminApi";

export default function OrgAdminAttendancePage() {
  const [orgId, setOrgId] = useState<number>(1);
  const [attendance, setAttendance] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [showNew, setShowNew] = useState(false);
  const [attForm, setAttForm] = useState({
    workerName: "",
    trade: "Mason",
    siteName: "",
    attendanceDate: new Date().toISOString().slice(0, 10),
    shift: "Day Shift",
    status: "Present",
    hoursWorked: "8",
    notes: "",
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const loadAttendance = async (currentOrgId: number) => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8081/api/org-admin/attendance/org/${currentOrgId}`, {
        headers: getOrgAdminHeaders(),
        cache: "no-store",
      });
      if (res.ok) setAttendance(await res.json());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const id = getOrgAdminOrgId();
    setOrgId(id);
    loadAttendance(id);
  }, []);

  const handleStatusUpdate = async (id: number, status: string, hoursWorked: number) => {
    const res = await fetch(`http://localhost:8081/api/org-admin/attendance/${id}/status`, {
      method: "PUT",
      headers: getOrgAdminHeaders(),
      body: JSON.stringify({ status, hoursWorked }),
    });
    if (res.ok) {
      const updated = await res.json();
      setAttendance((prev) => prev.map((a) => (a.id === id ? updated : a)));
      showToast(`Attendance updated to ${status}`);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("http://localhost:8081/api/org-admin/attendance", {
      method: "POST",
      headers: getOrgAdminHeaders(),
      body: JSON.stringify({ ...attForm, hoursWorked: Number(attForm.hoursWorked), organizationId: orgId }),
    });
    if (res.ok) {
      const created = await res.json();
      setAttendance((prev) => [created, ...prev]);
      setShowNew(false);
      setAttForm({
        workerName: "",
        trade: "Mason",
        siteName: "",
        attendanceDate: new Date().toISOString().slice(0, 10),
        shift: "Day Shift",
        status: "Present",
        hoursWorked: "8",
        notes: "",
      });
      showToast("Labour attendance recorded");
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
            <ClipboardCheck className="h-6 w-6 text-blue-400" /> Labour Attendance
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Track daily site attendance, shifts, trades, and working hours across sites.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => loadAttendance(orgId)}
            className="px-3.5 py-2 rounded-xl bg-[#0e1628] border border-slate-800 text-xs font-semibold text-slate-200 hover:text-white flex items-center gap-1.5"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
          <button
            onClick={() => setShowNew(true)}
            className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1.5"
          >
            <Plus className="h-3.5 w-3.5" /> Record Attendance
          </button>
        </div>
      </div>

      <section className="bg-[#0e1628] border border-slate-800 rounded-2xl p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-slate-300">
            <thead className="bg-[#080d18] text-[10px] uppercase text-slate-400">
              <tr>
                <th className="p-3">Worker</th>
                <th className="p-3">Trade</th>
                <th className="p-3">Site</th>
                <th className="p-3">Date / Shift</th>
                <th className="p-3">Hours</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Mark Attendance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {attendance.map((a) => (
                <tr key={a.id}>
                  <td className="p-3 font-semibold text-white">{a.workerName}</td>
                  <td className="p-3">{a.trade}</td>
                  <td className="p-3">{a.siteName}</td>
                  <td className="p-3">{a.attendanceDate} • {a.shift}</td>
                  <td className="p-3">{a.hoursWorked} hrs</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      a.status === "Present"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : a.status === "Half-Day"
                        ? "bg-amber-500/20 text-amber-300"
                        : "bg-red-500/20 text-red-300"
                    }`}>
                      {a.status}
                    </span>
                  </td>
                  <td className="p-3 text-right space-x-1.5">
                    <button onClick={() => handleStatusUpdate(a.id, "Present", 8)} className="px-2 py-1 rounded bg-emerald-600/20 text-emerald-300 hover:bg-emerald-600 hover:text-white text-[10px] font-bold">Present</button>
                    <button onClick={() => handleStatusUpdate(a.id, "Half-Day", 4)} className="px-2 py-1 rounded bg-amber-600/20 text-amber-300 hover:bg-amber-600 hover:text-white text-[10px] font-bold">Half-Day</button>
                    <button onClick={() => handleStatusUpdate(a.id, "Absent", 0)} className="px-2 py-1 rounded bg-red-600/20 text-red-300 hover:bg-red-600 hover:text-white text-[10px] font-bold">Absent</button>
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
            <div className="flex justify-between items-center"><h3 className="text-sm font-bold text-white">Record Labour Attendance</h3><button type="button" onClick={() => setShowNew(false)}><X className="h-4 w-4 text-slate-400" /></button></div>
            <input required placeholder="Worker Name" value={attForm.workerName} onChange={(e) => setAttForm({ ...attForm, workerName: e.target.value })} className="w-full bg-[#080d18] border border-slate-700 rounded-lg px-3 py-2 text-white" />
            <div className="grid grid-cols-2 gap-2">
              <input required placeholder="Trade (Mason, Welder...)" value={attForm.trade} onChange={(e) => setAttForm({ ...attForm, trade: e.target.value })} className="bg-[#080d18] border border-slate-700 rounded-lg px-3 py-2 text-white" />
              <input required placeholder="Site Name" value={attForm.siteName} onChange={(e) => setAttForm({ ...attForm, siteName: e.target.value })} className="bg-[#080d18] border border-slate-700 rounded-lg px-3 py-2 text-white" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <input type="date" required value={attForm.attendanceDate} onChange={(e) => setAttForm({ ...attForm, attendanceDate: e.target.value })} className="bg-[#080d18] border border-slate-700 rounded-lg px-2 py-2 text-white" />
              <select value={attForm.status} onChange={(e) => setAttForm({ ...attForm, status: e.target.value })} className="bg-[#080d18] border border-slate-700 rounded-lg px-2 py-2 text-white">
                <option value="Present">Present</option>
                <option value="Half-Day">Half-Day</option>
                <option value="Absent">Absent</option>
              </select>
              <input type="number" min="0" max="16" value={attForm.hoursWorked} onChange={(e) => setAttForm({ ...attForm, hoursWorked: e.target.value })} className="bg-[#080d18] border border-slate-700 rounded-lg px-2 py-2 text-white" />
            </div>
            <button type="submit" className="w-full py-2.5 rounded-xl bg-red-600 text-white font-bold">Save Attendance Record</button>
          </form>
        </div>
      )}
    </div>
  );
}
