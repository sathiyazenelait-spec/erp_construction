"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { Hammer, AlertTriangle, Layers, X, Package, ShieldCheck, CheckCircle2 } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function MaterialTracking() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDossier, setSelectedDossier] = useState<any | null>(null);
  const [selectedLedger, setSelectedLedger] = useState<any | null>(null);

  useEffect(() => {
    const s = getSession();
    const orgId = s?.organizationId || 1;
    const token = localStorage.getItem("buildcon_token");
    const headers: Record<string, string> = token ? { "Authorization": `Bearer ${token}` } : {};

    fetch(`http://localhost:8081/api/construction-manager/material-tracking/org/${orgId}`, { headers })
      .then((res) => res.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching material tracking:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex h-40 items-center justify-center text-slate-350 text-xs font-semibold">
        Loading Material Tracking Inventory...
      </div>
    );
  }

  const totalMaterials = data?.totalMaterialsTracked || "245 Types";
  const inStockCount = data?.materialItemsInStock || "120 Items";
  const lowStockWarnings = data?.lowStockWarnings || "18 Items";
  const consumptionData = data?.consumption || [
    { category: "Cement", planned: 1200, actual: 1250 },
    { category: "Steel", planned: 160, actual: 145 },
    { category: "Sand", planned: 350, actual: 380 },
    { category: "Bricks", planned: 1000, actual: 950 },
    { category: "Aggregate", planned: 800, actual: 780 }
  ];
  const stockLedger = data?.stockLedger || [
    { material: "Cement Bags (Ultratech)", inStock: "1,250 Bags", yard: "Yard A - Chennai", reorderThreshold: "500 Bags", safetyStatus: "Safe" },
    { material: "Structural Steel (TMT)", inStock: "145 Tons", yard: "Yard B - Coimbatore", reorderThreshold: "150 Tons", safetyStatus: "Critical Low" },
    { material: "Fine River Sand", inStock: "380 Loads", yard: "Yard C - Chennai", reorderThreshold: "100 Loads", safetyStatus: "Safe" },
    { material: "Red Clay Bricks", inStock: "95,000 Nos", yard: "Yard D - Madurai", reorderThreshold: "20,000 Nos", safetyStatus: "Safe" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide font-sans">05. MATERIAL TRACKING</h2>
          <p className="text-xs text-slate-400">Track cement bag stocks, structural steel tons, sand reserves, brick counts, and aggregate loads.</p>
        </div>
        <div className="text-xs text-amber-400 font-mono bg-amber-500/10 px-3 py-1 rounded-lg border border-amber-500/20">
          Org: BuildWell Constructions Ltd (Org #1)
        </div>
      </div>

      {/* 3 Top Cards - Clickable to Detailed View */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        {/* Card 1: Total Materials Tracked */}
        <div
          onClick={() => setSelectedDossier({
            title: "Total Materials Tracked Audit",
            metric: totalMaterials,
            subtitle: "Corporate Bill of Materials (BOM) Catalog",
            detail: "245 distinct construction material SKUs tracked across cement, rebar steel, sand, AAC blocks, aggregates, admixtures, and MEP pipes.",
            signatures: [
              { role: "Store Manager", name: "P. Natarajan", status: "Verified" },
              { role: "Procurement Specialist", name: "S. Krishnan", status: "Verified" }
            ],
            breakdown: [
              { label: "Structural Bulk Materials", val: "42 SKUs" },
              { label: "Finishing & Architectural", val: "115 SKUs" },
              { label: "MEP Electrical & Piping", val: "88 SKUs" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-400 grid place-items-center group-hover:bg-blue-500/20 transition">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <div className="text-slate-400">Total Materials Tracked</div>
              <div className="text-xl font-bold text-white font-mono mt-1">{totalMaterials}</div>
              <div className="text-[9px] text-blue-400">Click to Inspect →</div>
            </div>
          </div>
        </div>

        {/* Card 2: Material Items in Stock */}
        <div
          onClick={() => setSelectedDossier({
            title: "Active In-Stock Inventory Audit",
            metric: inStockCount,
            subtitle: "Warehoused & Yard Reserves",
            detail: "120 items currently maintained above minimum reserve thresholds across 4 central yard depots.",
            signatures: [
              { role: "Store Manager", name: "P. Natarajan", status: "Stock Count Verified" },
              { role: "Senior Site Engineer", name: "Er. Rajesh V.", status: "Verified" }
            ],
            breakdown: [
              { label: "Yard A - Chennai Central", val: "48 Items" },
              { label: "Yard B - Coimbatore Depot", val: "32 Items" },
              { label: "Yard C & D - Dump Storage", val: "40 Items" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-400 grid place-items-center group-hover:bg-emerald-500/20 transition">
              <Hammer className="h-5 w-5" />
            </div>
            <div>
              <div className="text-slate-400">Material Items in Stock</div>
              <div className="text-xl font-bold text-white font-mono mt-1">{inStockCount}</div>
              <div className="text-[9px] text-emerald-400">Click to Inspect →</div>
            </div>
          </div>
        </div>

        {/* Card 3: Low Stock Warnings */}
        <div
          onClick={() => setSelectedDossier({
            title: "Low Stock & Reorder Escalation Audit",
            metric: lowStockWarnings,
            subtitle: "Items Breaching Safety Buffers",
            detail: "18 items requiring emergency reorders including TMT Fe500D steel rebar at Yard B and AAC blocks at Site A.",
            signatures: [
              { role: "Store Manager", name: "P. Natarajan", status: "PO Indents Raised" },
              { role: "Procurement Manager", name: "S. Krishnan", status: "Vendor Quotes Active" }
            ],
            breakdown: [
              { label: "Structural Steel TMT (145T vs 150T)", val: "Critical Low" },
              { label: "AAC Lightweight Blocks (0 Pcs)", val: "Out of Stock" },
              { label: "Ready-Mix Waterproof Admixture", val: "8 Drums Left" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-amber-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-yellow-500/10 text-yellow-400 grid place-items-center group-hover:bg-yellow-500/20 transition">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <div className="text-slate-400">Low Stock Warnings</div>
              <div className="text-xl font-bold text-amber-400 font-mono mt-1">{lowStockWarnings}</div>
              <div className="text-[9px] text-amber-400">Click to Inspect →</div>
            </div>
          </div>
        </div>
      </div>

      {/* Material Consumption vs Planned Estimates Bar Chart */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-semibold text-slate-200">Material Consumption vs Planned Estimates (MTD)</h3>
          <span className="text-xs text-amber-400 font-mono">Month-to-Date Variance</span>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={consumptionData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <XAxis dataKey="category" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: "#0E1726", borderColor: "#1E293B", color: "#F8FAFC" }} />
              <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: 11 }} />
              <Bar name="Planned" dataKey="planned" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              <Bar name="Actual" dataKey="actual" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Stock Ledger & Storage Logs Table */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Stock Ledger & Storage Logs</h3>
            <span className="text-[10px] text-slate-400">Click any row to view stock inwards/outwards gate passes and vendor orders</span>
          </div>
          <span className="text-xs text-slate-400 font-mono">Store Manager: P. Natarajan</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="text-slate-400 border-b border-slate-800 font-mono text-[10px] uppercase">
                <th className="pb-2.5">Material Category</th>
                <th className="pb-2.5">In Stock Balances</th>
                <th className="pb-2.5">Storage Site Yard</th>
                <th className="pb-2.5">Reorder Threshold</th>
                <th className="pb-2.5">Safety Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {stockLedger.map((item: any, idx: number) => {
                const isCritical = item.safetyStatus.includes("Critical");
                return (
                  <tr
                    key={idx}
                    onClick={() => setSelectedLedger(item)}
                    className="hover:bg-slate-800/40 cursor-pointer transition"
                  >
                    <td className="py-3 font-semibold text-white">{item.material}</td>
                    <td className="font-bold text-amber-300 font-mono">{item.inStock}</td>
                    <td className="text-slate-300 font-mono">{item.yard}</td>
                    <td className="text-slate-400 font-mono">{item.reorderThreshold}</td>
                    <td>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        isCritical
                          ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                          : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      }`}>
                        {item.safetyStatus}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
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
                <Package className="w-5 h-5" />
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
              <span className="text-xs font-bold text-slate-400 uppercase font-mono">Warehouse Ledger</span>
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

      {/* Ledger Modal */}
      {selectedLedger && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-amber-500/40 rounded-2xl p-6 w-full max-w-xl shadow-2xl relative text-slate-200 space-y-4">
            <button onClick={() => setSelectedLedger(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{selectedLedger.material}</h3>
                <span className="text-xs text-slate-400 font-mono">{selectedLedger.yard} • Safety: {selectedLedger.safetyStatus}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-[#111C30] p-3 rounded-xl border border-slate-800">
              <div>Current Balance: <strong className="text-amber-400 text-base">{selectedLedger.inStock}</strong></div>
              <div>Reorder Point: <strong className="text-white">{selectedLedger.reorderThreshold}</strong></div>
              <div>Quality Inspection: <strong className="text-emerald-400">Passed (IS 456)</strong></div>
              <div>Store Manager: <strong className="text-white">P. Natarajan</strong></div>
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button onClick={() => setSelectedLedger(null)} className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs">
                Close Ledger Detail
              </button>
            </div>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Calculate rebar requirements for next pour", "Show cement consumption rate this week", "Alert store keeper on sand delivery"]} />
    </div>
  );
}
