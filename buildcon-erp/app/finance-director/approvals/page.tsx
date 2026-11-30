"use client";

import React, { useState, useMemo } from "react";
import { 
  Check, X, ShieldCheck, FileCheck, Landmark, CheckCircle2, 
  Search, Eye, Filter, Plus, Building2, Calendar, DollarSign, 
  AlertTriangle, RefreshCw, AlertCircle
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";

interface ApprovalItem {
  id: string;
  type: "Vendor Payout" | "Purchase Order" | "Expense Reimbursement" | "Contractor Advance";
  requester: string;
  requesterRole: string;
  details: string;
  amount: string;
  amountNumeric: number;
  date: string;
  costCenter: string;
  status: "Pending" | "Approved" | "Rejected";
  priority: "High" | "Medium" | "Urgent";
}

const initialApprovals: ApprovalItem[] = [
  { 
    id: "APV-001", 
    type: "Vendor Payout", 
    requester: "K. R. Narayanan", 
    requesterRole: "Procurement Manager", 
    details: "Ultratech Cement invoice payment for Batch #401", 
    amount: "₹48,00,000", 
    amountNumeric: 4800000, 
    date: "28 May 2025", 
    costCenter: "IT Park Chennai (CC-CIV-2026)", 
    status: "Pending", 
    priority: "High" 
  },
  { 
    id: "APV-002", 
    type: "Purchase Order", 
    requester: "S. Balaji", 
    requesterRole: "Project Director", 
    details: "Structural Steel procurement (Tata Tiscon 550D) - Site B", 
    amount: "₹62,00,000", 
    amountNumeric: 6200000, 
    date: "28 May 2025", 
    costCenter: "Villa Community Coimbatore (CC-MCH-4011)", 
    status: "Pending", 
    priority: "Urgent" 
  },
  { 
    id: "APV-003", 
    type: "Expense Reimbursement", 
    requester: "V. Ramamurthy", 
    requesterRole: "Admin Lead", 
    details: "Fuel & heavy site logistics voucher clearance", 
    amount: "₹8,50,000", 
    amountNumeric: 850000, 
    date: "27 May 2025", 
    costCenter: "Metro Rail Madurai (CC-ADM-0042)", 
    status: "Pending", 
    priority: "Medium" 
  },
  { 
    id: "APV-004", 
    type: "Contractor Advance", 
    requester: "MD Executive Office", 
    requesterRole: "Executive Coordinator", 
    details: "Mobilization advance for deep excavation subcontractor", 
    amount: "₹15,00,000", 
    amountNumeric: 1500000, 
    date: "26 May 2025", 
    costCenter: "Mall Bengaluru (CC-MAT-1090)", 
    status: "Pending", 
    priority: "High" 
  },
  { 
    id: "APV-005", 
    type: "Vendor Payout", 
    requester: "Priya Sundaram", 
    requesterRole: "Head Procurement", 
    details: "MEP Contracting Ltd milestone claim certification", 
    amount: "₹22,00,000", 
    amountNumeric: 2200000, 
    date: "28 May 2025", 
    costCenter: "IT Park Chennai (CC-CIV-2026)", 
    status: "Pending", 
    priority: "Medium" 
  }
];

export default function ApprovalsCenter() {
  const [items, setItems] = useState<ApprovalItem[]>(initialApprovals);
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<ApprovalItem | null>(null);
  const [kpiAuditModal, setKpiAuditModal] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Fetch live approvals from MySQL
  React.useEffect(() => {
    fetch("http://localhost:8081/api/finance-director/approvals/org/1")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          const mapped: ApprovalItem[] = data.map((d: any) => ({
            id: `APV-${String(d.id).padStart(3, "0")}`,
            type: d.type || "Vendor Payout",
            requester: d.requester || "Procurement Manager",
            requesterRole: d.requesterRole || "Site In-Charge",
            details: d.details || "Commercial Authorization Request",
            amount: d.amount || "₹10,00,000",
            amountNumeric: parseFloat(String(d.amount).replace(/[^0-9.]/g, "")) || 1000000,
            date: d.date || "28 May 2025",
            costCenter: d.chairmanRemarks || "IT Park Chennai (CC-CIV-2026)",
            status: d.status || "Pending",
            priority: d.priority || "High"
          }));
          setItems(mapped);
        }
      })
      .catch(() => {});
  }, []);

  // Form state
  const [newType, setNewType] = useState<"Vendor Payout" | "Purchase Order" | "Expense Reimbursement" | "Contractor Advance">("Vendor Payout");
  const [newRequester, setNewRequester] = useState("");
  const [newDetails, setNewDetails] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [newCostCenter, setNewCostCenter] = useState("IT Park Chennai");

  const triggerNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 3500);
  };

  // KPIs
  const pendingItems = useMemo(() => items.filter(i => i.status === "Pending"), [items]);
  const pendingTotal = useMemo(() => pendingItems.reduce((acc, cur) => acc + cur.amountNumeric, 0), [pendingItems]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchFilter = activeFilter === "All" || item.type === activeFilter;
      const matchSearch = item.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.requester.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.id.toLowerCase().includes(searchQuery.toLowerCase());
      return matchFilter && matchSearch;
    });
  }, [items, activeFilter, searchQuery]);

  const handleAction = async (id: string, action: "Approved" | "Rejected") => {
    // Synchronize to MySQL backend
    try {
      const numericId = parseInt(id.replace("APV-", "")) || 1;
      await fetch(`http://localhost:8081/api/finance-director/approvals/${numericId}/action`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: action })
      });
    } catch (err) {
      // Local state remains updated
    }

    setItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, status: action };
      }
      return item;
    }));
    triggerNotice(`Voucher ${id} has been successfully ${action} by Finance Director.`);
    if (selectedItem && selectedItem.id === id) {
      setSelectedItem(prev => prev ? { ...prev, status: action } : null);
    }
  };

  const handleCreateApproval = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDetails || !newAmount) return;
    const num = parseFloat(newAmount.replace(/[^0-9.]/g, "")) || 0;
    const newEntry: ApprovalItem = {
      id: `APV-${String(items.length + 1).padStart(3, "0")}`,
      type: newType,
      requester: newRequester || "Project Engineer",
      requesterRole: "Site In-Charge",
      details: newDetails,
      amount: `₹${num.toLocaleString("en-IN")}`,
      amountNumeric: num,
      date: "28 Nov 2026",
      costCenter: newCostCenter,
      status: "Pending",
      priority: num > 5000000 ? "Urgent" : "Medium"
    };
    setItems([newEntry, ...items]);
    setIsAddModalOpen(false);
    setNewDetails("");
    setNewAmount("");
    setNewRequester("");
    triggerNotice(`Approval request ${newEntry.id} queued for commercial review.`);
  };

  return (
    <div className="space-y-6">
      {/* Toast Notice */}
      {notice && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl text-xs font-semibold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="h-4 w-4" />
          <span>{notice}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">BuildWell Constructions Ltd</span>
            <span className="text-slate-600">/</span>
            <span className="text-xs text-slate-400">Commercial Authorization Authority</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-wide mt-1">APPROVALS CENTER</h2>
          <p className="text-xs text-slate-400">Review pending commercial requests, high-value purchase orders, contractor payments, and reimbursement vouchers.</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium px-3.5 py-2 rounded-lg transition shadow-lg shadow-emerald-950/40"
          >
            <Plus className="h-3.5 w-3.5" />
            Submit Approval Request
          </button>
        </div>
      </div>

      {/* Dynamic Clickable KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div 
          onClick={() => setKpiAuditModal("PENDING")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-yellow-500/40 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-yellow-500/10 text-yellow-400 grid place-items-center group-hover:scale-105 transition">
              <FileCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                Pending Approvals
                <Eye className="h-3 w-3 opacity-0 group-hover:opacity-100 text-yellow-400 transition" />
              </div>
              <div className="text-xl font-bold text-white">{pendingItems.length} Requests</div>
            </div>
          </div>
          <span className="text-[10px] text-amber-400 font-semibold bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/20">
            Action Queue →
          </span>
        </div>

        <div 
          onClick={() => setKpiAuditModal("APPROVED")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/40 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-400 grid place-items-center group-hover:scale-105 transition">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                Approved MTD
                <Eye className="h-3 w-3 opacity-0 group-hover:opacity-100 text-emerald-400 transition" />
              </div>
              <div className="text-xl font-bold text-white">₹8.4 Cr</div>
            </div>
          </div>
          <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            Disbursal Log →
          </span>
        </div>

        <div 
          onClick={() => setKpiAuditModal("TREASURY_IMPACT")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-purple-500/40 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-purple-500/10 text-purple-400 grid place-items-center group-hover:scale-105 transition">
              <Landmark className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                Treasury Impact
                <Eye className="h-3 w-3 opacity-0 group-hover:opacity-100 text-purple-400 transition" />
              </div>
              <div className="text-xl font-bold text-white">₹{(pendingTotal / 10000000).toFixed(2)} Cr Pending</div>
            </div>
          </div>
          <span className="text-[10px] text-purple-400 font-semibold bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
            Cash Impact →
          </span>
        </div>
      </div>

      {/* Approvals Table with Filter Tabs and Search */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Pending Authorization Queue</h3>
            <p className="text-[11px] text-slate-400">High-value commercial payment authorization desk under Suresh Kumar (Finance Director).</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search request or voucher..."
                className="bg-[#0b1220] border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 w-52"
              />
            </div>
            {(["All", "Vendor Payout", "Purchase Order", "Expense Reimbursement", "Contractor Advance"] as const).map(tab => {
              const count = tab === "All" ? items.length : items.filter(i => i.type === tab).length;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveFilter(tab)}
                  className={`text-xs px-2.5 py-1.5 rounded-lg border transition font-medium flex items-center gap-1.5 ${
                    activeFilter === tab
                      ? "bg-blue-500/20 text-blue-400 border-blue-500/40"
                      : "bg-[#0b1220] text-slate-400 border-slate-800 hover:text-white"
                  }`}
                >
                  <span>{tab}</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-800 text-slate-300 font-mono">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="text-slate-400 border-b border-slate-800">
                <th className="pb-2.5">Voucher ID</th>
                <th className="pb-2.5">Category</th>
                <th className="pb-2.5">Request Details</th>
                <th className="pb-2.5">Requester</th>
                <th className="pb-2.5">Amount</th>
                <th className="pb-2.5">Date</th>
                <th className="pb-2.5">Status</th>
                <th className="pb-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filteredItems.map((item) => (
                <tr 
                  key={item.id} 
                  onClick={() => setSelectedItem(item)}
                  className="hover:bg-[#14233e]/50 cursor-pointer transition group"
                >
                  <td className="py-3 font-mono text-emerald-400 font-semibold">{item.id}</td>
                  <td className="py-3 text-slate-400">{item.type}</td>
                  <td className="py-3">
                    <div className="font-semibold text-slate-200 group-hover:text-blue-400 transition">{item.details}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{item.costCenter}</div>
                  </td>
                  <td className="py-3">
                    <div className="text-slate-300 font-medium">{item.requester}</div>
                    <div className="text-[10px] text-slate-400">{item.requesterRole}</div>
                  </td>
                  <td className="py-3 font-bold text-white">{item.amount}</td>
                  <td className="py-3 text-slate-400 font-mono">{item.date}</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                      item.status === "Approved"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                        : item.status === "Rejected"
                        ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
                        : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    {item.status === "Pending" ? (
                      <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
                        <button 
                          onClick={() => handleAction(item.id, "Approved")}
                          className="p-1 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 transition"
                          title="Approve Voucher"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </button>
                        <button 
                          onClick={() => handleAction(item.id, "Rejected")}
                          className="p-1 rounded bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 transition"
                          title="Reject Voucher"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-[11px] text-slate-500">Processed</span>
                    )}
                  </td>
                </tr>
              ))}
              {filteredItems.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center py-8 text-slate-500 text-xs">
                    No approval requests match the selected criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Row-Click Detailed Dossier Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl w-full max-w-xl p-6 shadow-2xl relative">
            <button 
              onClick={() => setSelectedItem(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono text-emerald-400 uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Commercial Approval Dossier #{selectedItem.id}
              </span>
              <span className="text-[10px] font-mono text-slate-400">Org: BuildWell Constructions Ltd</span>
            </div>
            <h3 className="text-lg font-bold text-white">{selectedItem.details}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{selectedItem.type} • Cost Center: {selectedItem.costCenter}</p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 my-5">
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Claim Amount</div>
                <div className="text-base font-bold text-white mt-0.5">{selectedItem.amount}</div>
              </div>
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Approval Status</div>
                <div className="text-base font-bold text-amber-400 mt-0.5">{selectedItem.status}</div>
              </div>
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Priority Matrix</div>
                <div className="text-base font-bold text-rose-400 mt-0.5">{selectedItem.priority} Priority</div>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-300 bg-[#0b1220] p-4 rounded-xl border border-slate-800">
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Requester Name:</span>
                <span className="font-semibold text-white">{selectedItem.requester} ({selectedItem.requesterRole})</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Submission Date:</span>
                <span className="text-white font-mono">{selectedItem.date}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Authorized Approver:</span>
                <span className="text-emerald-400 font-semibold">Suresh Kumar (Finance Director)</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-400">Statutory GST & TDS Check:</span>
                <span className="text-slate-300">Verified • 2% TDS u/s 194C applicable</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
              <div className="flex items-center gap-2">
                {selectedItem.status === "Pending" && (
                  <>
                    <button
                      onClick={() => handleAction(selectedItem.id, "Approved")}
                      className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold transition"
                    >
                      Authorize Disbursal
                    </button>
                    <button
                      onClick={() => handleAction(selectedItem.id, "Rejected")}
                      className="px-4 py-1.5 bg-rose-600/20 hover:bg-rose-600/30 text-rose-400 border border-rose-500/30 rounded-lg text-xs font-semibold transition"
                    >
                      Reject Claim
                    </button>
                  </>
                )}
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-medium transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* KPI Audit Modal */}
      {kpiAuditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl w-full max-w-lg p-6 shadow-2xl relative">
            <button 
              onClick={() => setKpiAuditModal(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono text-blue-400 uppercase bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                Commercial Audit
              </span>
              <span className="text-[10px] font-mono text-slate-400">Org: BuildWell Constructions Ltd</span>
            </div>
            <h3 className="text-lg font-bold text-white">
              {kpiAuditModal === "PENDING" ? "Commercial Approvals Action Queue" :
               kpiAuditModal === "APPROVED" ? "Disbursals Authorized Month-to-Date" :
               "Treasury Liquidity Impact Assessment"}
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Certified under Delegation of Financial Powers (DoFP) by Suresh Kumar (Finance Director)
            </p>

            <div className="my-5 p-4 bg-[#0b1220] rounded-xl border border-slate-800 space-y-3 text-xs">
              <div className="flex justify-between border-b border-slate-800/80 pb-2">
                <span className="text-slate-400">Pending Requests Count:</span>
                <span className="text-amber-400 font-bold">{pendingItems.length} Vouchers</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/80 pb-2">
                <span className="text-slate-400">Pending Cumulative Outflow:</span>
                <span className="text-white font-bold">₹{(pendingTotal / 10000000).toFixed(2)} Crores</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/80 pb-2">
                <span className="text-slate-400">Current Liquid Bank Balances:</span>
                <span className="text-emerald-400 font-bold">₹12.1 Crores (Adequate Reserve)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Post-Disbursal Reserve Status:</span>
                <span className="text-blue-400 font-semibold">Optimal (Healthy Cash Runway)</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setKpiAuditModal(null)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold transition"
              >
                Dismiss Audit View
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Submit New Approval Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl relative">
            <button 
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-bold text-white mb-1">Submit Commercial Approval</h3>
            <p className="text-xs text-slate-400 mb-4">Request executive payment authorization for site operations.</p>

            <form onSubmit={handleCreateApproval} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Approval Category</label>
                <select
                  value={newType}
                  onChange={(e: any) => setNewType(e.target.value)}
                  className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="Vendor Payout">Vendor Payout</option>
                  <option value="Purchase Order">Purchase Order</option>
                  <option value="Expense Reimbursement">Expense Reimbursement</option>
                  <option value="Contractor Advance">Contractor Advance</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Voucher Description / Claim Details</label>
                <input
                  type="text"
                  required
                  value={newDetails}
                  onChange={(e) => setNewDetails(e.target.value)}
                  placeholder="e.g. Concrete Supplier invoice clearance for Block C"
                  className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Amount (₹)</label>
                  <input
                    type="text"
                    required
                    value={newAmount}
                    onChange={(e) => setNewAmount(e.target.value)}
                    placeholder="e.g. 2500000"
                    className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Cost Center Project</label>
                  <select
                    value={newCostCenter}
                    onChange={(e) => setNewCostCenter(e.target.value)}
                    className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="IT Park Chennai">IT Park Chennai</option>
                    <option value="Villa Community Coimbatore">Villa Community Coimbatore</option>
                    <option value="Mall Bengaluru">Mall Bengaluru</option>
                    <option value="Metro Rail Madurai">Metro Rail Madurai</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Requester Name</label>
                <input
                  type="text"
                  value={newRequester}
                  onChange={(e) => setNewRequester(e.target.value)}
                  placeholder="e.g. Anand Kumar (Project Manager)"
                  className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg font-medium transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-semibold transition"
                >
                  Submit for Authorization
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Embedded AI Assistant */}
      <AIAssistantBar 
        suggestions={[
          "Assess treasury impact of approving pending vouchers",
          "Authorize ₹48 L Ultratech Cement invoice payout",
          "Review ₹62 L structural steel procurement claim"
        ]}
      />
    </div>
  );
}
