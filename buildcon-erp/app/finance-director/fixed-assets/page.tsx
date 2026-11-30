"use client";

import React, { useState, useMemo } from "react";
import { 
  HardDrive, Wrench, ShieldAlert, CheckCircle2, Clock, 
  Search, Eye, Filter, Plus, X, Download, Building2, 
  Calendar, RefreshCw, Truck, Laptop
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";

interface FixedAsset {
  id: string;
  assetCode: string;
  name: string;
  category: "Heavy Machineries" | "Vehicles" | "IT & Infrastructure";
  allocatedSite: string;
  purchaseDate: string;
  purchaseCostCr: number;
  bookValueCr: number;
  depreciationRate: string;
  depreciationMethod: string;
  status: "Active" | "Maintenance" | "Idle";
  custodian: string;
}

const initialAssets: FixedAsset[] = [
  {
    id: "AST-01",
    assetCode: "AST-CRN-001",
    name: "Tower Crane 50T Heavy Lift (Potain MC310)",
    category: "Heavy Machineries",
    allocatedSite: "IT Park Chennai",
    purchaseDate: "12 Jan 2023",
    purchaseCostCr: 4.8,
    bookValueCr: 3.65,
    depreciationRate: "9.5% p.a. (WDV)",
    depreciationMethod: "Companies Act Schedule II",
    status: "Active",
    custodian: "K. R. Narayanan (VP Civil)"
  },
  {
    id: "AST-02",
    assetCode: "AST-MIX-008",
    name: "Schwing Stetter Transit Mixer 7m³ (BS-VI)",
    category: "Vehicles",
    allocatedSite: "Villa Community Coimbatore",
    purchaseDate: "18 Aug 2023",
    purchaseCostCr: 0.95,
    bookValueCr: 0.76,
    depreciationRate: "11.87% p.a. (WDV)",
    depreciationMethod: "Companies Act Schedule II",
    status: "Active",
    custodian: "S. Balaji (Fleet Head)"
  },
  {
    id: "AST-03",
    assetCode: "AST-OFF-104",
    name: "Enterprise ERP Server Rack & SAN Storage",
    category: "IT & Infrastructure",
    allocatedSite: "Corporate HQ Chennai",
    purchaseDate: "05 Feb 2024",
    purchaseCostCr: 1.2,
    bookValueCr: 0.92,
    depreciationRate: "33.3% p.a. (SLM 3 Yrs)",
    depreciationMethod: "Straight Line Method",
    status: "Active",
    custodian: "Karthik Raja (IT Director)"
  },
  {
    id: "AST-04",
    assetCode: "AST-EXC-003",
    name: "Hydraulic Crawler Excavator (CAT 320D3)",
    category: "Heavy Machineries",
    allocatedSite: "Metro Rail Madurai",
    purchaseDate: "10 Oct 2022",
    purchaseCostCr: 3.2,
    bookValueCr: 2.15,
    depreciationRate: "9.5% p.a. (WDV)",
    depreciationMethod: "Companies Act Schedule II",
    status: "Active",
    custodian: "V. Ramamurthy (Site PM)"
  },
  {
    id: "AST-05",
    assetCode: "AST-PMP-012",
    name: "High-Pressure Concrete Boom Pump 36m",
    category: "Heavy Machineries",
    allocatedSite: "Mall Bengaluru",
    purchaseDate: "14 Apr 2023",
    purchaseCostCr: 2.6,
    bookValueCr: 1.98,
    depreciationRate: "9.5% p.a. (WDV)",
    depreciationMethod: "Companies Act Schedule II",
    status: "Maintenance",
    custodian: "G. Venkatesh (Machinery Lead)"
  }
];

export default function FixedAssetsInventory() {
  const [assetList, setAssetList] = useState<FixedAsset[]>(initialAssets);
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAsset, setSelectedAsset] = useState<FixedAsset | null>(null);
  const [kpiAuditModal, setKpiAuditModal] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Synchronize equipment registered in MySQL by Construction Managers & Site Engineers
  React.useEffect(() => {
    fetch("http://localhost:8081/api/finance-director/equipment/org/1")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          const mapped: FixedAsset[] = data.map((d: any, idx: number) => {
            const isVehicle = (d.machineryType || "").toLowerCase().includes("mixer") || (d.machineryType || "").toLowerCase().includes("truck");
            const isIT = (d.machineryType || "").toLowerCase().includes("server") || (d.machineryType || "").toLowerCase().includes("laptop");
            const cat = isVehicle ? "Vehicles" : isIT ? "IT & Infrastructure" : "Heavy Machineries";
            return {
              id: `AST-${String(d.id || idx + 1).padStart(2, "0")}`,
              assetCode: d.equipmentCode || `AST-EQ-${d.id || idx + 1}`,
              name: d.machineryType || "Capital Construction Asset",
              category: cat,
              allocatedSite: d.allocatedSite || "IT Park Chennai",
              purchaseDate: d.scheduledDate || "12 Jan 2023",
              purchaseCostCr: 3.5,
              bookValueCr: 2.8,
              depreciationRate: "9.5% p.a. (WDV)",
              depreciationMethod: "Companies Act Schedule II",
              status: d.status === "Breakdown" ? "Maintenance" : (d.status || "Active"),
              custodian: d.diagnostics || "Site In-Charge"
            };
          });
          setAssetList(mapped);
        }
      })
      .catch(() => {});
  }, []);

  // New asset form state
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState<"Heavy Machineries" | "Vehicles" | "IT & Infrastructure">("Heavy Machineries");
  const [newSite, setNewSite] = useState("IT Park Chennai");
  const [newCost, setNewCost] = useState("2.5");
  const [newCustodian, setNewCustodian] = useState("");

  const triggerNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 3500);
  };

  // Aggregated KPIs
  const totalBookValue = useMemo(() => assetList.reduce((acc, cur) => acc + cur.bookValueCr, 0), [assetList]);
  const activeMachineryCount = useMemo(() => assetList.filter(a => a.status === "Active").length, [assetList]);

  const filteredAssets = useMemo(() => {
    return assetList.filter((item) => {
      const matchFilter = activeFilter === "All" || item.category === activeFilter;
      const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.assetCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.allocatedSite.toLowerCase().includes(searchQuery.toLowerCase());
      return matchFilter && matchSearch;
    });
  }, [assetList, activeFilter, searchQuery]);

  const handleCreateAsset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName) return;
    const cost = parseFloat(newCost) || 1.0;
    const prefix = newCategory === "Heavy Machineries" ? "CRN" : newCategory === "Vehicles" ? "TRK" : "SYS";
    const newEntry: FixedAsset = {
      id: `AST-${String(assetList.length + 1).padStart(2, "0")}`,
      assetCode: `AST-${prefix}-${Math.floor(100 + Math.random() * 900)}`,
      name: newName,
      category: newCategory,
      allocatedSite: newSite,
      purchaseDate: "28 Nov 2026",
      purchaseCostCr: cost,
      bookValueCr: cost,
      depreciationRate: "9.5% p.a. (WDV)",
      depreciationMethod: "Companies Act Schedule II",
      status: "Active",
      custodian: newCustodian || "Suresh Kumar (Finance Director)"
    };
    setAssetList([newEntry, ...assetList]);
    setIsAddModalOpen(false);
    setNewName("");
    setNewCustodian("");
    triggerNotice(`Capital Asset "${newEntry.name}" capitalized under ${newEntry.assetCode}.`);
  };

  const handleRecalculateDepr = (id: string) => {
    setAssetList(prev => prev.map(a => {
      if (a.id === id) {
        const revised = Math.max(0.1, Number((a.bookValueCr * 0.98).toFixed(2)));
        return { ...a, bookValueCr: revised };
      }
      return a;
    }));
    triggerNotice(`Monthly depreciation run computed for ${id}. Book value synchronized.`);
    if (selectedAsset && selectedAsset.id === id) {
      setSelectedAsset(prev => prev ? { ...prev, bookValueCr: Math.max(0.1, Number((prev.bookValueCr * 0.98).toFixed(2))) } : null);
    }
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
            <span className="text-xs text-slate-400">Fixed Asset Register FY26</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-wide mt-1">FIXED ASSETS INVENTORY</h2>
          <p className="text-xs text-slate-400">Track company physical assets, site heavy machineries, capital depreciation registers, and asset values.</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium px-3.5 py-2 rounded-lg transition shadow-lg shadow-emerald-950/40"
          >
            <Plus className="h-3.5 w-3.5" />
            Register Capital Asset
          </button>
        </div>
      </div>

      {/* Dynamic Clickable KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div 
          onClick={() => setKpiAuditModal("TOTAL_ASSETS")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/40 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-400 grid place-items-center group-hover:scale-105 transition">
              <HardDrive className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                Total Fixed Assets
                <Eye className="h-3 w-3 opacity-0 group-hover:opacity-100 text-blue-400 transition" />
              </div>
              <div className="text-xl font-bold text-white">₹42.5 Cr</div>
            </div>
          </div>
          <span className="text-[10px] text-blue-400 font-semibold bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
            Net Block →
          </span>
        </div>

        <div 
          onClick={() => setKpiAuditModal("HEAVY_EQUIPMENT")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/40 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-400 grid place-items-center group-hover:scale-105 transition">
              <Wrench className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                Heavy Equipment Units
                <Eye className="h-3 w-3 opacity-0 group-hover:opacity-100 text-emerald-400 transition" />
              </div>
              <div className="text-xl font-bold text-white">18 Active Cranes/Mixers</div>
            </div>
          </div>
          <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            Site Allocation →
          </span>
        </div>

        <div 
          onClick={() => setKpiAuditModal("DEPRECIATION")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-yellow-500/40 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-yellow-500/10 text-yellow-400 grid place-items-center group-hover:scale-105 transition">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                Depreciation MTD
                <Eye className="h-3 w-3 opacity-0 group-hover:opacity-100 text-yellow-400 transition" />
              </div>
              <div className="text-xl font-bold text-amber-400">₹8.4 L</div>
            </div>
          </div>
          <span className="text-[10px] text-amber-400 font-semibold bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/20">
            Schedule II →
          </span>
        </div>
      </div>

      {/* Capital Asset Register Table */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Capital Asset Register & Depreciation Log</h3>
            <p className="text-[11px] text-slate-400">Full inventory of capital plant & machinery, heavy civil rigs, and computing equipment.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search asset code or name..."
                className="bg-[#0b1220] border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 w-52"
              />
            </div>
            {(["All", "Heavy Machineries", "Vehicles", "IT & Infrastructure"] as const).map(tab => {
              const count = tab === "All" ? assetList.length : assetList.filter(a => a.category === tab).length;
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
                <th className="pb-2.5">Asset Code</th>
                <th className="pb-2.5">Description / Asset Name</th>
                <th className="pb-2.5">Allocated Site</th>
                <th className="pb-2.5">Purchase Date</th>
                <th className="pb-2.5">Purchase Cost</th>
                <th className="pb-2.5">Book Value</th>
                <th className="pb-2.5">Depreciation Rate</th>
                <th className="pb-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filteredAssets.map((item) => (
                <tr 
                  key={item.id} 
                  onClick={() => setSelectedAsset(item)}
                  className="hover:bg-[#14233e]/50 cursor-pointer transition group"
                >
                  <td className="py-3 font-mono text-emerald-400 font-semibold">{item.assetCode}</td>
                  <td className="py-3">
                    <div className="font-semibold text-slate-200 group-hover:text-blue-400 transition">{item.name}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{item.category}</div>
                  </td>
                  <td className="py-3 text-slate-300">{item.allocatedSite}</td>
                  <td className="py-3 text-slate-400 font-mono">{item.purchaseDate}</td>
                  <td className="py-3 font-medium text-white">₹{item.purchaseCostCr} Cr</td>
                  <td className="py-3 font-bold text-blue-400">₹{item.bookValueCr} Cr</td>
                  <td className="py-3 text-slate-400">{item.depreciationRate}</td>
                  <td className="py-3 text-right">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedAsset(item);
                      }}
                      className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-medium transition"
                    >
                      Dossier →
                    </button>
                  </td>
                </tr>
              ))}
              {filteredAssets.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center py-8 text-slate-500 text-xs">
                    No capital assets found matching filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Row-Click Detailed Dossier Modal */}
      {selectedAsset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl w-full max-w-xl p-6 shadow-2xl relative">
            <button 
              onClick={() => setSelectedAsset(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono text-emerald-400 uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Asset Card #{selectedAsset.assetCode}
              </span>
              <span className="text-[10px] font-mono text-slate-400">Org: BuildWell Constructions Ltd</span>
            </div>
            <h3 className="text-lg font-bold text-white">{selectedAsset.name}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{selectedAsset.category} • Site: {selectedAsset.allocatedSite}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-5">
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Original Cost</div>
                <div className="text-base font-bold text-white mt-0.5">₹{selectedAsset.purchaseCostCr} Cr</div>
              </div>
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Current Net Book</div>
                <div className="text-base font-bold text-blue-400 mt-0.5">₹{selectedAsset.bookValueCr} Cr</div>
              </div>
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Depreciation</div>
                <div className="text-base font-bold text-amber-400 mt-0.5">{selectedAsset.depreciationRate}</div>
              </div>
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Operational Status</div>
                <div className="text-base font-bold text-emerald-400 mt-0.5">{selectedAsset.status}</div>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-300 bg-[#0b1220] p-4 rounded-xl border border-slate-800">
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Capitalization Date:</span>
                <span className="font-semibold text-white">{selectedAsset.purchaseDate}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Accounting Standard:</span>
                <span className="font-semibold text-white">{selectedAsset.depreciationMethod}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Site Custodian:</span>
                <span className="font-semibold text-white">{selectedAsset.custodian}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-400">Statutory Tax Depreciation:</span>
                <span className="text-emerald-400 font-semibold">15% WDV Block under Income Tax Act</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleRecalculateDepr(selectedAsset.id)}
                  className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold transition"
                >
                  Recalculate Depreciation
                </button>
                <button
                  onClick={() => triggerNotice(`Asset barcode tag generated for ${selectedAsset.assetCode}.`)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-medium transition"
                >
                  Print Asset Tag
                </button>
              </div>
              <button
                onClick={() => setSelectedAsset(null)}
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
                Asset Register Audit
              </span>
              <span className="text-[10px] font-mono text-slate-400">Org: BuildWell Constructions Ltd</span>
            </div>
            <h3 className="text-lg font-bold text-white">
              {kpiAuditModal === "TOTAL_ASSETS" ? "Gross Block & Net Block Asset Value" :
               kpiAuditModal === "HEAVY_EQUIPMENT" ? "Heavy Equipment Rigs & Plant Utilization" :
               "Monthly Depreciation Run (Companies Act Schedule II)"}
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Certified by Suresh Kumar (Finance Director) • Physical verification completed
            </p>

            <div className="my-5 p-4 bg-[#0b1220] rounded-xl border border-slate-800 space-y-3 text-xs">
              <div className="flex justify-between border-b border-slate-800/80 pb-2">
                <span className="text-slate-400">Gross Block Total:</span>
                <span className="text-white font-medium">₹54.8 Crores</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/80 pb-2">
                <span className="text-slate-400">Accumulated Depreciation:</span>
                <span className="text-amber-400 font-bold">₹12.3 Crores</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/80 pb-2">
                <span className="text-slate-400">Net Fixed Asset Value:</span>
                <span className="text-emerald-400 font-bold">₹42.5 Crores</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Asset Tagging & QR Tracking:</span>
                <span className="text-blue-400 font-semibold">100% Tagged & GPS Linked</span>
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

      {/* Register Capital Asset Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl relative">
            <button 
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-bold text-white mb-1">Register Capital Asset</h3>
            <p className="text-xs text-slate-400 mb-4">Capitalize new equipment into BuildWell asset registry.</p>

            <form onSubmit={handleCreateAsset} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Asset Description / Name</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Tower Crane 70T High Rise Rig"
                  className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Asset Category</label>
                <select
                  value={newCategory}
                  onChange={(e: any) => setNewCategory(e.target.value)}
                  className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="Heavy Machineries">Heavy Machineries</option>
                  <option value="Vehicles">Vehicles</option>
                  <option value="IT & Infrastructure">IT & Infrastructure</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Purchase Cost (₹ Cr)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    required
                    value={newCost}
                    onChange={(e) => setNewCost(e.target.value)}
                    className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Allocated Site</label>
                  <select
                    value={newSite}
                    onChange={(e) => setNewSite(e.target.value)}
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
                <label className="block text-slate-400 mb-1">Site Custodian</label>
                <input
                  type="text"
                  value={newCustodian}
                  onChange={(e) => setNewCustodian(e.target.value)}
                  placeholder="e.g. S. Balaji (Plant Lead)"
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
                  Capitalize Asset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Embedded AI Assistant */}
      <AIAssistantBar 
        suggestions={[
          "Run monthly depreciation batch calculation",
          "Audit heavy machinery site allocation matrix",
          "Generate Schedule II gross block register"
        ]}
      />
    </div>
  );
}
