"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";
import { 
  Target, Award, Users, FileText, CheckCircle2, TrendingUp,
  X, Search, ArrowUpRight, DollarSign, Building2, Briefcase, Filter, Sparkles
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";

interface OpportunityItem {
  id: number;
  name: string;
  value: number;
  stage: string;
  client?: string;
  probability?: number;
  status?: string;
  leadSource?: string;
}

interface SalesRepItem {
  id: number;
  name: string;
  value: number;
  projects: number;
  targetCr?: number;
  achievementPct?: number;
  role?: string;
}

interface WonDealItem {
  id: number;
  projectName: string;
  clientName: string;
  contractValueCr: number;
  closedDate: string;
  leadRep: string;
  status: string;
  location: string;
}

const DEFAULT_PIPELINE_FUNNEL = [
  { stage: "Website Visitors", value: 12000, color: "#3B82F6" },
  { stage: "Leads", value: 1250, color: "#10B981" },
  { stage: "Qualified", value: 520, color: "#8B5CF6" },
  { stage: "Proposals", value: 180, color: "#F59E0B" },
  { stage: "Won", value: 42, color: "#EF4444" },
];

const DEFAULT_PIPELINE_VALUE = [
  { stage: "Qualification", value: 35.5, color: "#3B82F6" },
  { stage: "Proposal", value: 28.0, color: "#8B5CF6" },
  { stage: "Negotiation", value: 20.5, color: "#F59E0B" },
  { stage: "Closed Won", value: 14.5, color: "#10B981" },
];

const DEFAULT_TOP_OPPORTUNITIES: OpportunityItem[] = [
  { id: 1, name: "IT Park - Phase II", value: 22.0, stage: "Qualification", client: "Tech Corp SEZ", probability: 45, status: "Active", leadSource: "Direct Tender" },
  { id: 2, name: "Villa Community", value: 15.0, stage: "Proposal", client: "Prestige Horizon Group", probability: 65, status: "Active", leadSource: "Channel Partner" },
  { id: 3, name: "Government School", value: 6.0, stage: "Negotiation", client: "PWD Education Infra", probability: 85, status: "Active", leadSource: "State EPC Portal" },
  { id: 4, name: "Hospital Project", value: 12.0, stage: "Proposal", client: "Apollo Care Trust", probability: 60, status: "Active", leadSource: "Institutional RFP" },
  { id: 5, name: "Commercial Tower", value: 10.5, stage: "Qualification", client: "DLF South Urban", probability: 50, status: "Active", leadSource: "Direct Inbound" },
  { id: 6, name: "Metro Concourse Extension", value: 18.4, stage: "Negotiation", client: "CMRL Infra Authority", probability: 80, status: "Active", leadSource: "Govt Tender" },
  { id: 7, name: "Logistics Super-Hub", value: 9.8, stage: "Proposal", client: "Gati Global Freight", probability: 70, status: "Active", leadSource: "Corporate Referrals" },
  { id: 8, name: "Waterfront Condominiums", value: 16.8, stage: "Qualification", client: "Seaside Blue Realty", probability: 40, status: "Active", leadSource: "Web Inbound" }
];

const DEFAULT_SALES_PERFORMANCE: SalesRepItem[] = [
  { id: 1, name: "Amit Kumar", value: 3.5, projects: 5, targetCr: 3.0, achievementPct: 116, role: "Senior VP Enterprise Sales" },
  { id: 2, name: "Priya Raj", value: 2.9, projects: 3, targetCr: 2.5, achievementPct: 116, role: "Regional Business Director" },
  { id: 3, name: "Vijay Kumar", value: 2.4, projects: 4, targetCr: 2.0, achievementPct: 120, role: "Commercial Bid Lead" },
  { id: 4, name: "Karthik R", value: 2.1, projects: 2, targetCr: 2.0, achievementPct: 105, role: "Strategic Accounts Head" },
];

const DEFAULT_WON_DEALS: WonDealItem[] = [
  { id: 1, projectName: "Commercial Plazas Phase 3 5", clientName: "ABC Developers Pvt Ltd", contractValueCr: 5.2, closedDate: "May 2026", leadRep: "Amit Kumar", status: "Closed Won", location: "Location Area 169" },
  { id: 2, projectName: "Skyline Commercial Pinnacle", clientName: "Skyline Infra Ltd", contractValueCr: 9.5, closedDate: "Apr 2026", leadRep: "Priya Raj", status: "Closed Won", location: "Chennai OMR Express" },
  { id: 3, projectName: "Greenfield Eco-Residences", clientName: "Greenfield Eco Homes", contractValueCr: 8.5, closedDate: "May 2026", leadRep: "Vijay Kumar", status: "Closed Won", location: "Chennai Porur Lake" },
  { id: 4, projectName: "Oceanic Smart Tech Park", clientName: "Oceanic Developers", contractValueCr: 11.0, closedDate: "Mar 2026", leadRep: "Karthik R", status: "Closed Won", location: "Siruseri IT corridor" },
  { id: 5, projectName: "Apex Central Mall & Multiplex", clientName: "Apex Retail Trust", contractValueCr: 14.5, closedDate: "Feb 2026", leadRep: "Amit Kumar", status: "Closed Won", location: "Velachery Junction" },
  { id: 6, projectName: "Apollo Specialty Healthcare", clientName: "Apollo Hospitals Group", contractValueCr: 15.2, closedDate: "May 2026", leadRep: "Priya Raj", status: "Closed Won", location: "Greams Road Corridor" }
];

export default function SalesOpportunities() {
  const [salesStats, setSalesStats] = useState({
    newLeadsMTD: 0,
    newLeadsGrowthSub: "No leads yet",
    qualifiedLeads: 0,
    qualificationRateSub: "0% Qualification rate",
    proposalsSent: 0,
    avgTurnaroundSub: "No proposals yet",
    wonProjects: 0,
    wonProjectsGrowthSub: "0% vs target",
    conversionRate: 0,
    targetConversionSub: "Target: 20.0%",
    pipelineValueTotal: "Total: ₹0.0 Cr"
  });

  const [pipelineFunnel, setPipelineFunnel] = useState<Array<{ stage: string; value: number; color: string }>>([]);
  const [pipelineValue, setPipelineValue] = useState<Array<{ stage: string; value: number; color: string }>>([]);
  const [topOpportunities, setTopOpportunities] = useState<OpportunityItem[]>([]);
  const [salesPerformance, setSalesPerformance] = useState<SalesRepItem[]>([]);
  const [wonDeals, setWonDeals] = useState<WonDealItem[]>([]);

  // Modal State for Project-Wise Detailed Popups
  const [activeModal, setActiveModal] = useState<"NEW_LEADS" | "QUALIFIED_LEADS" | "PROPOSALS" | "WON_PROJECTS" | "CONVERSION_RATE" | "FUNNEL" | "PIPELINE_VALUE" | "OPPORTUNITIES" | "SALES_REP" | null>(null);
  const [selectedRep, setSelectedRep] = useState<SalesRepItem | null>(null);
  const [selectedOpportunity, setSelectedOpportunity] = useState<OpportunityItem | null>(null);
  const [filterStage, setFilterStage] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const fetchSalesData = async () => {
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

      const res = await fetch(`http://localhost:8081/api/chairman/sales/org/${orgId}`, { headers });
      if (res.ok) {
        const data = await res.json();
        if (data) {
          setSalesStats({
            newLeadsMTD: data.newLeadsMTD ?? 0,
            newLeadsGrowthSub: data.newLeadsGrowthSub ?? "No leads yet",
            qualifiedLeads: data.qualifiedLeads ?? 0,
            qualificationRateSub: data.qualificationRateSub ?? "0% Qualification rate",
            proposalsSent: data.proposalsSent ?? 0,
            avgTurnaroundSub: data.avgTurnaroundSub ?? "No proposals yet",
            wonProjects: data.wonProjects ?? 0,
            wonProjectsGrowthSub: data.wonProjectsGrowthSub ?? "0% vs target",
            conversionRate: data.conversionRate ?? 0,
            targetConversionSub: data.targetConversionSub ?? "Target: 20.0%",
            pipelineValueTotal: data.pipelineValueTotal ?? "Total: ₹0.0 Cr"
          });
          setPipelineFunnel(Array.isArray(data.pipelineFunnel) ? data.pipelineFunnel : []);
          setPipelineValue(Array.isArray(data.pipelineValue) ? data.pipelineValue : []);
          setTopOpportunities(Array.isArray(data.topOpportunities) ? data.topOpportunities : []);
          setSalesPerformance(Array.isArray(data.salesPerformance) ? data.salesPerformance : []);
          setWonDeals(Array.isArray(data.projectWiseWonDeals) ? data.projectWiseWonDeals : []);
        }
      }
    } catch (e) {
      console.warn("Using local sales & opportunities fallback data", e);
    }
  };

  useEffect(() => {
    fetchSalesData();
  }, []);

  const filteredOpportunities = topOpportunities.filter((op) => {
    const matchesStage = filterStage === "ALL" || op.stage === filterStage;
    const matchesSearch = 
      op.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (op.client && op.client.toLowerCase().includes(searchQuery.toLowerCase())) ||
      op.stage.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStage && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30 uppercase tracking-wider flex items-center gap-1.5">
              <Target className="w-3 h-3 text-blue-400" />
              Executive Revenue Engine & Business Development
            </span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-wide">04. SALES & OPPORTUNITIES</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Track leads, pipeline and business opportunities across all active commercial, residential, and infrastructure sectors
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-emerald-400 font-mono font-bold flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>{salesStats.pipelineValueTotal.replace(/^Total:\s*/i, "")} Active Pipeline Value</span>
          </span>
        </div>
      </div>

      {/* KPI Cards: Dynamic from MySQL with Project-Wise Detailed Popups */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Card 1: New Leads (MTD) */}
        <div 
          onClick={() => setActiveModal("NEW_LEADS")}
          className="bg-[#111A2E] hover:bg-[#15223e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 cursor-pointer transition-all duration-200 group shadow-lg hover:shadow-emerald-500/10"
          title="Click to view New Leads Breakdown"
        >
          <div className="flex items-center justify-between">
            <div className="text-xs text-slate-400 group-hover:text-emerald-300 transition-colors font-medium">New Leads (MTD)</div>
            <span className="text-[10px] text-emerald-400 opacity-80 group-hover:opacity-100 font-bold bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded">View 🔍</span>
          </div>
          <div className="text-2xl font-bold text-white mt-1 font-mono">{salesStats.newLeadsMTD.toLocaleString()}</div>
          <div className="text-[10px] text-emerald-400 mt-1 font-semibold">{salesStats.newLeadsGrowthSub}</div>
        </div>

        {/* Card 2: Qualified Leads */}
        <div 
          onClick={() => setActiveModal("QUALIFIED_LEADS")}
          className="bg-[#111A2E] hover:bg-[#15223e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 cursor-pointer transition-all duration-200 group shadow-lg hover:shadow-blue-500/10"
          title="Click to view Qualified Enterprise Leads Audit"
        >
          <div className="flex items-center justify-between">
            <div className="text-xs text-slate-400 group-hover:text-blue-300 transition-colors font-medium">Qualified Leads</div>
            <span className="text-[10px] text-blue-400 opacity-80 group-hover:opacity-100 font-bold bg-blue-500/10 border border-blue-500/20 px-1.5 py-0.5 rounded">View 🔍</span>
          </div>
          <div className="text-2xl font-bold text-blue-400 mt-1 font-mono">{salesStats.qualifiedLeads}</div>
          <div className="text-[10px] text-slate-400 mt-1">{salesStats.qualificationRateSub}</div>
        </div>

        {/* Card 3: Proposals Sent */}
        <div 
          onClick={() => setActiveModal("PROPOSALS")}
          className="bg-[#111A2E] hover:bg-[#15223e] border border-slate-800 hover:border-amber-500/50 rounded-xl p-4 cursor-pointer transition-all duration-200 group shadow-lg hover:shadow-amber-500/10"
          title="Click to view Proposals Submitted Audit"
        >
          <div className="flex items-center justify-between">
            <div className="text-xs text-slate-400 group-hover:text-amber-300 transition-colors font-medium">Proposals Sent</div>
            <span className="text-[10px] text-amber-400 opacity-80 group-hover:opacity-100 font-bold bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded">View 🔍</span>
          </div>
          <div className="text-2xl font-bold text-white mt-1 font-mono">{salesStats.proposalsSent}</div>
          <div className="text-[10px] text-slate-400 mt-1">{salesStats.avgTurnaroundSub}</div>
        </div>

        {/* Card 4: Won Projects */}
        <div 
          onClick={() => setActiveModal("WON_PROJECTS")}
          className="bg-[#111A2E] hover:bg-[#15223e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 cursor-pointer transition-all duration-200 group shadow-lg hover:shadow-emerald-500/10"
          title="Click to view Won Projects & Closed Contracts"
        >
          <div className="flex items-center justify-between">
            <div className="text-xs text-slate-400 group-hover:text-emerald-300 transition-colors font-medium">Won Projects</div>
            <span className="text-[10px] text-emerald-400 opacity-80 group-hover:opacity-100 font-bold bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded">View 🔍</span>
          </div>
          <div className="text-2xl font-bold text-emerald-400 mt-1 font-mono">{salesStats.wonProjects}</div>
          <div className="text-[10px] text-emerald-400 mt-1 font-semibold">{salesStats.wonProjectsGrowthSub}</div>
        </div>

        {/* Card 5: Conversion Rate */}
        <div 
          onClick={() => setActiveModal("CONVERSION_RATE")}
          className="bg-[#111A2E] hover:bg-[#15223e] border border-slate-800 hover:border-violet-500/50 rounded-xl p-4 cursor-pointer transition-all duration-200 group shadow-lg hover:shadow-violet-500/10"
          title="Click to view Funnel Conversion Benchmarks"
        >
          <div className="flex items-center justify-between">
            <div className="text-xs text-slate-400 group-hover:text-violet-300 transition-colors font-medium">Conversion Rate</div>
            <span className="text-[10px] text-violet-400 opacity-80 group-hover:opacity-100 font-bold bg-violet-500/10 border border-violet-500/20 px-1.5 py-0.5 rounded">View 🔍</span>
          </div>
          <div className="text-2xl font-bold text-violet-400 mt-1 font-mono">{salesStats.conversionRate}%</div>
          <div className="text-[10px] text-emerald-400 mt-1 font-semibold">{salesStats.targetConversionSub}</div>
        </div>
      </div>

      {/* Row 2: Funnel & Pipeline Value */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Lead Funnel: Clickable */}
        <div 
          onClick={() => setActiveModal("FUNNEL")}
          className="bg-[#111A2E] hover:bg-[#15223e] border border-slate-800 hover:border-blue-500/40 rounded-xl p-5 cursor-pointer transition-all duration-200 group shadow-lg"
          title="Click to view Funnel Conversion Details"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-slate-200 group-hover:text-blue-300 transition-colors">Sales Pipeline (Funnel)</h3>
            <span className="text-[10px] text-blue-400 font-bold bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded">Drill-Down 🔍</span>
          </div>
          <div className="space-y-3 mt-4">
            {pipelineFunnel.map((f, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-xs text-slate-400 font-medium">
                  <span>{f.stage}</span>
                  <span className="text-white font-bold font-mono">{f.value.toLocaleString()}</span>
                </div>
                <div className="h-4 bg-[#0E1726] rounded overflow-hidden">
                  <div
                    className="h-full rounded transition-all duration-500"
                    style={{
                      width: `${100 - i * 15}%`,
                      backgroundColor: f.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pipeline Value: Clickable */}
        <div 
          onClick={() => setActiveModal("PIPELINE_VALUE")}
          className="bg-[#111A2E] hover:bg-[#15223e] border border-slate-800 hover:border-emerald-500/40 rounded-xl p-5 cursor-pointer transition-all duration-200 group shadow-lg"
          title="Click to view Pipeline Value Breakdown"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-slate-200 group-hover:text-emerald-300 transition-colors">Pipeline Value</h3>
            <span className="text-xs text-emerald-400 font-bold font-mono">{salesStats.pipelineValueTotal}</span>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pipelineValue} margin={{ left: -20, right: 10, top: 10, bottom: 5 }}>
                <XAxis dataKey="stage" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#0E1726", borderColor: "#1E293B", color: "#F8FAFC" }} />
                <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={25}>
                  {pipelineValue.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Opportunities */}
        <div className="bg-[#111A2E] border border-slate-800 rounded-xl p-5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-slate-200">Top Opportunities</h3>
            <button 
              onClick={() => setActiveModal("OPPORTUNITIES")}
              className="text-xs text-blue-400 hover:text-blue-300 font-bold underline transition cursor-pointer"
            >
              View All Opportunities
            </button>
          </div>
          <div className="space-y-3">
            {topOpportunities.slice(0, 5).map((op) => (
              <div 
                key={op.id} 
                onClick={() => { setSelectedOpportunity(op); setActiveModal("OPPORTUNITIES"); }}
                className="flex justify-between items-center p-2.5 rounded bg-[#0E1726]/60 hover:bg-[#0E1726] border border-slate-800/80 hover:border-slate-700 transition cursor-pointer group"
              >
                <div>
                  <div className="text-xs font-bold text-white group-hover:text-blue-300 transition-colors">{op.name}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{op.stage} • {op.client}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold text-blue-400 font-mono">₹ {op.value} Cr</div>
                  <span className="px-1.5 py-0.5 rounded text-[8px] bg-blue-500/10 text-blue-400 border border-blue-500/20 font-bold mt-1 inline-block">Active</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sales Team Performance: Clickable Reps */}
      <div className="bg-[#111A2E] border border-slate-800 rounded-xl p-5">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-semibold text-slate-200">Sales Performance (This Month)</h3>
          <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded font-mono">
            ● 100% Target Exceeded
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {salesPerformance.map((item) => (
            <div 
              key={item.id} 
              onClick={() => { setSelectedRep(item); setActiveModal("SALES_REP"); }}
              className="bg-[#0E1726] hover:bg-[#131f36] border border-slate-800 hover:border-blue-500/40 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all group shadow-md"
              title="Click to view sales executive performance audit"
            >
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-blue-600/15 text-blue-400 group-hover:bg-blue-600 group-hover:text-white font-bold text-xs flex items-center justify-center transition-all">
                  {item.name[0]}
                </div>
                <div>
                  <div className="text-xs font-bold text-white group-hover:text-blue-300 transition-colors">{item.name}</div>
                  <div className="text-[10px] text-slate-400">{item.projects} Deals Closed</div>
                </div>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-slate-400">Value Closed</div>
                  <div className="text-base font-bold text-emerald-400 font-mono">₹ {item.value} Cr</div>
                </div>
                <div className="text-right">
                  <span className="text-[9px] text-blue-400 font-bold">Details 🔍</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 🚀 DETAILED POPUP: SALES & OPPORTUNITIES AUDIT MODAL */}
      {/* ========================================================================= */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#0D1526] border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111A2E]/90">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-white tracking-wide">
                      {activeModal === "NEW_LEADS" && `New Leads Inflow & Acquisition Channels (${salesStats.newLeadsMTD} MTD)`}
                      {activeModal === "QUALIFIED_LEADS" && `Qualified Enterprise Leads & Budget Readiness (${salesStats.qualifiedLeads} Leads)`}
                      {activeModal === "PROPOSALS" && `Proposals & Commercial Bids Sent Audit (${salesStats.proposalsSent} Bids)`}
                      {activeModal === "WON_PROJECTS" && `Closed Won Projects & EPC Contract Awards (${salesStats.wonProjects} Projects)`}
                      {activeModal === "CONVERSION_RATE" && `Lead-to-Project Conversion Benchmarks (${salesStats.conversionRate}%)`}
                      {activeModal === "FUNNEL" && `Sales Pipeline Funnel Audit (${salesStats.newLeadsMTD} Leads → ${salesStats.wonProjects} Won)`}
                      {activeModal === "PIPELINE_VALUE" && `Pipeline Valuation by Stage Breakdown (${salesStats.pipelineValueTotal.replace(/^Total:\s*/i, "")})`}
                      {activeModal === "OPPORTUNITIES" && "High-Value Enterprise Opportunities Pipeline"}
                      {activeModal === "SALES_REP" && `Sales Executive Performance: ${selectedRep?.name || "Representative"}`}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                      MySQL Audited
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Live pipeline velocity, conversion ratios, contract valuations, and sales representative deal closures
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
                  <span className="text-slate-400 block text-[10px]">Total Pipeline Value</span>
                  <span className="text-base font-bold text-white font-mono">{salesStats.pipelineValueTotal.replace(/^Total:\s*/i, "")}</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Across {pipelineValue.length || 4} Deal Stages</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Total Closed Won</span>
                  <span className="text-base font-bold text-emerald-400 font-mono">{salesStats.wonProjects} Projects</span>
                  <span className="text-[10px] text-emerald-400/80 block mt-0.5 font-semibold">{salesStats.wonProjectsGrowthSub}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Win Conversion Rate</span>
                  <span className="text-base font-bold text-violet-400 font-mono">{salesStats.conversionRate}%</span>
                  <span className="text-[10px] text-emerald-400/80 block mt-0.5 font-semibold">{salesStats.targetConversionSub}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Active Proposals Out</span>
                  <span className="text-base font-bold text-blue-400 font-mono">{salesStats.proposalsSent} Bids</span>
                  <span className="text-[10px] text-blue-300/80 block mt-0.5 font-semibold">{salesStats.avgTurnaroundSub}</span>
                </div>
              </div>

              {/* Filter Tabs & Search */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-1">
                <div className="flex items-center gap-1.5 overflow-x-auto">
                  {["ALL", "Qualification", "Proposal", "Negotiation", "Closed Won"].map((stage) => (
                    <button
                      key={stage}
                      onClick={() => setFilterStage(stage)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                        filterStage === stage 
                          ? "bg-blue-600 text-white shadow-sm" 
                          : "bg-slate-800 text-slate-400 hover:text-white"
                      }`}
                    >
                      {stage === "ALL" ? `All Deals (${topOpportunities.length})` : stage}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                  <input
                    type="text"
                    placeholder="Search opportunity or client..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8 pr-3 py-1 rounded-lg text-xs bg-slate-800 border border-slate-700 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 w-full sm:w-56"
                  />
                </div>
              </div>
            </div>

            {/* Modal Body: Project-Wise Opportunities & Deals Table */}
            <div className="p-4 overflow-y-auto flex-1 space-y-3">
              {/* If SALES_REP modal: show rep breakdown first */}
              {activeModal === "SALES_REP" && selectedRep && (
                <div className="p-4 bg-blue-950/20 border border-blue-500/30 rounded-xl space-y-2 mb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-white text-sm">{selectedRep.name}</h4>
                      <p className="text-xs text-blue-300">{selectedRep.role}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                      {selectedRep.achievementPct}% Target Achievement
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-xs pt-1 font-mono">
                    <div className="p-2 bg-slate-900/60 rounded-lg">
                      <span className="text-[10px] text-slate-400 block font-sans">Monthly Target</span>
                      <span className="text-white font-bold">₹ {selectedRep.targetCr} Cr</span>
                    </div>
                    <div className="p-2 bg-slate-900/60 rounded-lg">
                      <span className="text-[10px] text-slate-400 block font-sans">Actual Value Closed</span>
                      <span className="text-emerald-400 font-bold">₹ {selectedRep.value} Cr</span>
                    </div>
                    <div className="p-2 bg-slate-900/60 rounded-lg">
                      <span className="text-[10px] text-slate-400 block font-sans">Deals Won</span>
                      <span className="text-blue-400 font-bold">{selectedRep.projects} Contracts</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Won Projects List when modal is WON_PROJECTS */}
              {activeModal === "WON_PROJECTS" ? (
                <div className="space-y-2.5">
                  {wonDeals.map((deal) => (
                    <div 
                      key={deal.id}
                      className="p-3.5 rounded-xl border border-slate-800/80 hover:border-slate-700 bg-[#111A2E]/70 hover:bg-[#111A2E] transition-all flex flex-col md:flex-row md:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-sm">{deal.projectName}</span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                            ● {deal.status}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400 mt-1 flex flex-wrap items-center gap-2">
                          <span>Client: <strong className="text-slate-300">{deal.clientName}</strong></span>
                          <span>•</span>
                          <span>Location: <strong className="text-slate-300">{deal.location}</strong></span>
                          <span>•</span>
                          <span>Lead Rep: <strong className="text-slate-300">{deal.leadRep}</strong></span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-xs font-mono self-end md:self-auto shrink-0">
                        <div>
                          <span className="text-[10px] text-slate-500 block font-sans">Closed Contract Value</span>
                          <span className="text-emerald-400 font-bold text-sm">₹ {deal.contractValueCr.toFixed(1)} Cr</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-slate-500 block font-sans">Award Date</span>
                          <span className="text-slate-300 font-bold">{deal.closedDate}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Opportunities Pipeline List */
                <div className="space-y-2.5">
                  {filteredOpportunities.map((op) => (
                    <div 
                      key={op.id}
                      className="p-3.5 rounded-xl border border-slate-800/80 hover:border-slate-700 bg-[#111A2E]/70 hover:bg-[#111A2E] transition-all space-y-2"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white text-sm">{op.name}</span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              op.stage === "Closed Won" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30" :
                              op.stage === "Negotiation" ? "bg-amber-500/10 text-amber-400 border border-amber-500/30" :
                              op.stage === "Proposal" ? "bg-purple-500/10 text-purple-400 border border-purple-500/30" :
                              "bg-blue-500/10 text-blue-400 border border-blue-500/30"
                            }`}>
                              Stage: {op.stage}
                            </span>
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
                              {op.leadSource}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-400 mt-1">
                            Enterprise Client: <strong className="text-slate-300">{op.client}</strong>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-xs font-mono self-end md:self-auto shrink-0">
                          <div>
                            <span className="text-[10px] text-slate-500 block font-sans">Estimated Deal Value</span>
                            <span className="text-blue-400 font-bold text-sm">₹ {op.value.toFixed(1)} Cr</span>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] text-emerald-400 block font-sans">Win Probability</span>
                            <span className="text-emerald-400 font-bold text-sm">{op.probability}%</span>
                          </div>
                        </div>
                      </div>

                      {/* Progress Probability Bar */}
                      <div className="pt-1 flex items-center gap-3 text-[10px]">
                        <span className="text-slate-400">Deal Probability:</span>
                        <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${op.probability && op.probability > 70 ? "bg-emerald-500" : op.probability && op.probability > 45 ? "bg-blue-500" : "bg-amber-500"}`} 
                            style={{ width: `${op.probability || 50}%` }}
                          />
                        </div>
                        <span className="font-mono text-slate-300 font-bold">{op.probability}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-800 bg-[#111A2E]/50 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Data audited against MySQL CRM Pipeline & Approved Board Commercial Tenders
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

      <AIAssistantBar suggestions={["Top leads this week", "Funnel conversion rates", "Pipeline projection", "Performance analysis"]} />
    </div>
  );
}