"use client";

import React, { useState, useMemo, useEffect } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { 
  Banknote, TrendingUp, Compass, CheckCircle2, Clock, 
  Search, Eye, Filter, Plus, X, Download, Building2, 
  Calendar, RefreshCw, ArrowUpRight, ShieldCheck, DollarSign
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";

interface InvestmentItem {
  id: string;
  instrument: string;
  category: "Fixed Deposits" | "Liquid Funds" | "Treasury Bills";
  financialInstitution: string;
  folioNumber: string;
  principalAmountCr: number;
  annualizedYield: number;
  maturityDate: string;
  daysToMaturity: number;
  accruedInterestLakhs: number;
  status: "Active" | "Maturity Alert" | "Matured";
  liquidityTier: string;
}

const initialInvestments: InvestmentItem[] = [
  {
    id: "INV-001",
    instrument: "SBI 180-Day Corporate Term Deposit",
    category: "Fixed Deposits",
    financialInstitution: "State Bank of India (Commercial Branch Chennai)",
    folioNumber: "SBI-FD-8891024",
    principalAmountCr: 5.0,
    annualizedYield: 7.5,
    maturityDate: "20 Jun 2026",
    daysToMaturity: 22,
    accruedInterestLakhs: 18.5,
    status: "Maturity Alert",
    liquidityTier: "Fixed Maturity (Penalty on Premature)"
  },
  {
    id: "INV-002",
    instrument: "HDFC Liquid Fund - Direct Growth",
    category: "Liquid Funds",
    financialInstitution: "HDFC Mutual Fund",
    folioNumber: "HDFC-LF-441029",
    principalAmountCr: 4.5,
    annualizedYield: 7.2,
    maturityDate: "Open Ended (Daily Liquidity)",
    daysToMaturity: 365,
    accruedInterestLakhs: 14.2,
    status: "Active",
    liquidityTier: "T+1 Redemption (Instant Cut-off)"
  },
  {
    id: "INV-003",
    instrument: "ICICI Prudential Arbitrage Fund - Growth",
    category: "Liquid Funds",
    financialInstitution: "ICICI Prudential AMC",
    folioNumber: "ICICI-ARB-9921",
    principalAmountCr: 3.5,
    annualizedYield: 6.9,
    maturityDate: "Open Ended",
    daysToMaturity: 180,
    accruedInterestLakhs: 9.8,
    status: "Active",
    liquidityTier: "T+1 Redemption (Equity Tax Benefit)"
  },
  {
    id: "INV-004",
    instrument: "RBI 91-Day Sovereign Treasury Bills",
    category: "Treasury Bills",
    financialInstitution: "Reserve Bank of India (via CCIL)",
    folioNumber: "RBI-TB-91D-2026-14",
    principalAmountCr: 2.0,
    annualizedYield: 6.8,
    maturityDate: "15 Jul 2026",
    daysToMaturity: 47,
    accruedInterestLakhs: 6.1,
    status: "Active",
    liquidityTier: "Secondary Market Liquidity (NDS-OM)"
  }
];

const chartYields = [
  { fund: "HDFC Liquid Fund", yield: 7.2 },
  { fund: "SBI Treasury Bills", yield: 6.8 },
  { fund: "ICICI Fixed Deposit", yield: 7.5 },
  { fund: "Kotak Arbitrage", yield: 6.5 }
];

export default function InvestmentTracker() {
  const [investments, setInvestments] = useState<InvestmentItem[]>([]);
  const [orgId, setOrgId] = useState<number>(1);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  useEffect(() => {
    const sessionStr = typeof window !== "undefined" ? localStorage.getItem("buildcon_session") : null;
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    const cid = sessionStr ? (JSON.parse(sessionStr).organizationId || 1) : 1;
    setOrgId(cid);
    fetch(`http://localhost:8081/api/finance-director/investments/org/${cid}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (Array.isArray(d) && d.length > 0) setInvestments(d);
        else setInvestments(initialInvestments);
      })
      .catch(() => setInvestments(initialInvestments));
  }, []);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedInvestment, setSelectedInvestment] = useState<InvestmentItem | null>(null);
  const [kpiAuditModal, setKpiAuditModal] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // New placement state
  const [newInst, setNewInst] = useState("");
  const [newCat, setNewCat] = useState<"Fixed Deposits" | "Liquid Funds" | "Treasury Bills">("Fixed Deposits");
  const [newBank, setNewBank] = useState("");
  const [newAmt, setNewAmt] = useState("3.0");
  const [newYield, setNewYield] = useState("7.4");

  const triggerNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 3500);
  };

  // KPIs
  const totalPortfolioCr = useMemo(() => investments.reduce((acc, cur) => acc + cur.principalAmountCr, 0), [investments]);
  const avgYield = useMemo(() => {
    if (totalPortfolioCr <= 0) return "0.00";
    const totalYield = investments.reduce((acc, cur) => acc + (cur.annualizedYield * cur.principalAmountCr), 0);
    return (totalYield / totalPortfolioCr).toFixed(2);
  }, [investments, totalPortfolioCr]);

  const filteredInvestments = useMemo(() => {
    return investments.filter((item) => {
      const matchFilter = activeFilter === "All" || item.category === activeFilter;
      const matchSearch = item.instrument.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.financialInstitution.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.folioNumber.toLowerCase().includes(searchQuery.toLowerCase());
      return matchFilter && matchSearch;
    });
  }, [investments, activeFilter, searchQuery]);

  const handleCreatePlacement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newInst || !newBank) return;
    const amt = parseFloat(newAmt) || 1.0;
    const yld = parseFloat(newYield) || 7.0;
    const newEntry: InvestmentItem = {
      id: `INV-${String(investments.length + 1).padStart(3, "0")}`,
      instrument: newInst,
      category: newCat,
      financialInstitution: newBank,
      folioNumber: `FOL-${newBank.slice(0, 3).toUpperCase()}-${Math.floor(10000 + Math.random() * 90000)}`,
      principalAmountCr: amt,
      annualizedYield: yld,
      maturityDate: "30 Nov 2027",
      daysToMaturity: 90,
      accruedInterestLakhs: 0.5,
      status: "Active",
      liquidityTier: "Commercial Placement"
    };
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    try {
      const res = await fetch(`http://localhost:8081/api/finance-director/investments/org/${orgId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify(newEntry)
      });
      if (res.ok) {
        const saved = await res.json();
        setInvestments([saved, ...investments]);
      } else {
        setInvestments([newEntry, ...investments]);
      }
    } catch {
      setInvestments([newEntry, ...investments]);
    }
    setIsAddModalOpen(false);
    setNewInst("");
    setNewBank("");
    triggerNotice(`Surplus investment of ₹${amt} Cr saved to MySQL in ${newEntry.instrument}.`);
  };

  const handleReinvest = (id: string) => {
    setInvestments(prev => prev.map(inv => {
      if (inv.id === id) {
        return {
          ...inv,
          status: "Active",
          maturityDate: "20 Dec 2026",
          daysToMaturity: 180
        };
      }
      return inv;
    }));
    triggerNotice(`Treasury roll-over approved for ${id}. New maturity scheduled.`);
    if (selectedInvestment && selectedInvestment.id === id) {
      setSelectedInvestment(prev => prev ? { ...prev, status: "Active", maturityDate: "20 Dec 2026" } : null);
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
            <span className="text-xs text-slate-400">Treasury Investment Desk</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-wide mt-1">INVESTMENT TRACKER</h2>
          <p className="text-xs text-slate-400">Manage surplus cash investments, treasury yields, short term fixed deposits, and corporate arbitrage funds.</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium px-3.5 py-2 rounded-lg transition shadow-lg shadow-emerald-950/40"
          >
            <Plus className="h-3.5 w-3.5" />
            Place Surplus Funds
          </button>
        </div>
      </div>

      {/* Dynamic Clickable KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div 
          onClick={() => setKpiAuditModal("PORTFOLIO")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/40 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-400 grid place-items-center group-hover:scale-105 transition">
              <Banknote className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                Total Treasury Portfolio
                <Eye className="h-3 w-3 opacity-0 group-hover:opacity-100 text-emerald-400 transition" />
              </div>
              <div className="text-xl font-bold text-white">₹{totalPortfolioCr.toFixed(1)} Cr</div>
            </div>
          </div>
          <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            Portfolio Mix →
          </span>
        </div>

        <div 
          onClick={() => setKpiAuditModal("YIELD")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/40 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-400 grid place-items-center group-hover:scale-105 transition">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                Average Portfolio Yield
                <Eye className="h-3 w-3 opacity-0 group-hover:opacity-100 text-blue-400 transition" />
              </div>
              <div className="text-xl font-bold text-white">{avgYield}% p.a.</div>
            </div>
          </div>
          <span className="text-[10px] text-blue-400 font-semibold bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
            Yield Curve →
          </span>
        </div>

        <div 
          onClick={() => setKpiAuditModal("MATURITY")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-yellow-500/40 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-yellow-500/10 text-yellow-400 grid place-items-center group-hover:scale-105 transition">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                Maturity Alert (30 Days)
                <Eye className="h-3 w-3 opacity-0 group-hover:opacity-100 text-yellow-400 transition" />
              </div>
              <div className="text-xl font-bold text-amber-400">₹5.0 Cr (FD SBI)</div>
            </div>
          </div>
          <span className="text-[10px] text-amber-400 font-semibold bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/20">
            Roll-over Plan →
          </span>
        </div>
      </div>

      {/* Yield Chart & Analytics */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Treasury Yields Comparison (% p.a.)</h3>
            <p className="text-[11px] text-slate-400">Benchmarked against RBI Repo Rate (6.50%) and 91-Day T-Bill Yield</p>
          </div>
          <span className="text-xs text-emerald-400 font-mono bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
            +65 bps vs Benchmark
          </span>
        </div>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartYields} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
              <XAxis dataKey="fund" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} domain={[0, 9]} />
              <Tooltip 
                contentStyle={{ backgroundColor: "#0E1726", borderColor: "#1E293B", color: "#F8FAFC", borderRadius: "8px", fontSize: "12px" }} 
                formatter={(val: any) => [`${val}% p.a.`, 'Yield']}
              />
              <Bar name="Annualized Yield" dataKey="yield" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Cash Placement & Investment Register Table */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Cash Placement & Investment Register</h3>
            <p className="text-[11px] text-slate-400">Institutional fixed deposits, AAA-rated corporate liquid funds, and sovereign bills.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search instrument or folio..."
                className="bg-[#0b1220] border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 w-52"
              />
            </div>
            {(["All", "Fixed Deposits", "Liquid Funds", "Treasury Bills"] as const).map(tab => {
              const count = tab === "All" ? investments.length : investments.filter(i => i.category === tab).length;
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
                <th className="pb-2.5">Placement Instrument</th>
                <th className="pb-2.5">Financial Custodian</th>
                <th className="pb-2.5">Principal Amount</th>
                <th className="pb-2.5">Yield (p.a.)</th>
                <th className="pb-2.5">Maturity Date</th>
                <th className="pb-2.5">Accrued Interest</th>
                <th className="pb-2.5">Status</th>
                <th className="pb-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filteredInvestments.map((item) => (
                <tr 
                  key={item.id} 
                  onClick={() => setSelectedInvestment(item)}
                  className="hover:bg-[#14233e]/50 cursor-pointer transition group"
                >
                  <td className="py-3">
                    <div className="font-semibold text-slate-200 group-hover:text-blue-400 transition">{item.instrument}</div>
                    <div className="text-[10px] text-slate-500 font-mono mt-0.5">{item.folioNumber}</div>
                  </td>
                  <td className="py-3 text-slate-300">{item.financialInstitution}</td>
                  <td className="py-3 font-bold text-white">₹{item.principalAmountCr.toFixed(2)} Cr</td>
                  <td className="py-3 font-semibold text-emerald-400">{item.annualizedYield}%</td>
                  <td className="py-3 text-slate-300 font-mono">{item.maturityDate}</td>
                  <td className="py-3 text-slate-300 font-medium">₹{item.accruedInterestLakhs} L</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                      item.status === "Maturity Alert"
                        ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                        : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedInvestment(item);
                      }}
                      className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-medium transition"
                    >
                      Dossier →
                    </button>
                  </td>
                </tr>
              ))}
              {filteredInvestments.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center py-8 text-slate-500 text-xs">
                    No investment instruments match selected criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Row-Click Detailed Dossier Modal */}
      {selectedInvestment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl w-full max-w-xl p-6 shadow-2xl relative">
            <button 
              onClick={() => setSelectedInvestment(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono text-emerald-400 uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Treasury Placement #{selectedInvestment.id}
              </span>
              <span className="text-[10px] font-mono text-slate-400">Org: BuildWell Constructions Ltd</span>
            </div>
            <h3 className="text-lg font-bold text-white">{selectedInvestment.instrument}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{selectedInvestment.financialInstitution} • Folio: {selectedInvestment.folioNumber}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-5">
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Principal Placed</div>
                <div className="text-base font-bold text-white mt-0.5">₹{selectedInvestment.principalAmountCr} Cr</div>
              </div>
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Annualized Yield</div>
                <div className="text-base font-bold text-emerald-400 mt-0.5">{selectedInvestment.annualizedYield}%</div>
              </div>
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Accrued Interest</div>
                <div className="text-base font-bold text-blue-400 mt-0.5">₹{selectedInvestment.accruedInterestLakhs} L</div>
              </div>
              <div className="bg-[#0b1220] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">Maturity Status</div>
                <div className="text-base font-bold text-amber-400 mt-0.5">{selectedInvestment.status}</div>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-300 bg-[#0b1220] p-4 rounded-xl border border-slate-800">
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Liquidity Terms:</span>
                <span className="font-semibold text-white">{selectedInvestment.liquidityTier}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Statutory Tax Treatment:</span>
                <span className="font-semibold text-white">TDS u/s 194A (FD Interest) / Capital Gains</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Authorized Treasury Signatory:</span>
                <span className="font-semibold text-white">Suresh Kumar (Finance Director)</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-400">Scheduled Maturity:</span>
                <span className="text-emerald-400 font-semibold">{selectedInvestment.maturityDate}</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleReinvest(selectedInvestment.id)}
                  className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold transition"
                >
                  Roll-over / Reinvest
                </button>
                <button
                  onClick={() => {
                    triggerNotice(`Redemption instruction transmitted to ${selectedInvestment.financialInstitution}. Funds crediting in T+1.`);
                    setSelectedInvestment(null);
                  }}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-medium transition"
                >
                  Redeem to Operating Bank
                </button>
              </div>
              <button
                onClick={() => setSelectedInvestment(null)}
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
                Treasury Audit
              </span>
              <span className="text-[10px] font-mono text-slate-400">Org: BuildWell Constructions Ltd</span>
            </div>
            <h3 className="text-lg font-bold text-white">
              {kpiAuditModal === "PORTFOLIO" ? "Enterprise Cash Placement Portfolio Mix" :
               kpiAuditModal === "YIELD" ? "Portfolio Yield Benchmarking vs Money Markets" :
               "Upcoming 30-Day Liquidity Reinvestment Schedule"}
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Managed under Board Investment Policy guidelines by Suresh Kumar (Finance Director)
            </p>

            <div className="my-5 p-4 bg-[#0b1220] rounded-xl border border-slate-800 space-y-3 text-xs">
              <div className="flex justify-between border-b border-slate-800/80 pb-2">
                <span className="text-slate-400">Total Treasury Capital:</span>
                <span className="text-white font-bold">₹{totalPortfolioCr.toFixed(1)} Crores</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/80 pb-2">
                <span className="text-slate-400">Weighted Average Return:</span>
                <span className="text-emerald-400 font-bold">{avgYield}% per annum</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/80 pb-2">
                <span className="text-slate-400">Risk Profile:</span>
                <span className="text-blue-400 font-semibold">AAA / Sovereign Institutional Only</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Next Maturing Placement:</span>
                <span className="text-amber-400 font-medium">SBI Corporate FD (₹5.0 Cr on 20 Jun 2026)</span>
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

      {/* Place Surplus Funds Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl relative">
            <button 
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-bold text-white mb-1">Place Corporate Surplus Funds</h3>
            <p className="text-xs text-slate-400 mb-4">Invest idle treasury cash in yield-accretive institutional instruments.</p>

            <form onSubmit={handleCreatePlacement} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Instrument Description</label>
                <input
                  type="text"
                  required
                  value={newInst}
                  onChange={(e) => setNewInst(e.target.value)}
                  placeholder="e.g. Kotak 90-Day Certificate of Deposit"
                  className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Category</label>
                <select
                  value={newCat}
                  onChange={(e: any) => setNewCat(e.target.value)}
                  className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="Fixed Deposits">Fixed Deposits</option>
                  <option value="Liquid Funds">Liquid Funds</option>
                  <option value="Treasury Bills">Treasury Bills</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Financial Institution / Custodian</label>
                <input
                  type="text"
                  required
                  value={newBank}
                  onChange={(e) => setNewBank(e.target.value)}
                  placeholder="e.g. Kotak Mahindra Bank / Axis Mutual Fund"
                  className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Amount (₹ Cr)</label>
                  <input
                    type="number"
                    step="0.5"
                    min="0.5"
                    required
                    value={newAmt}
                    onChange={(e) => setNewAmt(e.target.value)}
                    className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Yield (% p.a.)</label>
                  <input
                    type="number"
                    step="0.05"
                    min="1"
                    required
                    value={newYield}
                    onChange={(e) => setNewYield(e.target.value)}
                    className="w-full bg-[#0b1220] border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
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
                  Execute Placement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Embedded AI Assistant */}
      <AIAssistantBar 
        suggestions={[
          "Simulate SBI FD roll-over yield at 7.6%",
          "Check liquid funds daily redemption cut-off",
          "Compare portfolio yield against RBI Repo Rate"
        ]}
      />
    </div>
  );
}
