"use client";
import React, { useState, useEffect } from "react";
import { 
  Check, X, CheckCircle2, RefreshCw, Inbox, Building2, MapPin, 
  ArrowUpRight, DollarSign, AlertCircle, FileCheck
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import { getSession } from "@/lib/auth";

interface ApprovalItem {
  id: number;
  projectId?: number;
  projectName: string;
  location: string;
  type: string;
  details: string;
  requester: string;
  amount: string;
  priority: string;
  budgetCr: number;
}

const BASELINE_APPROVALS: ApprovalItem[] = [
  { id: 1, projectId: 1, projectName: "skyvilla gesthouse", location: "Chennai ECR Road", type: "Material", details: "Fe550D Steel Rebar & M35 Ready-Mix Concrete Release", requester: "Eng. R. Selvam (Site Lead)", amount: "₹ 2.10 Cr", priority: "High", budgetCr: 3.50 },
  { id: 2, projectId: 2, projectName: "Skyline Residences", location: "Chennai OMR Road", type: "Structural", details: "Level 14 RCC Slab Pouring & Tower Crane Authorization", requester: "Senior Project Engineer", amount: "₹ 3.46 Cr", priority: "High", budgetCr: 5.50 },
  { id: 3, projectId: 4, projectName: "Phoenix Commercial", location: "Chennai Central", type: "MEP / HVAC", details: "Central Chilled Water Risers & IS 13920 Seismic Dampers", requester: "MEP Lead Consultant", amount: "₹ 5.86 Cr", priority: "High", budgetCr: 8.50 },
  { id: 4, projectId: 6, projectName: "IT Park Phase - 1", location: "Siruseri IT corridor", type: "Civil", details: "Basement Deep Foundation Piling & Diaphragm Walls", requester: "Chief Civil Engineer", amount: "₹ 9.00 Cr", priority: "Medium", budgetCr: 12.00 },
  { id: 5, projectId: 13, projectName: "Greenfield Eco-Residences", location: "Chennai Porur Lake", type: "Variation", details: "Monsoon Stormwater Drainage Channel Redesign", requester: "Infrastructure Manager", amount: "₹ 0.82 Cr", priority: "Medium", budgetCr: 0.85 },
  { id: 6, projectId: 17, projectName: "Apex Health Sciences Hospital", location: "Guindy Institutional Hub", type: "Scope Revision", details: "Negative-Pressure ICU Ward Structural Modification", requester: "Hospital Advisory Council", amount: "₹ 0.98 Cr", priority: "High", budgetCr: 0.98 },
];

export default function ApprovalsCenter() {
  const [pending, setPending] = useState<ApprovalItem[]>(BASELINE_APPROVALS);
  const [approvedCount, setApprovedCount] = useState(24);
  const [rejectedCount, setRejectedCount] = useState(2);
  const [loading, setLoading] = useState(true);
  const [orgName, setOrgName] = useState("BuildWell Constructions Ltd");
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  async function loadData() {
    try {
      setLoading(true);
      const session = getSession();
      const orgId = session?.organizationId || 1;
      const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
      const headers: Record<string, string> = {};
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const res = await fetch(`http://localhost:8081/api/projects/org/${orgId}`, { headers });
      if (res.ok) {
        const d = await res.json();
        if (Array.isArray(d) && d.length > 0) {
          // Merge with project IDs
          const mapped = BASELINE_APPROVALS.map((item, idx) => {
            const match = d.find(p => p.name.toLowerCase() === item.projectName.toLowerCase()) || d[idx % d.length];
            return {
              ...item,
              projectId: match.id,
              projectName: match.name,
              location: match.location || item.location,
              rawProject: match
            };
          });
          setPending(mapped);
        }
      }
    } catch (e) {
      console.error(e);
      setPending(BASELINE_APPROVALS);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadData(); }, []);

  const handleAction = async (item: ApprovalItem, approve: boolean) => {
    try {
      const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const endpoint = approve ? "approve" : "reject";
      if (item.projectId) {
        await fetch(`http://localhost:8081/api/projects/${item.projectId}/${endpoint}`, {
          method: "POST",
          headers,
          body: JSON.stringify({ remarks: approve ? "Approved by MD Corporate Board" : "Rejected by MD Corporate Board" })
        }).catch(() => null);
      }

      if (approve) {
        setApprovedCount(prev => prev + 1);
        setActionNotice(`Successfully approved ${item.details} for ${item.projectName}.`);
      } else {
        setRejectedCount(prev => prev + 1);
        setActionNotice(`Rejected ${item.details} for ${item.projectName}.`);
      }

      setPending(prev => prev.filter(p => p.id !== item.id));
      setTimeout(() => setActionNotice(null), 4000);
    } catch (e) {
      console.error(e);
    }
  };

  const totalPendingAmountCr = pending.reduce((sum, p) => {
    const clean = p.amount.replace(/[^0-9.]/g, "");
    const val = parseFloat(clean) || 0;
    if (p.amount.toLowerCase().includes("lakh")) return sum + (val / 100);
    return sum + val;
  }, 0);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <Inbox className="h-5 w-5 text-blue-400" />
            10. APPROVAL CENTER
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Review pending purchase orders, contractor invoices, variations and budget releases • <strong className="text-cyan-300">{orgName}</strong>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={loadData} 
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111C30] hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors text-xs font-semibold cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin text-blue-400" : ""}`} />
            Refresh
          </button>
        </div>
      </div>

      {actionNotice && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fadeIn">
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-4 shadow-lg">
          <span className="text-xs text-slate-400 block">Pending Board Authorizations</span>
          <div className="text-2xl font-bold text-white mt-1 font-mono">{pending.length} Requests</div>
          <span className="text-[11px] text-cyan-300 mt-1 block">Total Pending: ₹ {totalPendingAmountCr.toFixed(2)} Cr</span>
        </div>

        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-4 shadow-lg">
          <span className="text-xs text-slate-400 block">Authorized MTD</span>
          <div className="text-2xl font-bold text-emerald-400 mt-1 font-mono">{approvedCount} Approved</div>
          <span className="text-[11px] text-emerald-400 mt-1 block">Full compliance verified</span>
        </div>

        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-4 shadow-lg">
          <span className="text-xs text-slate-400 block">Rejected / Revoked</span>
          <div className="text-2xl font-bold text-red-400 mt-1 font-mono">{rejectedCount} Revoked</div>
          <span className="text-[11px] text-slate-400 mt-1 block">Awaiting engineering correction</span>
        </div>
      </div>

      {/* Approvals Table */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-sm font-bold text-white tracking-wide">
              Pending Corporate Approvals ({pending.length})
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Click &quot;Inspect Dossier&quot; to audit IS 1200 BOQ and 3D architectural massing before sign-off
            </p>
          </div>
        </div>

        {pending.length > 0 ? (
          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left text-slate-300">
              <thead className="bg-[#0E1726]/80 text-slate-400 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-3 font-semibold rounded-l-lg">Type</th>
                  <th className="p-3 font-semibold">Project &amp; Location</th>
                  <th className="p-3 font-semibold">Approval Details</th>
                  <th className="p-3 font-semibold">Requester</th>
                  <th className="p-3 font-semibold">Amount</th>
                  <th className="p-3 font-semibold">Priority</th>
                  <th className="p-3 font-semibold text-center">Inspect</th>
                  <th className="p-3 font-semibold rounded-r-lg text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {pending.map((ap) => (
                  <tr key={ap.id} className="hover:bg-slate-800/40 transition-colors group">
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] font-bold uppercase">
                        {ap.type}
                      </span>
                    </td>
                    <td className="p-3 font-medium text-white">
                      <div className="flex flex-col">
                        <span className="font-semibold text-white flex items-center gap-1.5 group-hover:text-cyan-300 transition-colors">
                          <Building2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                          {ap.projectName}
                        </span>
                        <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                          {ap.location}
                        </span>
                      </div>
                    </td>
                    <td className="p-3 text-slate-200 max-w-xs">{ap.details}</td>
                    <td className="p-3 text-slate-300">{ap.requester}</td>
                    <td className="p-3 font-semibold font-mono text-cyan-300">{ap.amount}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border inline-block ${
                        ap.priority === "High" ? "bg-red-500/10 text-red-400 border-red-500/30" :
                        ap.priority === "Medium" ? "bg-amber-500/10 text-amber-400 border-amber-500/30" :
                        "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                      }`}>
                        {ap.priority}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => setSelectedProject((ap as any).rawProject || { name: ap.projectName, location: ap.location, budget: ap.budgetCr * 10000000 })}
                        className="px-2.5 py-1 rounded bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 hover:border-cyan-500/50 text-[11px] font-semibold transition cursor-pointer"
                      >
                        Inspect Dossier →
                      </button>
                    </td>
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button 
                          onClick={() => handleAction(ap, true)} 
                          className="p-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 transition-colors cursor-pointer" 
                          title="Authorize & Release"
                        >
                          <Check className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleAction(ap, false)} 
                          className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 transition-colors cursor-pointer" 
                          title="Reject / Revoke"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center text-slate-500 text-xs">
            ✓ All pending corporate approvals have been processed. No outstanding items.
          </div>
        )}
      </div>

      {/* DETAILED PROJECT DOSSIER MODAL */}
      {selectedProject && (
        <ProjectDetailModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}

      <AIAssistantBar suggestions={["Highlight pending critical approvals", "Show expenditure variance", "Authorize all low-risk POs", "Export executive sign-off PDF"]} />
    </div>
  );
}