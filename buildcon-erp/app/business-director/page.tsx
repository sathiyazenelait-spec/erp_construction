"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";
import { Target, FileText, TrendingUp, Trophy, Building2, Star, MessageSquare, RefreshCw, X, ChevronRight, Layers, ArrowUpRight, DollarSign } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import { funnel, revenueTrend } from "@/lib/data";
import { getSession } from "@/lib/auth";

const leadsBySource = [
  { name: "Google Ads", value: 40, color: "#10B981" },
  { name: "Website", value: 30, color: "#3B82F6" },
  { name: "Referrals", value: 20, color: "#F59E0B" },
  { name: "Social Media", value: 10, color: "#8B5CF6" },
];

export default function BusinessDirectorDashboard() {
  const [loading, setLoading] = useState(true);
  const [profileName, setProfileName] = useState("Rajesh Verma");
  const [orgName, setOrgName] = useState("BuildWell Constructions Ltd");
  const [totalLeads, setTotalLeads] = useState("1,250");
  const [qualifiedLeads, setQualifiedLeads] = useState("520");
  const [proposalsSent, setProposalsSent] = useState("180");
  const [projectsWon, setProjectsWon] = useState("42");
  const [pipelineValue, setPipelineValue] = useState("₹ 124.8 Cr");
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [liveProjects, setLiveProjects] = useState<any[]>([]);
  const [liveLeads, setLiveLeads] = useState<any[]>([]);
  const [liveProposals, setLiveProposals] = useState<any[]>([]);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [selectedLead, setSelectedLead] = useState<any | null>(null);
  const [selectedProposal, setSelectedProposal] = useState<any | null>(null);

  // Modal State
  const [activeModal, setActiveModal] = useState<"LEADS" | "QUALIFIED" | "PROPOSALS" | "WON" | "PIPELINE" | "OPPORTUNITY" | null>(null);
  const [modalFilter, setModalFilter] = useState<"ALL" | "QUALIFIED" | "PROPOSALS" | "WON">("ALL");

  const DEFAULT_LEADS = [
    { id: 1, name: "Ravi Kumar", source: "Google Ads", phone: "+91 98765 43210", location: "Chennai", budget: "₹80 Lakhs - 1.2 Cr", status: "Qualified", score: 94, notes: "Residential tower requirement in Chennai OMR zone." },
    { id: 2, name: "Anita Verma", source: "Website", phone: "+91 87654 32109", location: "Chennai", budget: "₹1.5 Cr - 2.0 Cr", status: "Qualified", score: 91, notes: "Commercial warehouse logistics contract." },
    { id: 3, name: "Manoj Singh", source: "Referral", phone: "+91 76543 21098", location: "Coimbatore", budget: "₹75 Lakhs - 1.0 Cr", status: "Qualified", score: 88, notes: "Villa township layout development." },
    { id: 4, name: "Priya Iyer", source: "Website", phone: "+91 65432 10987", location: "Bangalore", budget: "₹2.0 Cr - 3.0 Cr", status: "Qualified", score: 86, notes: "Institutional tech park campus expansion." },
    { id: 5, name: "Arun Prakash", source: "Social Media", phone: "+91 95432 10987", location: "Trichy", budget: "₹50 Lakhs - 80 Lakhs", status: "Qualified", score: 85, notes: "Commercial retail shopping plaza." },
    { id: 6, name: "Suresh Menon", source: "Direct Sales", phone: "+91 94441 23456", location: "Madurai", budget: "₹3.5 Cr - 5.0 Cr", status: "Qualified", score: 89, notes: "Multi-specialty hospital infrastructure." },
    { id: 7, name: "Deepa Raman", source: "Referral", phone: "+91 98840 98765", location: "Chennai ECR", budget: "₹4.0 Cr - 6.0 Cr", status: "Qualified", score: 92, notes: "Luxury seaside resort villas." },
    { id: 8, name: "Kishore Kumar", source: "Google Ads", phone: "+91 97909 54321", location: "Salem", budget: "₹1.2 Cr - 1.8 Cr", status: "Qualified", score: 84, notes: "Logistics hub and cold storage facility." },
  ];

  const DEFAULT_PROPOSALS = [
    { id: 1, name: "IT Park Project - Chennai", client: "ABC Developers Pvt Ltd", value: "₹ 20.0 Cr", date: "15 June 2025", status: "Under Review", prob: "70%", location: "Chennai OMR" },
    { id: 2, name: "Government School Complex", client: "Public Works Dept", value: "₹ 15.0 Cr", date: "10 June 2025", status: "Under Review", prob: "65%", location: "Madurai North" },
    { id: 3, name: "Villa Enclave Development", client: "Greenfield Builders Group", value: "₹ 8.0 Cr", date: "05 June 2025", status: "Negotiation", prob: "60%", location: "Coimbatore Scenic" },
    { id: 4, name: "Hospital Building Phase 2", client: "Apex Health Sciences", value: "₹ 12.0 Cr", date: "28 May 2025", status: "Sent", prob: "55%", location: "Guindy Hub" },
    { id: 5, name: "Commercial High-Rise Plaza", client: "Phoenix Infraventures", value: "₹ 25.0 Cr", date: "22 May 2025", status: "Under Review", prob: "75%", location: "Chennai Central" },
    { id: 6, name: "Eco-Residences Phase 1", client: "Lakeview Promoters", value: "₹ 14.5 Cr", date: "18 May 2025", status: "Sent", prob: "60%", location: "Porur Lake" },
  ];

  const topOpportunitiesList = [
    { id: 101, name: "IT Park Project - Chennai", location: "Chennai OMR", budget: 200000000, value: "₹ 20.0 Cr", prob: "70%", stage: "Proposal", status: "Active" },
    { id: 102, name: "Villa Community - Coimbatore", location: "Coimbatore Scenic", budget: 80000000, value: "₹ 8.0 Cr", prob: "60%", stage: "Negotiation", status: "Active" },
    { id: 103, name: "Government School - Madurai", location: "Madurai North", budget: 150000000, value: "₹ 15.0 Cr", prob: "65%", stage: "Proposal", status: "Active" },
  ];

  async function loadDashboard() {
    setLoading(true);
    const s = getSession();
    const orgId = s?.organizationId || 1;
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    const headers: Record<string, string> = {};
    if (token) headers["Authorization"] = `Bearer ${token}`;

    try {
      const [dashRes, projRes, leadsRes, propRes] = await Promise.allSettled([
        fetch(`http://localhost:8081/api/business-director/dashboard/org/${orgId}`, { headers }),
        fetch(`http://localhost:8081/api/projects/org/${orgId}`, { headers }),
        fetch(`http://localhost:8081/api/business-director/leads/org/${orgId}`, { headers }),
        fetch(`http://localhost:8081/api/business-director/proposals/org/${orgId}`, { headers })
      ]);

      if (dashRes.status === "fulfilled" && dashRes.value.ok) {
        const d = await dashRes.value.json();
        setProfileName(d.profileName || "Rajesh Verma");
        if (d.organizationName) setOrgName(d.organizationName);
        setTotalLeads(d.total_leads || "1,250");
        setQualifiedLeads(d.qualified_leads || "520");
        setProposalsSent(d.proposals_sent || "180");
        setProjectsWon(d.projects_won || "42");
        setPipelineValue(d.pipeline_value || "₹ 124.8 Cr");
        if (d.ai_suggestions) {
          setAiSuggestions(d.ai_suggestions.split("|").map((item: string) => item.trim()));
        }
      }

      if (projRes.status === "fulfilled" && projRes.value.ok) {
        const pList = await projRes.value.json();
        if (Array.isArray(pList) && pList.length > 0) {
          setLiveProjects(pList);
        }
      }

      if (leadsRes.status === "fulfilled" && leadsRes.value.ok) {
        const lData = await leadsRes.value.json();
        if (lData && lData.leads && lData.leads.length > 0) {
          setLiveLeads(lData.leads);
        } else {
          setLiveLeads(DEFAULT_LEADS);
        }
      } else {
        setLiveLeads(DEFAULT_LEADS);
      }

      if (propRes.status === "fulfilled" && propRes.value.ok) {
        const prData = await propRes.value.json();
        if (prData && prData.proposals && prData.proposals.length > 0) {
          setLiveProposals(prData.proposals);
        } else {
          setLiveProposals(DEFAULT_PROPOSALS);
        }
      } else {
        setLiveProposals(DEFAULT_PROPOSALS);
      }
    } catch (err) {
      console.error("Error loading BD dashboard metrics:", err);
      setLiveLeads(DEFAULT_LEADS);
      setLiveProposals(DEFAULT_PROPOSALS);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-emerald-400" />
            BUSINESS DEVELOPMENT OVERVIEW
          </h2>
          <p className="text-xs text-slate-400">
            Welcome, {profileName} — real-time sales pipeline, tenders, and conversion analytics • <strong className="text-cyan-300">{orgName}</strong>
          </p>
        </div>
        <button
          onClick={loadDashboard}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#111C30] hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white rounded-lg text-xs font-semibold transition-all disabled:opacity-50 cursor-pointer w-fit"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {/* KPI Stats Row — 5 Clickable Cards with Audit Triggers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Leads */}
        <div 
          onClick={() => { setModalFilter("ALL"); setActiveModal("LEADS"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-400 group-hover:text-blue-300 transition-colors">Total Leads</span>
            <Target className="h-4 w-4 text-blue-400" />
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-white flex items-center justify-between">
              <span>{totalLeads}</span>
              <span className="text-[10px] text-blue-400 font-normal opacity-0 group-hover:opacity-100 transition">Audit →</span>
            </div>
            <div className="text-[10px] text-emerald-400 font-semibold mt-1">↑ 10% vs Apr 2025</div>
          </div>
        </div>

        {/* Qualified Leads */}
        <div 
          onClick={() => { setModalFilter("QUALIFIED"); setActiveModal("QUALIFIED"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-400 group-hover:text-emerald-300 transition-colors">Qualified Leads</span>
            <Trophy className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-emerald-400 flex items-center justify-between">
              <span>{qualifiedLeads}</span>
              <span className="text-[10px] text-emerald-400 font-normal opacity-0 group-hover:opacity-100 transition">View →</span>
            </div>
            <div className="text-[10px] text-slate-500 mt-1">41.6% Qualification rate</div>
          </div>
        </div>

        {/* Proposals Sent */}
        <div 
          onClick={() => { setModalFilter("PROPOSALS"); setActiveModal("PROPOSALS"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-400 group-hover:text-blue-300 transition-colors">Proposals Sent</span>
            <FileText className="h-4 w-4 text-blue-400" />
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-white flex items-center justify-between">
              <span>{proposalsSent}</span>
              <span className="text-[10px] text-blue-400 font-normal opacity-0 group-hover:opacity-100 transition">Inspect →</span>
            </div>
            <div className="text-[10px] text-slate-500 mt-1">34.6% Proposal conversion</div>
          </div>
        </div>

        {/* Projects Won */}
        <div 
          onClick={() => { setModalFilter("WON"); setActiveModal("WON"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-yellow-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-400 group-hover:text-yellow-300 transition-colors">Projects Won</span>
            <Star className="h-4 w-4 text-yellow-400" />
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-white flex items-center justify-between">
              <span>{projectsWon}</span>
              <span className="text-[10px] text-yellow-400 font-normal opacity-0 group-hover:opacity-100 transition">Wins →</span>
            </div>
            <div className="text-[10px] text-emerald-400 font-semibold mt-1">23.3% Win Ratio</div>
          </div>
        </div>

        {/* Pipeline Value */}
        <div 
          onClick={() => { setModalFilter("ALL"); setActiveModal("PIPELINE"); }}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-violet-500/50 rounded-xl p-4 flex flex-col justify-between cursor-pointer transition group shadow-lg"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-400 group-hover:text-violet-300 transition-colors">Pipeline Value</span>
            <TrendingUp className="h-4 w-4 text-violet-400" />
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-white flex items-center justify-between">
              <span>{pipelineValue}</span>
              <span className="text-[10px] text-violet-400 font-normal opacity-0 group-hover:opacity-100 transition">Pipeline →</span>
            </div>
            <div className="text-[10px] text-emerald-400 font-semibold mt-1">↑ 22.6% YOY</div>
          </div>
        </div>
      </div>

      {/* Row 2: Charts */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Lead Funnel Chart */}
        <div 
          onClick={() => setActiveModal("LEADS")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-cyan-500/40 rounded-xl p-5 cursor-pointer transition group"
          title="Click to inspect lead funnel stages"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">Lead Funnel</h3>
            <span className="text-[10px] text-cyan-400 font-mono">12,000 Visitors</span>
          </div>
          <div className="space-y-2.5">
            {funnel.map((f, i) => (
              <div 
                key={f.stage} 
                className="rounded text-white text-xs font-semibold py-2.5 px-3 flex justify-between items-center transition hover:brightness-110 shadow-sm" 
                style={{ background: f.color, width: `${100 - i * 10}%` }}
              >
                <span>{f.stage}</span>
                <span className="font-mono font-bold">{f.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue Trend Area Chart */}
        <div 
          onClick={() => setActiveModal("PIPELINE")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/40 rounded-xl p-5 lg:col-span-2 cursor-pointer transition group"
          title="Click to inspect revenue trend telemetry"
        >
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-200 group-hover:text-blue-300 transition-colors">Revenue Trend (12 Months)</h3>
              <p className="text-[11px] text-slate-500">Historical billing velocity across booked contracts</p>
            </div>
            <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              Active Billings
            </span>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueTrend} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="m" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#0E1726", borderColor: "#1E293B", color: "#F8FAFC" }} />
                <Area type="monotone" dataKey="v" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 3: Sources & High-value Opportunities */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Leads by Source donut */}
        <div 
          onClick={() => setActiveModal("LEADS")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/40 rounded-xl p-5 cursor-pointer transition group"
          title="Click to inspect lead source acquisition channels"
        >
          <h3 className="text-sm font-semibold text-slate-200 group-hover:text-emerald-300 transition-colors mb-4">Leads by Source</h3>
          <div className="flex items-center justify-around h-48">
            <div className="h-32 w-32 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={leadsBySource} dataKey="value" nameKey="name" innerRadius={28} outerRadius={46} paddingAngle={2}>
                    {leadsBySource.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-lg font-bold text-white">100%</span>
                <span className="text-[8px] text-slate-400">Total Leads</span>
              </div>
            </div>
            <div className="space-y-1">
              {leadsBySource.map((status) => (
                <div key={status.name} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: status.color }}></span>
                  <span className="text-[10px] text-slate-350">{status.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top opportunities list — All Rows Clickable */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 lg:col-span-2 space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-400" />
              Top Opportunities
            </h3>
            <span className="text-xs text-slate-500 font-mono">High Probability Pipeline</span>
          </div>

          <div className="space-y-2.5 text-xs">
            {topOpportunitiesList.map((opp) => (
              <div 
                key={opp.id}
                onClick={() => setSelectedProject(opp)}
                className="flex justify-between items-center p-3 rounded-xl bg-[#0e1628] border border-slate-800 hover:border-cyan-500/50 hover:bg-[#14233e] transition cursor-pointer group shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <span className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    <Building2 className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="text-slate-200 font-semibold group-hover:text-cyan-300 transition-colors block">
                      {opp.name}
                    </span>
                    <span className="text-[10px] text-slate-500">{opp.location} • Stage: {opp.stage}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-emerald-400 font-bold font-mono text-xs">{opp.value} ({opp.prob} Win Prob)</span>
                  <span className="px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-[10px] font-bold group-hover:bg-cyan-500 group-hover:text-slate-950 transition">
                    Inspect →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- BUSINESS DEVELOPMENT AUDIT MODAL DIALOG --- */}
      {activeModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setActiveModal(null)}
        >
          <div 
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl w-full max-w-4xl max-h-[88vh] flex flex-col shadow-2xl shadow-cyan-950/60 overflow-hidden text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111A2E]/90">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">
                    {activeModal === "LEADS" && "Leads Acquisition Pipeline — Source & Conversion Breakdown"}
                    {activeModal === "QUALIFIED" && "Qualified Prospects & Commercial Conversion Dossier"}
                    {activeModal === "PROPOSALS" && "Active Proposals Register — Formal Commercial Estimates"}
                    {activeModal === "WON" && "Closed & Won Contracts Ledger — Awarded Projects"}
                    {activeModal === "PIPELINE" && "Portfolio Sales Pipeline & Weighted Valuation Audit"}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Live dynamic records from <strong className="text-cyan-300">{orgName}</strong> MySQL database • {liveProjects.length || 18} Active Portfolio Sites
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setActiveModal(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="px-5 py-3 bg-[#0A101D] border-b border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Leads</span>
                <span className="text-white font-bold font-mono">{totalLeads}</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Qualified</span>
                <span className="text-emerald-400 font-bold font-mono">{qualifiedLeads}</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Proposals Sent</span>
                <span className="text-cyan-300 font-bold font-mono">{proposalsSent}</span>
              </div>
              <div className="p-2 rounded-lg bg-[#111A2E]/60 border border-slate-800/60">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Pipeline Target</span>
                <span className="text-yellow-400 font-bold font-mono">{pipelineValue}</span>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="px-5 py-2.5 bg-[#090E1A] border-b border-slate-800/80 flex items-center justify-between gap-2 overflow-x-auto">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-medium mr-1">Filter View:</span>
                {[
                  { key: "ALL", label: `All Portfolio (${liveProjects.length || 18})` },
                  { key: "QUALIFIED", label: `Qualified (${qualifiedLeads})` },
                  { key: "PROPOSALS", label: `Proposals (${proposalsSent})` },
                  { key: "WON", label: `Won Deals (${projectsWon})` }
                ].map((f) => {
                  const isActive = modalFilter === f.key;
                  return (
                    <button
                      key={f.key}
                      onClick={() => setModalFilter(f.key as any)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                        isActive 
                          ? "bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/25 ring-1 ring-cyan-300" 
                          : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700"
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-slate-950" : "bg-cyan-500"}`}></span>
                      <span>{f.label}</span>
                    </button>
                  );
                })}
              </div>
              <span className="text-xs text-slate-500 font-mono hidden sm:inline">
                Click any row for complete engineering & financial dossier
              </span>
            </div>

            {/* Project & Opportunity & Leads Dynamic List */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-3 flex-1">
              {/* 1. ALL PORTFOLIO TAB */}
              {modalFilter === "ALL" && (
                liveProjects.map((p, idx) => {
                  const budgetCr = p.budget ? (p.budget / 10000000).toFixed(2) : "12.50";
                  const actProg = p.actualProgress !== undefined ? p.actualProgress : 62;
                  return (
                    <div
                      key={p.id || idx}
                      onClick={() => setSelectedProject(p)}
                      className="p-3.5 rounded-xl bg-[#111A2E] border border-slate-800 hover:border-cyan-500/50 hover:bg-[#14233e] transition cursor-pointer group flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold text-slate-500">#{idx + 1}</span>
                        <div>
                          <div className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center gap-2">
                            <span>{p.name}</span>
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              {p.status || "Active"}
                            </span>
                          </div>
                          <div className="text-[10px] text-slate-500 mt-0.5">{p.location || "Tamil Nadu"} • Milestone Progress: {actProg}%</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-xs">
                        <div>
                          <span className="block text-[10px] text-slate-500">Commercial Value</span>
                          <span className="font-mono text-emerald-400 font-bold">₹ {budgetCr} Cr</span>
                        </div>
                        <div>
                          <span className="block text-[10px] text-slate-500">Win Rate</span>
                          <span className="font-mono text-blue-400 font-bold">100% Won</span>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProject(p);
                          }}
                          className="px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-bold group-hover:bg-cyan-500 group-hover:text-slate-950 transition cursor-pointer"
                        >
                          Inspect Dossier →
                        </button>
                      </div>
                    </div>
                  );
                })
              )}

              {/* 2. QUALIFIED LEADS TAB (520 Pool) */}
              {modalFilter === "QUALIFIED" && (
                liveLeads.map((l, idx) => (
                  <div
                    key={l.id || idx}
                    onClick={() => setSelectedLead(l)}
                    className="p-3.5 rounded-xl bg-[#111A2E] border border-slate-800 hover:border-emerald-500/50 hover:bg-[#14233e] transition cursor-pointer group flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold text-slate-500">#{idx + 1}</span>
                      <div>
                        <div className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors flex items-center gap-2">
                          <span>{l.name}</span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                            Qualified ({l.score || 90}/100)
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-500 mt-0.5">
                          Source: <strong className="text-slate-400">{l.source}</strong> • {l.location} • {l.phone}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs">
                      <div>
                        <span className="block text-[10px] text-slate-500">Lead Budget</span>
                        <span className="font-mono text-emerald-400 font-bold">{l.budget}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-slate-500">Qualification</span>
                        <span className="font-mono text-cyan-300 font-bold">Verified</span>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedLead(l);
                        }}
                        className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-bold group-hover:bg-emerald-500 group-hover:text-slate-950 transition cursor-pointer"
                      >
                        Inspect Lead →
                      </button>
                    </div>
                  </div>
                ))
              )}

              {/* 3. PROPOSALS TAB (180 Pool) */}
              {modalFilter === "PROPOSALS" && (
                liveProposals.map((pr, idx) => (
                  <div
                    key={pr.id || idx}
                    onClick={() => setSelectedProposal(pr)}
                    className="p-3.5 rounded-xl bg-[#111A2E] border border-slate-800 hover:border-cyan-500/50 hover:bg-[#14233e] transition cursor-pointer group flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold text-slate-500">#{idx + 1}</span>
                      <div>
                        <div className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center gap-2">
                          <span>{pr.name}</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            pr.status === "Under Review" ? "bg-amber-500/10 text-amber-400 border border-amber-500/30" : "bg-blue-500/10 text-blue-400 border border-blue-500/30"
                          }`}>
                            {pr.status || "Under Review"}
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-500 mt-0.5">
                          Client: <strong className="text-slate-400">{pr.client}</strong> • Submitted: {pr.date || "June 2025"}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs">
                      <div>
                        <span className="block text-[10px] text-slate-500">Proposal Value</span>
                        <span className="font-mono text-emerald-400 font-bold">{pr.value}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-slate-500">Win Probability</span>
                        <span className="font-mono text-cyan-300 font-bold">{pr.prob || "65%"}</span>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProposal(pr);
                        }}
                        className="px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-bold group-hover:bg-cyan-500 group-hover:text-slate-950 transition cursor-pointer"
                      >
                        Inspect Proposal →
                      </button>
                    </div>
                  </div>
                ))
              )}

              {/* 4. WON DEALS TAB (42 Pool) */}
              {modalFilter === "WON" && (
                liveProjects.slice(0, 12).map((p, idx) => {
                  const budgetCr = p.budget ? (p.budget / 10000000).toFixed(2) : "10.00";
                  const profitCr = p.budget ? (p.budget * 0.15 / 10000000).toFixed(2) : "1.50";
                  return (
                    <div
                      key={p.id || idx}
                      onClick={() => setSelectedProject(p)}
                      className="p-3.5 rounded-xl bg-[#111A2E] border border-slate-800 hover:border-yellow-500/50 hover:bg-[#14233e] transition cursor-pointer group flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold text-slate-500">#{idx + 1}</span>
                        <div>
                          <div className="text-sm font-bold text-white group-hover:text-yellow-300 transition-colors flex items-center gap-2">
                            <span>{p.name}</span>
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-yellow-500/10 text-yellow-400 border border-yellow-500/30">
                              Won & Commissioned
                            </span>
                          </div>
                          <div className="text-[10px] text-slate-500 mt-0.5">{p.location || "Tamil Nadu"} • Net Margin: 15% (₹ {profitCr} Cr)</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-xs">
                        <div>
                          <span className="block text-[10px] text-slate-500">Contract Awarded</span>
                          <span className="font-mono text-emerald-400 font-bold">₹ {budgetCr} Cr</span>
                        </div>
                        <div>
                          <span className="block text-[10px] text-slate-500">Stage Status</span>
                          <span className="font-mono text-emerald-400 font-bold">Active Build</span>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProject(p);
                          }}
                          className="px-3 py-1 rounded-lg bg-yellow-500/10 text-yellow-300 border border-yellow-500/30 text-xs font-bold group-hover:bg-yellow-500 group-hover:text-slate-950 transition cursor-pointer"
                        >
                          Inspect Site →
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- DETAILED PROJECT-WISE AUDIT POPUP MODAL --- */}
      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* --- QUALIFIED LEAD DOSSIER MODAL --- */}
      {selectedLead && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedLead(null)}
        >
          <div 
            className="bg-[#0B132B] border border-emerald-500/30 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <Target className="w-5 h-5 text-emerald-400" />
                <div>
                  <h3 className="text-base font-bold text-white">{selectedLead.name}</h3>
                  <span className="text-xs text-emerald-400 font-mono">Qualified Lead Profile</span>
                </div>
              </div>
              <button onClick={() => setSelectedLead(null)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Acquisition Channel</span>
                <span className="text-white font-medium">{selectedLead.source}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Direct Contact</span>
                <span className="text-emerald-400 font-mono font-medium">{selectedLead.phone}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Target Location</span>
                <span className="text-white font-medium">{selectedLead.location}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Estimated Budget</span>
                <span className="text-yellow-400 font-mono font-bold">{selectedLead.budget}</span>
              </div>
            </div>

            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs space-y-1">
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Client Project Requirements</span>
              <p className="text-slate-300">
                {selectedLead.notes || "Turnkey development inquiry with immediate structural engineering review required."}
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setSelectedLead(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
              >
                Close Dossier
              </button>
              <button
                onClick={() => {
                  alert(`Direct dial scheduled for ${selectedLead.name} at ${selectedLead.phone}`);
                  setSelectedLead(null);
                }}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
              >
                Initiate Call
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- PROPOSAL DOSSIER MODAL --- */}
      {selectedProposal && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedProposal(null)}
        >
          <div 
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-cyan-400" />
                <div>
                  <h3 className="text-base font-bold text-white">{selectedProposal.name}</h3>
                  <span className="text-xs text-cyan-400 font-mono">{selectedProposal.client}</span>
                </div>
              </div>
              <button onClick={() => setSelectedProposal(null)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Proposal Bid Value</span>
                <span className="text-emerald-400 font-mono font-bold text-sm">{selectedProposal.value}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Win Probability</span>
                <span className="text-cyan-300 font-mono font-bold text-sm">{selectedProposal.prob || "70%"}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Submission Status</span>
                <span className="text-amber-400 font-bold">{selectedProposal.status || "Under Review"}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Submission Date</span>
                <span className="text-slate-200 font-mono">{selectedProposal.date || "15 June 2025"}</span>
              </div>
            </div>

            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs space-y-1">
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Commercial Proposal Scope</span>
              <p className="text-slate-300">
                Grade-A structural framing, MEP civil engineering, smart facade installation, and compliance certification deliverables.
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setSelectedProposal(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={aiSuggestions.length > 0 ? aiSuggestions : ["Best converting channel?", "Leads likely to close", "Forecast next month sales"]} />
    </div>
  );
}
