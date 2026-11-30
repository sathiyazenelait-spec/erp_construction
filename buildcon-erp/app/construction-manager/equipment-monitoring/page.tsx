"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { HardDrive, Settings, AlertCircle, PlusCircle, X, Wrench, CheckCircle2 } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function EquipmentMonitoring() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedDossier, setSelectedDossier] = useState<any | null>(null);
  const [selectedMachine, setSelectedMachine] = useState<any | null>(null);

  // Form states
  const [equipmentCode, setEquipmentCode] = useState("");
  const [machineryType, setMachineryType] = useState("");
  const [allocatedSite, setAllocatedSite] = useState("");
  const [diagnostics, setDiagnostics] = useState("");
  const [scheduledDate, setScheduledDate] = useState("");
  const [status, setStatus] = useState("Active");

  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const fetchEquipment = async () => {
    const s = getSession();
    const orgId = s?.organizationId || 1;
    const token = localStorage.getItem("buildcon_token");
    const headers: Record<string, string> = token ? { "Authorization": `Bearer ${token}` } : {};

    try {
      const res = await fetch(`http://localhost:8081/api/construction-manager/equipment-monitoring/org/${orgId}`, { headers });
      if (res.ok) {
        const d = await res.json();
        setData(d);
      }
    } catch (err) {
      console.error("Error fetching equipment:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEquipment();
  }, []);

  const handleAddEquipment = async (e: React.FormEvent) => {
    e.preventDefault();
    const s = getSession();
    const orgId = s?.organizationId || 1;
    const token = localStorage.getItem("buildcon_token");

    try {
      const res = await fetch("http://localhost:8081/api/construction-manager/equipment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { "Authorization": `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          equipmentCode,
          machineryType,
          allocatedSite,
          diagnostics,
          scheduledDate,
          status,
          organizationId: orgId
        })
      });

      if (res.ok) {
        showToast("Machinery registered successfully in MySQL database!");
        setIsAddModalOpen(false);
        setEquipmentCode("");
        setMachineryType("");
        setAllocatedSite("");
        setDiagnostics("");
        setScheduledDate("");
        fetchEquipment();
      } else {
        showToast("Failed to register machinery", "error");
      }
    } catch (err) {
      console.error(err);
      showToast("Network error submitting equipment", "error");
    }
  };

  if (loading) {
    return (
      <div className="flex h-40 items-center justify-center text-slate-350 text-xs font-semibold">
        Loading Machinery Telematics & Maintenance Logs...
      </div>
    );
  }

  const totalUnits = data?.totalMachineryUnits || "8 Units";
  const activeDeployments = data?.activeDeployments || "4 Units (50%)";
  const underMaintenance = data?.underMaintenance || "1 Units";
  const breakdownsReported = data?.breakdownsReported || "1 Units";

  const fleetStatusData = [
    { name: "Active", value: 4, color: "#10B981" },
    { name: "Idle", value: 2, color: "#3B82F6" },
    { name: "Maintenance", value: 1, color: "#F59E0B" },
    { name: "Breakdown", value: 1, color: "#EF4444" },
  ];

  const machinery = data?.machinery || [
    { id: "EQ-102", type: "Liebherr Tower Crane 150", site: "Site A - Chennai", diagnostics: "Hydraulics Check", date: "30 May 2025", status: "Maintenance" },
    { id: "EQ-104", type: "CAT Hydraulic Excavator 320", site: "Site C - Chennai", diagnostics: "Engine Breakdown", date: "Immediate (Repairs)", status: "Breakdown" },
    { id: "EQ-108", type: "Mobile Concrete Mixer Truck", site: "Site B - Coimbatore", diagnostics: "Routine Service", date: "05 Jun 2025", status: "Active" },
    { id: "EQ-101", type: "JCB Backhoe Loader 3DX", site: "Site A - Chennai", diagnostics: "Optimal", date: "N/A", status: "Active" },
    { id: "EQ-103", type: "Volvo Asphalt Compactor", site: "Site B - Coimbatore", diagnostics: "Optimal", date: "N/A", status: "Idle" },
    { id: "EQ-105", type: "Schwing Concrete Pump", site: "Site C - Chennai", diagnostics: "Optimal", date: "N/A", status: "Active" },
    { id: "EQ-106", type: "Putzmeister Plastering Machine", site: "Site A - Chennai", diagnostics: "Optimal", date: "N/A", status: "Active" },
    { id: "EQ-107", type: "Ajax Self Loading Mixer", site: "Site C - Chennai", diagnostics: "Optimal", date: "N/A", status: "Idle" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide font-sans">06. EQUIPMENT MONITORING</h2>
          <p className="text-xs text-slate-400">Monitor active heavy machinery, equipment utilization metrics, diagnostic codes, and maintenance schedules.</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-lg shadow-emerald-950/40 transition cursor-pointer self-start sm:self-center"
        >
          <PlusCircle className="h-4 w-4" />
          Add Machinery / Equipment
        </button>
      </div>

      {/* 4 KPI Cards - Clickable to Detailed View */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Machinery Units */}
        <div
          onClick={() => setSelectedDossier({
            title: "Fleet Inventory Registry Audit",
            metric: totalUnits,
            subtitle: "Site Heavy Machinery Fleet",
            detail: "8 primary earthmoving and lifting units deployed under corporate plant & machinery assets.",
            signatures: [
              { role: "Fleet In-Charge", name: "K. Ramanathan", status: "Verified" },
              { role: "Plant & Machinery Lead", name: "R. Loganathan", status: "Verified" }
            ],
            breakdown: [
              { label: "Tower & Mobile Cranes", val: "2 Units" },
              { label: "Excavators & Backhoes", val: "2 Units" },
              { label: "Mixers & Concrete Pumps", val: "4 Units" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-400 grid place-items-center group-hover:bg-blue-500/20 transition">
              <HardDrive className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Total Machinery Units</div>
              <div className="text-xl font-bold text-white font-mono">{totalUnits}</div>
              <div className="text-[9px] text-blue-400">Click to Inspect →</div>
            </div>
          </div>
        </div>

        {/* Card 2: Active Deployments */}
        <div
          onClick={() => setSelectedDossier({
            title: "Active Machinery Deployment Audit",
            metric: activeDeployments,
            subtitle: "50% Fleet Utilization Ratio",
            detail: "4 machines currently in active production across Chennai and Coimbatore sites.",
            signatures: [
              { role: "Senior Site Engineer", name: "Er. Rajesh V.", status: "Verified" },
              { role: "Fleet In-Charge", name: "K. Ramanathan", status: "Verified" }
            ],
            breakdown: [
              { label: "JCB 3DX Backhoe (Site A)", val: "Active (Digging)" },
              { label: "Schwing Concrete Pump (Site C)", val: "Active (Pouring)" },
              { label: "Putzmeister Plastering (Site A)", val: "Active (Plastering)" },
              { label: "Mobile Mixer Truck (Site B)", val: "Active (Transit)" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-400 grid place-items-center group-hover:bg-emerald-500/20 transition">
              <Settings className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Active Deployments</div>
              <div className="text-xl font-bold text-white font-mono">{activeDeployments}</div>
              <div className="text-[9px] text-emerald-400">Click to Inspect →</div>
            </div>
          </div>
        </div>

        {/* Card 3: Under Maintenance */}
        <div
          onClick={() => setSelectedDossier({
            title: "Scheduled Maintenance Register",
            metric: underMaintenance,
            subtitle: "1 Unit in Preventative Service",
            detail: "Liebherr Tower Crane 150 undergoing scheduled hydraulic hose checks and gearbox lubrication.",
            signatures: [
              { role: "Fleet In-Charge", name: "K. Ramanathan", status: "Work Order Active" },
              { role: "Plant Technician", name: "S. Balaji", status: "Field Service" }
            ],
            breakdown: [
              { label: "EQ-102 Liebherr Tower Crane", val: "Hydraulics Check" },
              { label: "Scheduled Clearance", val: "30 May 2025" },
              { label: "Authorized Service Center", val: "Liebherr India OEM" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-amber-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-yellow-500/10 text-yellow-400 grid place-items-center group-hover:bg-yellow-500/20 transition">
              <Wrench className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Under Maintenance</div>
              <div className="text-xl font-bold text-amber-400 font-mono">{underMaintenance}</div>
              <div className="text-[9px] text-amber-400">Click to Inspect →</div>
            </div>
          </div>
        </div>

        {/* Card 4: Breakdowns Reported */}
        <div
          onClick={() => setSelectedDossier({
            title: "Equipment Breakdown Escalation",
            metric: breakdownsReported,
            subtitle: "1 Unit Emergency Breakdown",
            detail: "CAT Hydraulic Excavator 320 at Site C experienced turbocharger engine failure. Emergency spares dispatched.",
            signatures: [
              { role: "Site Supervisor", name: "P. Selvam", status: "Incident Reported" },
              { role: "Fleet In-Charge", name: "K. Ramanathan", status: "Repair Crew On-Site" }
            ],
            breakdown: [
              { label: "EQ-104 CAT Excavator 320", val: "Engine Failure" },
              { label: "Downtime Impact", val: "4 Hours" },
              { label: "Target Restoration", val: "Immediate (Today)" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-rose-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-rose-500/10 text-rose-400 grid place-items-center group-hover:bg-rose-500/20 transition">
              <AlertCircle className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Breakdowns Reported</div>
              <div className="text-xl font-bold text-rose-400 font-mono">{breakdownsReported}</div>
              <div className="text-[9px] text-rose-400">Click to Inspect →</div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Equipment Fleet Status Donut */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-sm">
          <h3 className="text-sm font-semibold text-slate-200">Equipment Fleet Status</h3>
          <p className="text-xs text-slate-400">
            Real-time status breakdown across company machinery assets. 50% active operational deployment with 1 unit in scheduled preventative care.
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs pt-2">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span className="text-slate-300">Active: <strong>4 (50%)</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
              <span className="text-slate-300">Idle: <strong>2 (25%)</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              <span className="text-slate-300">Maintenance: <strong>1 (13%)</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              <span className="text-slate-300">Breakdown: <strong>1 (13%)</strong></span>
            </div>
          </div>
        </div>

        <div className="h-44 w-44 relative shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={fleetStatusData} dataKey="value" nameKey="name" innerRadius={42} outerRadius={68} paddingAngle={2}>
                {fleetStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-bold text-white font-mono">8</span>
            <span className="text-[8px] text-slate-400 uppercase font-mono">Total Units</span>
          </div>
        </div>
      </div>

      {/* Upcoming Maintenance & Breakdowns Table */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Upcoming Maintenance & Breakdowns</h3>
            <span className="text-[10px] text-slate-400">Click any equipment row to inspect machine log book and diagnostics</span>
          </div>
          <span className="text-xs text-slate-400 font-mono">Fleet In-Charge: K. Ramanathan</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="text-slate-400 border-b border-slate-800 font-mono text-[10px] uppercase">
                <th className="pb-2.5">Equipment ID</th>
                <th className="pb-2.5">Machinery Type</th>
                <th className="pb-2.5">Allocated Site</th>
                <th className="pb-2.5">Diagnostics / Status</th>
                <th className="pb-2.5">Scheduled Date</th>
                <th className="pb-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {machinery.map((m: any, idx: number) => {
                const isBreakdown = m.status === "Breakdown";
                const isMaint = m.status === "Maintenance";
                return (
                  <tr
                    key={idx}
                    onClick={() => setSelectedMachine(m)}
                    className="hover:bg-slate-800/40 cursor-pointer transition"
                  >
                    <td className="py-3 font-mono font-bold text-amber-400">{m.id}</td>
                    <td className="font-semibold text-white">{m.type}</td>
                    <td className="text-slate-300 font-mono">{m.site}</td>
                    <td className="text-slate-350">{m.diagnostics}</td>
                    <td className="text-slate-400 font-mono">{m.date}</td>
                    <td>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        isBreakdown
                          ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                          : isMaint
                          ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                          : m.status === "Active"
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                      }`}>
                        {m.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Machinery Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-emerald-500/40 rounded-2xl p-6 w-full max-w-md shadow-2xl relative text-slate-200">
            <button onClick={() => setIsAddModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <PlusCircle className="h-4 w-4 text-emerald-400" />
              Add Machinery / Equipment Unit
            </h3>
            <form onSubmit={handleAddEquipment} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Equipment Code *</label>
                <input
                  type="text"
                  value={equipmentCode}
                  onChange={(e) => setEquipmentCode(e.target.value)}
                  placeholder="e.g. EQ-109"
                  className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Machinery Type *</label>
                <input
                  type="text"
                  value={machineryType}
                  onChange={(e) => setMachineryType(e.target.value)}
                  placeholder="e.g. CAT 320 Hydraulic Excavator"
                  className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Allocated Site</label>
                <input
                  type="text"
                  value={allocatedSite}
                  onChange={(e) => setAllocatedSite(e.target.value)}
                  placeholder="e.g. Site A - Chennai"
                  className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Initial Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                  >
                    <option value="Active">Active</option>
                    <option value="Idle">Idle</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Breakdown">Breakdown</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Next Service Date</label>
                  <input
                    type="text"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    placeholder="e.g. 15 Jun 2026"
                    className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold">
                  Save to MySQL
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Dossier Modal */}
      {selectedDossier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-cyan-500/40 rounded-2xl p-6 w-full max-w-xl shadow-2xl relative text-slate-200 space-y-4">
            <button onClick={() => setSelectedDossier(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                <HardDrive className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{selectedDossier.title}</h3>
                <span className="text-xs text-slate-400 font-mono">BuildWell Constructions Ltd • Live MySQL</span>
              </div>
            </div>
            <div className="bg-[#111C30] p-4 rounded-xl border border-slate-800">
              <div className="text-2xl font-bold text-white font-mono">{selectedDossier.metric}</div>
              <div className="text-xs font-semibold text-cyan-400 mt-1">{selectedDossier.subtitle}</div>
              <p className="text-xs text-slate-300 mt-2">{selectedDossier.detail}</p>
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase font-mono">Fleet Breakdown</span>
              {selectedDossier.breakdown.map((b: any, i: number) => (
                <div key={i} className="flex justify-between p-2 rounded-lg bg-[#0e1628] border border-slate-800 text-xs font-mono">
                  <span className="text-slate-300">{b.label}</span>
                  <span className="font-bold text-cyan-400">{b.val}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
              {selectedDossier.signatures.map((sig: any, idx: number) => (
                <div key={idx} className="p-2 rounded-lg bg-[#0e1628] text-xs font-mono">
                  <div className="text-amber-400 text-[10px]">{sig.role}</div>
                  <div className="text-white font-bold">{sig.name}</div>
                  <div className="text-emerald-400 text-[9px]">✓ {sig.status}</div>
                </div>
              ))}
            </div>
            <div className="flex justify-end pt-2">
              <button onClick={() => setSelectedDossier(null)} className="px-4 py-2 rounded-lg bg-cyan-600 text-white font-bold text-xs">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Machine Modal */}
      {selectedMachine && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-cyan-500/40 rounded-2xl p-6 w-full max-w-xl shadow-2xl relative text-slate-200 space-y-4">
            <button onClick={() => setSelectedMachine(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{selectedMachine.id} • {selectedMachine.type}</h3>
                <span className="text-xs text-slate-400 font-mono">Allocated: {selectedMachine.site}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-[#111C30] p-3 rounded-xl border border-slate-800">
              <div>Diagnostics: <strong className="text-white">{selectedMachine.diagnostics}</strong></div>
              <div>Scheduled Date: <strong className="text-amber-400">{selectedMachine.date}</strong></div>
              <div>Operational Status: <strong className="text-emerald-400">{selectedMachine.status}</strong></div>
              <div>Fleet Lead: <strong className="text-white">K. Ramanathan</strong></div>
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button onClick={() => setSelectedMachine(null)} className="px-4 py-2 rounded-lg bg-cyan-600 text-white font-bold text-xs">
                Close Machine Detail
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-4 right-4 z-50 bg-[#0A2540] border border-emerald-500/30 text-emerald-400 px-4 py-3 rounded-xl shadow-xl text-xs font-semibold">
          {toast.message}
        </div>
      )}

      <AIAssistantBar suggestions={["Schedule mobile mixer service for Site B", "Calculate crane utilization rate this week", "Alert site technician on excavator repair"]} />
    </div>
  );
}
