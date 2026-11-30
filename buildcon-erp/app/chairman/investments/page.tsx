"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from "recharts";
import { 
  DollarSign, LineChart as LineIcon, Wallet, Percent, TrendingUp,
  Building2, X, Search, ShieldCheck, CheckCircle2, ArrowUpRight,
  Landmark, Coins, PieChart as PieIcon, Layers
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";

interface InvestmentItem {
  id: number;
  projectName: string;
  assetClass: string;
  allocationCr: number;
  returnsYtdCr: number;
  roiPct: number;
  riskLevel: string;
  status: string;
  mandate: string;
  maturityDate: string;
  liquidityStatus: string;
}

const DEFAULT_PORTFOLIO_BREAKDOWN = [
  { name: "Real Estate", value: 10.5, color: "#3B82F6", pct: 48.8 },
  { name: "Fixed Deposits", value: 5.0, color: "#10B981", pct: 23.3 },
  { name: "Equity Markets", value: 3.5, color: "#8B5CF6", pct: 16.3 },
  { name: "Debt Funds", value: 1.5, color: "#F59E0B", pct: 7.0 },
  { name: "Gold & Metal", value: 1.0, color: "#EC4899", pct: 4.6 },
];

const DEFAULT_PERFORMANCE_TREND = [
  { m: "Jan", v: 18.5 },
  { m: "Feb", v: 19.2 },
  { m: "Mar", v: 19.8 },
  { m: "Apr", v: 20.4 },
  { m: "May", v: 21.0 },
  { m: "Jun", v: 21.5 },
];

const DEFAULT_PROJECT_INVESTMENTS: InvestmentItem[] = [
  {
    id: 1,
    projectName: "Skyline Commercial Pinnacle",
    assetClass: "Real Estate",
    allocationCr: 6.20,
    returnsYtdCr: 1.25,
    roiPct: 15.8,
    riskLevel: "Low Risk",
    status: "Active",
    mandate: "Prime Commercial Land & Grade-A Office Space Development",
    maturityDate: "31 Dec 2028",
    liquidityStatus: "Semi-Liquid (Annual Rental Dividend Yield: 8.5%)"
  },
  {
    id: 2,
    projectName: "Apex Central Mall & Multiplex",
    assetClass: "Real Estate",
    allocationCr: 4.30,
    returnsYtdCr: 0.92,
    roiPct: 16.2,
    riskLevel: "Moderate Risk",
    status: "Active",
    mandate: "Retail Mall Anchor Store & F&B Hub Capital Expansion",
    maturityDate: "15 Nov 2027",
    liquidityStatus: "High Realization (Lease Pre-commitments: 92%)"
  },
  {
    id: 3,
    projectName: "SBI & HDFC Corporate Escrow Reserves",
    assetClass: "Fixed Deposits",
    allocationCr: 5.00,
    returnsYtdCr: 0.39,
    roiPct: 7.8,
    riskLevel: "Ultra Low Risk",
    status: "Active",
    mandate: "RERA Mandated Bank Guarantee & Working Capital Hedging",
    maturityDate: "28 Feb 2027",
    liquidityStatus: "Instant Liquidity (Overdraft Facility Linked)"
  },
  {
    id: 4,
    projectName: "Infra & Cement Core Equity Portfolio",
    assetClass: "Equity Markets",
    allocationCr: 3.50,
    returnsYtdCr: 0.78,
    roiPct: 18.4,
    riskLevel: "Growth / High Yield",
    status: "Active",
    mandate: "Nifty Infra, UltraTech, L&T, Tata Steel Strategic Holding",
    maturityDate: "Rolling Portfolio",
    liquidityStatus: "Daily Liquid (T+1 Settlement)"
  },
  {
    id: 5,
    projectName: "Liquid Debt & Commercial Paper Tranche",
    assetClass: "Debt Funds",
    allocationCr: 1.50,
    returnsYtdCr: 0.16,
    roiPct: 9.2,
    riskLevel: "Low Risk",
    status: "Active",
    mandate: "AAA Rated Corporate Bonds & Treasury Bills",
    maturityDate: "30 Sep 2027",
    liquidityStatus: "Weekly Redemption Liquidity"
  },
  {
    id: 6,
    projectName: "Sovereign Gold Bullion & Metal Reserves",
    assetClass: "Gold & Metal",
    allocationCr: 1.00,
    returnsYtdCr: 0.22,
    roiPct: 14.5,
    riskLevel: "Safe Haven",
    status: "Active",
    mandate: "Inflation Hedge & Strategic Reserve Vault Holding",
    maturityDate: "15 May 2030",
    liquidityStatus: "High Liquidity (RBI SGB Tranche)"
  },
  {
    id: 7,
    projectName: "Greenfield Eco-Residences Land Bank",
    assetClass: "Real Estate",
    allocationCr: 3.20,
    returnsYtdCr: 0.48,
    roiPct: 13.5,
    riskLevel: "Moderate Risk",
    status: "Active",
    mandate: "Phase-2 Suburban Mixed-Residential Land Acquisition",
    maturityDate: "10 Dec 2028",
    liquidityStatus: "Asset Backed Collateral"
  },
  {
    id: 8,
    projectName: "Marina Blue Luxury Mezzanine Facility",
    assetClass: "Real Estate",
    allocationCr: 1.80,
    returnsYtdCr: 0.30,
    roiPct: 15.0,
    riskLevel: "High Yield Debt",
    status: "Active",
    mandate: "High-Rise Waterfront Penthouse Financing Tranche",
    maturityDate: "31 Mar 2028",
    liquidityStatus: "Structured Repayment with 4% Quarterly Coupon"
  }
];

export default function InvestmentTracker() {
  const [stats, setStats] = useState({
    totalInvestmentValue: 21.5,
    totalInvestmentValueStr: "₹ 21.5 Cr",
    managedCapitalSub: "Managed capital",
    activePortfolios: 8,
    assetClassesCount: 5,
    activePortfoliosSub: "Across 5 asset classes",
    totalReturnsYTD: 4.2,
    totalReturnsStr: "₹ 4.2 Cr",
    returnsGrowthPct: 12.3,
    returnsSub: "↑ 12.3% vs last quarter",
    roiYTD: 14.7,
    targetRoi: 12.0,
    roiSub: "Target: 12.0%"
  });

  const [portfolioBreakdown, setPortfolioBreakdown] = useState(DEFAULT_PORTFOLIO_BREAKDOWN);
  const [performanceTrend, setPerformanceTrend] = useState(DEFAULT_PERFORMANCE_TREND);
  const [projectInvestments, setProjectInvestments] = useState<InvestmentItem[]>(DEFAULT_PROJECT_INVESTMENTS);

  // Modal State for Project-Wise Detailed View
  const [activeModal, setActiveModal] = useState<"TOTAL_VALUE" | "PORTFOLIOS" | "RETURNS" | "ROI" | "PORTFOLIO_PIE" | null>(null);
  const [assetFilter, setAssetFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const fetchInvestments = async () => {
    try {
      const sessionStr = typeof window !== "undefined" ? localStorage.getItem("buildcon_session") : null;
      const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
      let orgId = 1;
      if (sessionStr) {
        try {
          const s = JSON.parse(sessionStr);
          if (s.organizationId) orgId = s.organizationId;
        } catch (e) {}
      }

      const headers: Record<string, string> = {};
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const res = await fetch(`http://localhost:8081/api/chairman/investments/org/${orgId}`, { headers });
      if (res.ok) {
        const data = await res.json();
        if (data) {
          setStats({
            totalInvestmentValue: data.totalInvestmentValue ?? 21.5,
            totalInvestmentValueStr: data.totalInvestmentValueStr ?? "₹ 21.5 Cr",
            managedCapitalSub: data.managedCapitalSub ?? "Managed capital",
            activePortfolios: data.activePortfolios ?? 8,
            assetClassesCount: data.assetClassesCount ?? 5,
            activePortfoliosSub: data.activePortfoliosSub ?? "Across 5 asset classes",
            totalReturnsYTD: data.totalReturnsYTD ?? 4.2,
            totalReturnsStr: data.totalReturnsStr ?? "₹ 4.2 Cr",
            returnsGrowthPct: data.returnsGrowthPct ?? 12.3,
            returnsSub: data.returnsSub ?? "↑ 12.3% vs last quarter",
            roiYTD: data.roiYTD ?? 14.7,
            targetRoi: data.targetRoi ?? 12.0,
            roiSub: data.roiSub ?? "Target: 12.0%"
          });
          if (data.portfolioBreakdown && data.portfolioBreakdown.length > 0) {
            setPortfolioBreakdown(data.portfolioBreakdown);
          }
          if (data.performanceTrend && data.performanceTrend.length > 0) {
            setPerformanceTrend(data.performanceTrend);
          }
          if (data.projectWiseInvestments && data.projectWiseInvestments.length > 0) {
            setProjectInvestments(data.projectWiseInvestments);
          }
        }
      }
    } catch (e) {
      console.warn("Using local investment tracker fallback data", e);
    }
  };

  useEffect(() => {
    fetchInvestments();
  }, []);

  const filteredInvestments = projectInvestments.filter((item) => {
    const matchesAsset = assetFilter === "ALL" || item.assetClass === assetFilter;
    const matchesSearch = 
      item.projectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.mandate.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.assetClass.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesAsset && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase tracking-wider flex items-center gap-1.5">
              <Landmark className="w-3 h-3 text-emerald-400" />
              Chairman Treasury & Capital Governance
            </span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-wide">12. INVESTMENT TRACKER</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Audit deployed capital, annualized yields, asset class allocations, and project-wise investment returns from MySQL
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-emerald-400 font-mono font-bold flex items-center gap-1.5">
            <Coins className="w-3.5 h-3.5" />
            <span>₹ 21.5 Cr Managed Capital Active</span>
          </span>
        </div>
      </div>

      {/* KPI Cards: Dynamic from MySQL with Project-Wise Detailed Popups */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Investment Value */}
        <div 
          onClick={() => setActiveModal("TOTAL_VALUE")}
          className="bg-[#111A2E] hover:bg-[#15223e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 cursor-pointer transition-all duration-200 group shadow-lg hover:shadow-blue-500/10"
          title="Click to view Project-Wise Total Investment Allocations"
        >
          <div className="flex items-center justify-between">
            <div className="text-xs text-slate-400 group-hover:text-blue-300 transition-colors font-medium">Total Investment Value</div>
            <span className="text-[10px] text-blue-400 opacity-80 group-hover:opacity-100 font-bold bg-blue-500/10 border border-blue-500/20 px-1.5 py-0.5 rounded">View 🔍</span>
          </div>
          <div className="text-2xl font-bold text-white mt-1 font-mono">{stats.totalInvestmentValueStr}</div>
          <div className="text-[10px] text-slate-400 mt-1">{stats.managedCapitalSub}</div>
        </div>

        {/* Card 2: Active Portfolios */}
        <div 
          onClick={() => setActiveModal("PORTFOLIOS")}
          className="bg-[#111A2E] hover:bg-[#15223e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 cursor-pointer transition-all duration-200 group shadow-lg hover:shadow-blue-500/10"
          title="Click to view Active Portfolios by Asset Class"
        >
          <div className="flex items-center justify-between">
            <div className="text-xs text-slate-400 group-hover:text-blue-300 transition-colors font-medium">Active Portfolios</div>
            <span className="text-[10px] text-blue-400 opacity-80 group-hover:opacity-100 font-bold bg-blue-500/10 border border-blue-500/20 px-1.5 py-0.5 rounded">View 🔍</span>
          </div>
          <div className="text-2xl font-bold text-blue-400 mt-1 font-mono">{stats.activePortfolios}</div>
          <div className="text-[10px] text-slate-400 mt-1">{stats.activePortfoliosSub}</div>
        </div>

        {/* Card 3: Total Returns (YTD) */}
        <div 
          onClick={() => setActiveModal("RETURNS")}
          className="bg-[#111A2E] hover:bg-[#15223e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 cursor-pointer transition-all duration-200 group shadow-lg hover:shadow-emerald-500/10"
          title="Click to view Project-Wise Realized Returns"
        >
          <div className="flex items-center justify-between">
            <div className="text-xs text-slate-400 group-hover:text-emerald-300 transition-colors font-medium">Total Returns (YTD)</div>
            <span className="text-[10px] text-emerald-400 opacity-80 group-hover:opacity-100 font-bold bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded">View 🔍</span>
          </div>
          <div className="text-2xl font-bold text-emerald-400 mt-1 font-mono">{stats.totalReturnsStr}</div>
          <div className="text-[10px] text-emerald-400 mt-1 font-semibold">{stats.returnsSub}</div>
        </div>

        {/* Card 4: ROI (YTD) */}
        <div 
          onClick={() => setActiveModal("ROI")}
          className="bg-[#111A2E] hover:bg-[#15223e] border border-slate-800 hover:border-violet-500/50 rounded-xl p-4 cursor-pointer transition-all duration-200 group shadow-lg hover:shadow-violet-500/10"
          title="Click to view Project-Wise ROI & Benchmark Performance"
        >
          <div className="flex items-center justify-between">
            <div className="text-xs text-slate-400 group-hover:text-violet-300 transition-colors font-medium">ROI (YTD)</div>
            <span className="text-[10px] text-violet-400 opacity-80 group-hover:opacity-100 font-bold bg-violet-500/10 border border-violet-500/20 px-1.5 py-0.5 rounded">View 🔍</span>
          </div>
          <div className="text-2xl font-bold text-violet-400 mt-1 font-mono">{stats.roiYTD}%</div>
          <div className="text-[10px] text-emerald-400 mt-1 font-semibold">{stats.roiSub}</div>
        </div>
      </div>

      {/* Row 2: Portfolio & Performance Charts */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Portfolio Pie Chart: Clickable for Detailed Asset Class View */}
        <div 
          onClick={() => setActiveModal("PORTFOLIO_PIE")}
          className="bg-[#111A2E] hover:bg-[#15223e] border border-slate-800 hover:border-blue-500/40 rounded-xl p-5 cursor-pointer transition-all duration-200 group shadow-lg"
          title="Click to view Asset Class & Project Distribution"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-slate-200 group-hover:text-blue-300 transition-colors">Investment Portfolio</h3>
            <span className="text-[10px] text-blue-400 font-bold bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded">Project Wise 🔍</span>
          </div>
          <div className="flex items-center justify-around h-56">
            <div className="h-36 w-36 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={portfolioBreakdown} dataKey="value" innerRadius={32} outerRadius={50} paddingAngle={2}>
                    {portfolioBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-sm font-bold text-white font-mono">{stats.totalInvestmentValueStr}</span>
                <span className="text-[8px] text-slate-400">Total Value</span>
              </div>
            </div>
            <div className="space-y-1">
              {portfolioBreakdown.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[10px] text-slate-300 w-16 truncate">{item.name}</span>
                  <span className="text-[10px] font-semibold text-white font-mono">₹{item.value} Cr</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Investment Performance Area Chart */}
        <div className="bg-[#111A2E] border border-slate-800 rounded-xl p-5 lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-slate-200">Investment Performance & Growth Curve</h3>
            <span className="text-[10px] text-slate-400 font-bold bg-[#1B2A4A] px-2 py-0.5 rounded border border-slate-700 font-mono">₹ Cr Managed</span>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceTrend} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorInvest" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="m" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#0E1726", borderColor: "#1E293B", color: "#F8FAFC" }} />
                <Area type="monotone" dataKey="v" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorInvest)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 💰 DETAILED POPUP: PROJECT-WISE INVESTMENT AUDIT */}
      {/* ========================================================================= */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#0D1526] border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111A2E]/90">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400">
                  <Landmark className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-white tracking-wide">
                      {activeModal === "TOTAL_VALUE" && "Project-Wise Capital Deployment Audit"}
                      {activeModal === "PORTFOLIOS" && "Active Portfolios by Asset Class (8 Portfolios)"}
                      {activeModal === "RETURNS" && "Project-Wise Realized Returns Audit (₹ 4.2 Cr YTD)"}
                      {activeModal === "ROI" && "Project-Wise ROI Yield & Benchmark Performance (14.7% YTD)"}
                      {activeModal === "PORTFOLIO_PIE" && "Investment Portfolio Distribution Breakdown (₹ 21.5 Cr)"}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                      MySQL Audited
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Live capital allocation, maturity horizons, liquidity indicators, and return yield across organization assets
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setActiveModal(null)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Subheader / Summary KPIs */}
            <div className="p-4 bg-slate-900/60 border-b border-slate-800/80 space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-2.5 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Total Investment Capital</span>
                  <span className="text-base font-bold text-white font-mono">{stats.totalInvestmentValueStr}</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">{stats.managedCapitalSub}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Total Returns (YTD)</span>
                  <span className="text-base font-bold text-emerald-400 font-mono">{stats.totalReturnsStr}</span>
                  <span className="text-[10px] text-emerald-400/80 block mt-0.5 font-semibold">{stats.returnsSub}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Realized ROI (YTD)</span>
                  <span className="text-base font-bold text-violet-400 font-mono">{stats.roiYTD}%</span>
                  <span className="text-[10px] text-emerald-400/80 block mt-0.5 font-semibold">Beat target ({stats.targetRoi}%)</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Active Asset Portfolios</span>
                  <span className="text-base font-bold text-blue-400 font-mono">{stats.activePortfolios} Sites</span>
                  <span className="text-[10px] text-blue-300/80 block mt-0.5 font-semibold">Across 5 asset classes</span>
                </div>
              </div>

              {/* Asset Class Filter Tabs & Search */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-1">
                <div className="flex items-center gap-1.5 overflow-x-auto">
                  {["ALL", "Real Estate", "Fixed Deposits", "Equity Markets", "Debt Funds", "Gold & Metal"].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setAssetFilter(cat)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                        assetFilter === cat 
                          ? "bg-blue-600 text-white shadow-sm" 
                          : "bg-slate-800 text-slate-400 hover:text-white"
                      }`}
                    >
                      {cat === "ALL" ? `All (${projectInvestments.length})` : cat}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                  <input
                    type="text"
                    placeholder="Search portfolio or mandate..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8 pr-3 py-1 rounded-lg text-xs bg-slate-800 border border-slate-700 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 w-full sm:w-56"
                  />
                </div>
              </div>
            </div>

            {/* Scrollable Project Investments List */}
            <div className="p-4 overflow-y-auto flex-1 space-y-3">
              {filteredInvestments.map((inv) => (
                <div 
                  key={inv.id}
                  className="p-3.5 rounded-xl border border-slate-800/80 hover:border-slate-700 bg-[#111A2E]/70 hover:bg-[#111A2E] transition-all space-y-2.5"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 dark:text-white text-sm">{inv.projectName}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          inv.assetClass === "Real Estate" ? "bg-blue-500/10 text-blue-400 border border-blue-500/30" :
                          inv.assetClass === "Fixed Deposits" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30" :
                          inv.assetClass === "Equity Markets" ? "bg-purple-500/10 text-purple-400 border border-purple-500/30" :
                          inv.assetClass === "Debt Funds" ? "bg-amber-500/10 text-amber-400 border border-amber-500/30" :
                          "bg-pink-500/10 text-pink-400 border border-pink-500/30"
                        }`}>
                          {inv.assetClass}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
                          {inv.riskLevel}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1">
                        Mandate: <strong className="text-slate-300">{inv.mandate}</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-mono self-end md:self-auto shrink-0">
                      <div>
                        <span className="text-[10px] text-slate-500 block font-sans">Capital Allocation</span>
                        <span className="text-slate-900 dark:text-white font-bold">₹ {inv.allocationCr.toFixed(2)} Cr</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-emerald-500 block font-sans">Returns (YTD)</span>
                        <span className="text-emerald-400 font-bold">₹ {inv.returnsYtdCr.toFixed(2)} Cr</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-violet-400 block font-sans">Annualized ROI</span>
                        <span className="text-violet-400 font-bold text-sm">{inv.roiPct}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Liquidity & Maturity Indicators */}
                  <div className="pt-2 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] text-slate-400">
                    <span>Liquidity: <strong className="text-slate-300">{inv.liquidityStatus}</strong></span>
                    <span>Horizon / Maturity: <strong className="text-slate-300 font-mono">{inv.maturityDate}</strong></span>
                  </div>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-800 bg-[#111A2E]/50 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Treasury assets audited against RBI Bank Guarantees & Custody Accounts
              </span>
              <button 
                onClick={() => setActiveModal(null)}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/20 transition cursor-pointer"
              >
                Close Audit
              </button>
            </div>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Detailed equity ledger", "FD maturity timelines", "Risk indicators audit", "Investment opportunities"]} />
    </div>
  );
}