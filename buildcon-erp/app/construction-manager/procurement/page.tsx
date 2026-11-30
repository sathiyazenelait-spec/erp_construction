"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { ShoppingCart, FileText, CheckCircle2, X, AlertTriangle, Package, Clock } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function Procurement() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDossier, setSelectedDossier] = useState<any | null>(null);
  const [selectedPO, setSelectedPO] = useState<any | null>(null);

  useEffect(() => {
    const s = getSession();
    const orgId = s?.organizationId || 1;
    const token = localStorage.getItem("buildcon_token");
    const headers: Record<string, string> = token ? { "Authorization": `Bearer ${token}` } : {};

    fetch(`http://localhost:8081/api/construction-manager/procurement/org/${orgId}`, { headers })
      .then((res) => res.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching procurement:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex h-40 items-center justify-center text-slate-350 text-xs font-semibold">
        Loading Procurement & Site Requisitions Analytics...
      </div>
    );
  }

  const totalRequisitions = data?.totalSiteRequisitions || "125 MRs";
  const openPOs = data?.openPurchaseOrders || "45 POs";
  const pendingApprovals = data?.pendingApprovals || "35 POs";
  const overdueDeliveries = data?.overdueDeliveries || "5 Deliveries";

  const procurementPie = [
    { name: "Approved", value: 45, color: "#10B981" },
    { name: "In-Progress", value: 15, color: "#3B82F6" },
    { name: "Completed", value: 40, color: "#8B5CF6" },
  ];

  const recentPOs = data?.recentPOs || [
    { poId: "PO-5287", vendor: "ABC Steel Corp", amount: "₹7,45,000", date: "28 May 2025", status: "Open", lead: "P. Natarajan" },
    { poId: "PO-5286", vendor: "BuildCon Cement Ltd", amount: "₹12,00,000", date: "28 May 2025", status: "In-Progress", lead: "S. Krishnan" },
    { poId: "PO-5280", vendor: "Sand Suppliers Inc", amount: "₹85,000", date: "25 May 2025", status: "Completed", lead: "P. Natarajan" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide font-sans">08. PROCUREMENT & REQUISITIONS</h2>
          <p className="text-xs text-slate-400">Review material requisitions (MR), active purchase orders (PO) logs, supplier delivery dates, and vendor performance audits.</p>
        </div>
        <div className="text-xs text-amber-400 font-mono bg-amber-500/10 px-3 py-1 rounded-lg border border-amber-500/20">
          Org: BuildWell Constructions Ltd (Org #1)
        </div>
      </div>

      {/* 4 KPI Cards - Clickable to Detailed View */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        {/* Card 1: Total Site Requisitions */}
        <div
          onClick={() => setSelectedDossier({
            title: "Total Site Material Requisitions (MR) Audit",
            metric: totalRequisitions,
            subtitle: "125 Indents Raised Across Sites",
            detail: "Material requests raised by site engineers for concrete pours, structural steel, MEP conduit, and finishing blocks.",
            signatures: [
              { role: "Store Manager", name: "P. Natarajan", status: "Verified" },
              { role: "Procurement Specialist", name: "S. Krishnan", status: "Verified" }
            ],
            breakdown: [
              { label: "Approved Requisitions", val: "56 MRs (45%)" },
              { label: "In-Progress Vendor Quotes", val: "19 MRs (15%)" },
              { label: "Delivered & Closed", val: "50 MRs (40%)" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 cursor-pointer transition group"
        >
          <div className="text-slate-400">Total Site Requisitions</div>
          <div className="text-xl font-bold text-white font-mono mt-1">{totalRequisitions}</div>
          <div className="text-[9px] text-blue-400 mt-1">Click to Inspect →</div>
        </div>

        {/* Card 2: Open Purchase Orders */}
        <div
          onClick={() => setSelectedDossier({
            title: "Active Open Purchase Orders (PO)",
            metric: openPOs,
            subtitle: "45 Purchase Orders Active with Vendors",
            detail: "Purchase orders dispatched to authorized vendors for structural steel rebar, OPC 53 cement, and quarry aggregates.",
            signatures: [
              { role: "Procurement Specialist", name: "S. Krishnan", status: "Active with Vendors" },
              { role: "Finance Director", name: "Suresh Kumar", status: "Budget Sanctioned" }
            ],
            breakdown: [
              { label: "Tata Tiscon & JSW Rebar", val: "15 POs" },
              { label: "Ultratech & Dalmia Cement", val: "18 POs" },
              { label: "Quarry Blue Metal Aggregates", val: "12 POs" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 cursor-pointer transition group"
        >
          <div className="text-slate-400">Open Purchase Orders</div>
          <div className="text-xl font-bold text-white font-mono mt-1">{openPOs}</div>
          <div className="text-[9px] text-emerald-400 mt-1">Click to Inspect →</div>
        </div>

        {/* Card 3: Pending Approvals */}
        <div
          onClick={() => setSelectedDossier({
            title: "Pending Commercial & Technical Approvals",
            metric: pendingApprovals,
            subtitle: "35 POs Awaiting Final Release",
            detail: "Purchase orders pending vendor rate comparison clearance or Construction Manager technical verification.",
            signatures: [
              { role: "Construction Manager", name: "Karthik R.", status: "Reviewing Spec" },
              { role: "Store Manager", name: "P. Natarajan", status: "Indent Verified" }
            ],
            breakdown: [
              { label: "High-Value Rebar POs (> ₹10L)", val: "12 Orders" },
              { label: "AAC Block Masonry POs", val: "14 Orders" },
              { label: "Ready-Mix Batching POs", val: "9 Orders" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-amber-500/50 rounded-xl p-4 cursor-pointer transition group"
        >
          <div className="text-slate-400">Pending Approvals</div>
          <div className="text-xl font-bold text-amber-400 font-mono mt-1">{pendingApprovals}</div>
          <div className="text-[9px] text-amber-400 mt-1">Click to Inspect →</div>
        </div>

        {/* Card 4: Overdue Deliveries */}
        <div
          onClick={() => setSelectedDossier({
            title: "Overdue Vendor Material Deliveries",
            metric: overdueDeliveries,
            subtitle: "5 Dispatches Past Committed Slot",
            detail: "5 vendor shipments delayed past SLA commitment date. Expedited dispatch calls placed with transport logistics.",
            signatures: [
              { role: "Store Manager", name: "P. Natarajan", status: "Vendor Chased" },
              { role: "Site Supervisor", name: "P. Selvam", status: "Staging Waiting" }
            ],
            breakdown: [
              { label: "Coimbatore TMT Rebar (PO-5287)", val: "2 Days Overdue" },
              { label: "Madurai River Sand (PO-5279)", val: "1 Day Overdue" },
              { label: "Chennai AAC Blocks Batch", val: "3 Days Overdue" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-rose-500/50 rounded-xl p-4 cursor-pointer transition group"
        >
          <div className="text-slate-400">Overdue Deliveries</div>
          <div className="text-xl font-bold text-rose-400 font-mono mt-1">{overdueDeliveries}</div>
          <div className="text-[9px] text-rose-400 mt-1">Click to Inspect →</div>
        </div>
      </div>

      {/* Row 2: Requisitions Status Donut & Recent Purchase Orders Table */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Requisitions Status */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-200 mb-4">Requisitions Status</h3>
            <div className="flex items-center gap-4">
              <div className="h-36 w-36 relative shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={procurementPie} dataKey="value" nameKey="name" innerRadius={34} outerRadius={54} paddingAngle={2}>
                      {procurementPie.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-lg font-bold text-white font-mono">125</span>
                  <span className="text-[7px] text-slate-400 uppercase">MRs</span>
                </div>
              </div>

              <div className="space-y-2 text-xs flex-1">
                {procurementPie.map((proc) => (
                  <div key={proc.name} className="flex items-center justify-between p-1.5 rounded-lg bg-[#0e1628] border border-slate-850">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: proc.color }} />
                      <span className="text-slate-300 text-[11px] truncate">{proc.name}</span>
                    </div>
                    <span className="font-bold text-white font-mono">{proc.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="pt-3 border-t border-slate-800 mt-3 text-center">
            <span className="text-[10px] text-slate-400 font-mono">BuildWell Automated ERP SCM Workflow</span>
          </div>
        </div>

        {/* Recent Purchase Orders Table */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">Recent Purchase Orders</h3>
              <span className="text-[10px] text-slate-400">Click any PO to inspect items, billing rates, and warehouse gate-in status</span>
            </div>
            <span className="text-xs text-amber-400 font-mono">SCM Tracker</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="text-slate-400 border-b border-slate-800 font-mono text-[10px] uppercase">
                  <th className="pb-2.5">PO ID</th>
                  <th className="pb-2.5">Vendor Name</th>
                  <th className="pb-2.5">Amount</th>
                  <th className="pb-2.5">Order Date</th>
                  <th className="pb-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {recentPOs.map((po: any, idx: number) => (
                  <tr
                    key={idx}
                    onClick={() => setSelectedPO(po)}
                    className="hover:bg-slate-800/40 cursor-pointer transition"
                  >
                    <td className="py-3 font-mono font-bold text-amber-400">{po.poId}</td>
                    <td className="font-semibold text-white">{po.vendor}</td>
                    <td className="text-white font-bold font-mono">{po.amount}</td>
                    <td className="text-slate-400 font-mono">{po.date}</td>
                    <td>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        po.status === "Completed"
                          ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                          : po.status === "In-Progress"
                          ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                          : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      }`}>
                        {po.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Dossier Modal */}
      {selectedDossier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-amber-500/40 rounded-2xl p-6 w-full max-w-xl shadow-2xl relative text-slate-200 space-y-4">
            <button onClick={() => setSelectedDossier(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30">
                <ShoppingCart className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{selectedDossier.title}</h3>
                <span className="text-xs text-slate-400 font-mono">BuildWell Constructions Ltd • Live MySQL</span>
              </div>
            </div>
            <div className="bg-[#111C30] p-4 rounded-xl border border-slate-800">
              <div className="text-2xl font-bold text-white font-mono">{selectedDossier.metric}</div>
              <div className="text-xs font-semibold text-amber-400 mt-1">{selectedDossier.subtitle}</div>
              <p className="text-xs text-slate-300 mt-2">{selectedDossier.detail}</p>
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase font-mono">Vendor SCM Breakdown</span>
              {selectedDossier.breakdown.map((b: any, i: number) => (
                <div key={i} className="flex justify-between p-2 rounded-lg bg-[#0e1628] border border-slate-800 text-xs font-mono">
                  <span className="text-slate-300">{b.label}</span>
                  <span className="font-bold text-amber-400">{b.val}</span>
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
              <button onClick={() => setSelectedDossier(null)} className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PO Detail Modal */}
      {selectedPO && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-amber-500/40 rounded-2xl p-6 w-full max-w-xl shadow-2xl relative text-slate-200 space-y-4">
            <button onClick={() => setSelectedPO(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{selectedPO.poId} • {selectedPO.vendor}</h3>
                <span className="text-xs text-slate-400 font-mono">Dispatched: {selectedPO.date}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-[#111C30] p-3 rounded-xl border border-slate-800">
              <div>Total Sanction: <strong className="text-amber-400 text-base">{selectedPO.amount}</strong></div>
              <div>Delivery Status: <strong className="text-emerald-400">{selectedPO.status}</strong></div>
              <div>Procurement Lead: <strong className="text-white">{selectedPO.lead}</strong></div>
              <div>Quality Inspection: <strong className="text-white">On Gate Inwards</strong></div>
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button onClick={() => setSelectedPO(null)} className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs">
                Close PO Detail
              </button>
            </div>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Compare cement quotes between Ultratech and Dalmia", "Check overdue delivery tracking", "Generate weekly procurement audit log"]} />
    </div>
  );
}
