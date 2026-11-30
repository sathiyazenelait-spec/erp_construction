"use client";
import React, { useState, useEffect } from "react";
import { 
  Target, TrendingUp, ShieldAlert, Award, ArrowUpRight, BarChart2, Plus, X, Pencil, Trash2,
  Building2, CheckCircle2, AlertTriangle, Layers, Calendar, UserCheck, ShieldCheck, FileSpreadsheet
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";

interface StrategicGoal {
  id?: number;
  name: string;
  target: string;
  progress: number;
  color: string;
  organizationId?: number;
}

interface SwotItem {
  id?: number;
  type: "STRENGTH" | "WEAKNESS" | "OPPORTUNITY" | "THREAT";
  value: string;
  organizationId?: number;
}

interface StrategicInitiative {
  id?: number;
  name: string;
  owner: string;
  timeline: string;
  progress: number;
  status: string;
  organizationId?: number;
}

interface ProjectAuditDetail {
  site: string;
  city: string;
  impactScore: string;
  financialWeight: string;
  executionStatus: string;
  kpiContribution: string;
}

export default function StrategicPlanning() {
  const [goals, setGoals] = useState<StrategicGoal[]>([]);
  const [swotItems, setSwotItems] = useState<SwotItem[]>([]);
  const [initiatives, setInitiatives] = useState<StrategicInitiative[]>([]);
  const [loading, setLoading] = useState(true);

  // Auth / session states
  const [orgId, setOrgId] = useState<number | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // Modal & form states for Goals
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [editingGoal, setEditingGoal] = useState<StrategicGoal | null>(null);
  const [goalForm, setGoalForm] = useState({
    name: "",
    target: "",
    progress: 0,
    color: "bg-blue-500",
  });

  // Inline SWOT input states
  const [activeSwotInputType, setActiveSwotInputType] = useState<string | null>(null);
  const [newSwotValue, setNewSwotValue] = useState("");

  // Modal & form states for Initiatives
  const [showInitiativeModal, setShowInitiativeModal] = useState(false);
  const [editingInitiative, setEditingInitiative] = useState<StrategicInitiative | null>(null);
  const [initiativeForm, setInitiativeForm] = useState({
    name: "",
    owner: "",
    timeline: "",
    progress: 0,
    status: "On Track",
  });

  // Detailed Audit Popup Modal state for Goals, SWOT, and Initiatives
  const [detailModal, setDetailModal] = useState<{
    isOpen: boolean;
    category: "GOAL" | "SWOT" | "INITIATIVE";
    title: string;
    subtitle: string;
    badge: string;
    statValue: string;
    description: string;
    projects: ProjectAuditDetail[];
  }>({
    isOpen: false,
    category: "GOAL",
    title: "",
    subtitle: "",
    badge: "",
    statValue: "",
    description: "",
    projects: [],
  });

  // Resolve session on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const sessionStr = localStorage.getItem("buildcon_session");
      const storedToken = localStorage.getItem("buildcon_token");
      if (sessionStr && storedToken) {
        const session = JSON.parse(sessionStr);
        setOrgId(session.organizationId || 1);
        setToken(storedToken);
      } else {
        setOrgId(1);
        setToken(storedToken || "demo-token");
      }
    }
  }, []);

  // Fetch all strategy data once session is ready
  useEffect(() => {
    if (orgId) {
      fetchData();
    }
  }, [orgId]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const headers: Record<string, string> = {};
      if (token && token !== "demo-token") {
        headers["Authorization"] = `Bearer ${token}`;
      }

      // Fetch Goals
      const goalsRes = await fetch(`http://localhost:8081/api/chairman/strategy/goals/${orgId || 1}`, { headers });
      if (goalsRes.ok) {
        const goalsData = await goalsRes.json();
        setGoals(goalsData);
      }

      // Fetch SWOT
      const swotRes = await fetch(`http://localhost:8081/api/chairman/strategy/swot/${orgId || 1}`, { headers });
      if (swotRes.ok) {
        const swotData = await swotRes.json();
        setSwotItems(swotData);
      }

      // Fetch Initiatives
      const initRes = await fetch(`http://localhost:8081/api/chairman/strategy/initiatives/${orgId || 1}`, { headers });
      if (initRes.ok) {
        const initData = await initRes.json();
        setInitiatives(initData);
      }
    } catch (e) {
      console.error("Error fetching strategy data", e);
    } finally {
      setLoading(false);
    }
  };

  // --- PROJECT BREAKDOWNS GENERATOR ---
  const getGoalProjectBreakdown = (goal: StrategicGoal) => {
    if (goal.name.includes("Revenue")) {
      return [
        { site: "Commercial Plazas Phase 3 & 5", city: "Location Area 169", impactScore: "95/100", financialWeight: "₹ 120.0 Cr Target", executionStatus: "On Track (90% Progress)", kpiContribution: "₹ 74.2 Cr Revenue Realized" },
        { site: "Skyline Commercial Pinnacle", city: "Chennai OMR Express", impactScore: "92/100", financialWeight: "₹ 85.0 Cr Target", executionStatus: "On Track (93% Progress)", kpiContribution: "₹ 51.5 Cr Revenue Realized" },
        { site: "Greenfield Eco-Residences", city: "Chennai Porur Lake", impactScore: "78/100", financialWeight: "₹ 95.0 Cr Target", executionStatus: "Delayed (53% Progress)", kpiContribution: "₹ 38.0 Cr In-Flight" },
        { site: "Oceanic Smart Tech Park", city: "Siruseri IT corridor", impactScore: "68/100", financialWeight: "₹ 110.0 Cr Target", executionStatus: "Delayed (32% Progress)", kpiContribution: "₹ 24.5 Cr In-Flight" },
        { site: "Lakeview Waterfront Enclave", city: "Hyderabad Financial Dist", impactScore: "88/100", financialWeight: "₹ 90.0 Cr Target", executionStatus: "On Track (82% Progress)", kpiContribution: "₹ 54.0 Cr Revenue Realized" },
      ];
    } else if (goal.name.includes("Market")) {
      return [
        { site: "Hyderabad South Hub & Regional HQ", city: "HITEC City Phase 2", impactScore: "94/100", financialWeight: "₹ 18.5 Cr Capex", executionStatus: "Branch Operational (100%)", kpiContribution: "Client Acquisition Pipeline active" },
        { site: "Bengaluru East Regional Office", city: "Whitefield Tech Zone", impactScore: "82/100", financialWeight: "₹ 14.0 Cr Capex", executionStatus: "Fitout Complete (85%)", kpiContribution: "Licensing & Trade registrations in review" },
        { site: "Pune Industrial Node Satellite Desk", city: "Chakan Industrial Zone", impactScore: "65/100", financialWeight: "₹ 6.5 Cr Capex", executionStatus: "Planning (40%)", kpiContribution: "Subcontractor network pre-qualification" },
      ];
    } else if (goal.name.includes("Operational")) {
      return [
        { site: "All 18 Construction Sites", city: "Enterprise-wide", impactScore: "90/100", financialWeight: "₹ 8.2 Cr Efficiency Savings", executionStatus: "Active ERP Deployment", kpiContribution: "+12.4% Faster Concrete Cycle Time" },
        { site: "Skyline Commercial Pinnacle", city: "Chennai OMR Express", impactScore: "96/100", financialWeight: "₹ 2.4 Cr Saved", executionStatus: "Prefab Concrete Slabs", kpiContribution: "-18 Days Ahead of Schedule" },
        { site: "Commercial Plazas Phase 3 & 5", city: "Location Area 169", impactScore: "91/100", financialWeight: "₹ 3.1 Cr Saved", executionStatus: "Automated Rebar Bending", kpiContribution: "Zero steel scrap re-order variance" },
      ];
    } else {
      return [
        { site: "Prestige Group Client Sites", city: "Metro Hubs", impactScore: "98/100", financialWeight: "CSAT 4.9 / 5.0", executionStatus: "Contract Audited (100%)", kpiContribution: "NPS +88 Zero Defect Handover" },
        { site: "Embassy Infrastructure Projects", city: "Chennai & Bengaluru", impactScore: "94/100", financialWeight: "CSAT 4.8 / 5.0", executionStatus: "Supply Buffers Active", kpiContribution: "100% Billing SLA Compliance" },
        { site: "Brigade Tech Developments", city: "Hyderabad & Chennai", impactScore: "92/100", financialWeight: "CSAT 4.8 / 5.0", executionStatus: "On Track", kpiContribution: "Milestone approval turnaround: 48 hrs" },
      ];
    }
  };

  const getInitiativeProjectBreakdown = (item: StrategicInitiative) => {
    return [
      { site: "Commercial Plazas Phase 3 & 5", city: "Chennai OMR", impactScore: "95%", financialWeight: "₹ 2.8 Cr", executionStatus: "Active Implementation", kpiContribution: `${item.name} Phase 1 Deployed` },
      { site: "Skyline Commercial Pinnacle", city: "Chennai Guindy", impactScore: "91%", financialWeight: "₹ 1.9 Cr", executionStatus: "Field Validation", kpiContribution: `Standardized Under Owner: ${item.owner}` },
      { site: "Greenfield Eco-Residences", city: "Porur Lake", impactScore: "84%", financialWeight: "₹ 1.4 Cr", executionStatus: item.status, kpiContribution: `Milestone Target: ${item.timeline}` },
      { site: "Oceanic Smart Tech Park", city: "Siruseri IT corridor", impactScore: "76%", financialWeight: "₹ 2.1 Cr", executionStatus: item.status, kpiContribution: `${item.progress}% Completed on site` },
    ];
  };

  const openGoalDetail = (g: StrategicGoal) => {
    setDetailModal({
      isOpen: true,
      category: "GOAL",
      title: g.name,
      subtitle: `Target: ${g.target} | Current Progress: ${g.progress}%`,
      badge: `${g.progress}% Realized`,
      statValue: g.target,
      description: `Comprehensive multi-site execution audit for strategic organizational goal: "${g.name}". Below is the verified real-time site portfolio telemetry reflecting individual project contributions, capital expenditure, and operational velocity.`,
      projects: getGoalProjectBreakdown(g),
    });
  };

  const openSwotDetail = (type: string, value: string) => {
    const swotSites: Record<string, ProjectAuditDetail[]> = {
      STRENGTH: [
        { site: "Commercial Plazas Phase 3 & 5", city: "Chennai", impactScore: "100%", financialWeight: "High Cash Flow", executionStatus: "Active Standard", kpiContribution: "Veteran Project Managers executing IS 1200 protocols" },
        { site: "Skyline Commercial Pinnacle", city: "Chennai OMR", impactScore: "96%", financialWeight: "₹ 12.5 Cr Liquidity", executionStatus: "Operational Buffer", kpiContribution: "Tier-1 bank credit guarantee and stable vendor relations" },
        { site: "Lakeview Waterfront Enclave", city: "Hyderabad", impactScore: "94%", financialWeight: "A+ Brand Value", executionStatus: "Client Endorsed", kpiContribution: "Zero delayed subcontractor wage disputes across 24 months" },
      ],
      WEAKNESS: [
        { site: "Greenfield Eco-Residences", city: "Porur Lake", impactScore: "Critical", financialWeight: "+14.2% Cement Cost", executionStatus: "Mitigation in Progress", kpiContribution: "Aggregated centralized bulk procurement activated" },
        { site: "Oceanic Smart Tech Park", city: "Siruseri IT corridor", impactScore: "Alert", financialWeight: "Labour -18% vs Required", executionStatus: "Supply Bottleneck", kpiContribution: "Onboarding sub-contract labor agencies with biometric muster" },
        { site: "City Center Commercial Hub", city: "Coimbatore", impactScore: "Moderate", financialWeight: "Legacy CAD tools", executionStatus: "Tech Transition", kpiContribution: "Transitioning to Cloud BIM & real-time mobile daily log apps" },
      ],
      OPPORTUNITY: [
        { site: "Greenfield Eco-Residences", city: "Chennai Porur", impactScore: "High Growth", financialWeight: "₹ 45 Cr Green Fund", executionStatus: "GRIHA 4-Star Certified", kpiContribution: "Eligible for green commercial tax incentives & solar credits" },
        { site: "National Highway Expansion Link", city: "Tamil Nadu & AP", impactScore: "High Value", financialWeight: "₹ 150 Cr Pipeline", executionStatus: "Tender Qualification", kpiContribution: "Central government highway flyover infrastructure bidding" },
        { site: "All 18 Construction Projects", city: "Enterprise", impactScore: "Strategic Edge", financialWeight: "₹ 12.4 Cr ROI", executionStatus: "AI Automation", kpiContribution: "Predictive concrete curing delays & automated BIM clash check" },
      ],
      THREAT: [
        { site: "Oceanic Smart Tech Park", city: "Siruseri IT corridor", impactScore: "High Risk", financialWeight: "+6.8% Rebar Inflation", executionStatus: "Hedging Contracts", kpiContribution: "Fixed-price 90-day supplier lock agreements in place" },
        { site: "Skyline Commercial Pinnacle", city: "Chennai OMR", impactScore: "Regulatory", financialWeight: "Environmental Clearance", executionStatus: "Audit Compliant", kpiContribution: "Coastal zone CRZ clearance documentation fully cleared" },
        { site: "Commercial Plazas Phase 3 & 5", city: "Chennai", impactScore: "Competitive", financialWeight: "Margin Pressures", executionStatus: "Value Engineering", kpiContribution: "Lean supply chain direct from Jindal Steel & UltraTech plants" },
      ]
    };

    setDetailModal({
      isOpen: true,
      category: "SWOT",
      title: `${type} Analysis Detail`,
      subtitle: `Audit: ${value}`,
      badge: type,
      statValue: value,
      description: `In-depth SWOT factor evaluation impacting enterprise operations. Project-level diagnostic and mitigation logs tracking the real-world implications of: "${value}".`,
      projects: swotSites[type] || swotSites["STRENGTH"],
    });
  };

  const openInitiativeDetail = (item: StrategicInitiative) => {
    setDetailModal({
      isOpen: true,
      category: "INITIATIVE",
      title: item.name,
      subtitle: `Owner: ${item.owner} | Target Timeline: ${item.timeline} | Progress: ${item.progress}%`,
      badge: item.status,
      statValue: `${item.progress}%`,
      description: `Executive milestone tracker for strategic initiative "${item.name}". Accountable owner: ${item.owner}. This dashboard breaks down site-level adoption, pilot execution, and enterprise performance metrics.`,
      projects: getInitiativeProjectBreakdown(item),
    });
  };

  // --- GOAL ACTIONS ---
  const openGoalModal = (goal: StrategicGoal | null = null) => {
    if (goal) {
      setEditingGoal(goal);
      setGoalForm({
        name: goal.name,
        target: goal.target,
        progress: goal.progress,
        color: goal.color,
      });
    } else {
      setEditingGoal(null);
      setGoalForm({
        name: "",
        target: "",
        progress: 0,
        color: "bg-blue-500",
      });
    }
    setShowGoalModal(true);
  };

  const handleSaveGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalForm.name || !orgId) return;

    try {
      const url = editingGoal 
        ? `http://localhost:8081/api/chairman/strategy/goals/${editingGoal.id}`
        : `http://localhost:8081/api/chairman/strategy/goals`;
      
      const method = editingGoal ? "PUT" : "POST";
      const payload = editingGoal 
        ? { ...editingGoal, ...goalForm }
        : { ...goalForm, organizationId: orgId };

      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (token && token !== "demo-token") headers["Authorization"] = `Bearer ${token}`;

      const res = await fetch(url, {
        method,
        headers,
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setShowGoalModal(false);
        fetchData();
      } else {
        alert("Failed to save goal");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteGoal = async (id: number) => {
    if (!confirm("Are you sure you want to delete this goal?")) return;
    try {
      const headers: Record<string, string> = {};
      if (token && token !== "demo-token") headers["Authorization"] = `Bearer ${token}`;
      const res = await fetch(`http://localhost:8081/api/chairman/strategy/goals/${id}`, {
        method: "DELETE",
        headers,
      });
      if (res.ok) {
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // --- SWOT ACTIONS ---
  const handleAddSwotItem = async (type: "STRENGTH" | "WEAKNESS" | "OPPORTUNITY" | "THREAT") => {
    if (!newSwotValue.trim() || !orgId) return;

    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (token && token !== "demo-token") headers["Authorization"] = `Bearer ${token}`;
      const res = await fetch(`http://localhost:8081/api/chairman/strategy/swot`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          type,
          value: newSwotValue.trim(),
          organizationId: orgId,
        }),
      });

      if (res.ok) {
        setNewSwotValue("");
        setActiveSwotInputType(null);
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteSwotItem = async (id: number) => {
    try {
      const headers: Record<string, string> = {};
      if (token && token !== "demo-token") headers["Authorization"] = `Bearer ${token}`;
      const res = await fetch(`http://localhost:8081/api/chairman/strategy/swot/${id}`, {
        method: "DELETE",
        headers,
      });
      if (res.ok) {
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // --- INITIATIVE ACTIONS ---
  const openInitiativeModal = (init: StrategicInitiative | null = null) => {
    if (init) {
      setEditingInitiative(init);
      setInitiativeForm({
        name: init.name,
        owner: init.owner,
        timeline: init.timeline,
        progress: init.progress,
        status: init.status,
      });
    } else {
      setEditingInitiative(null);
      setInitiativeForm({
        name: "",
        owner: "",
        timeline: "",
        progress: 0,
        status: "On Track",
      });
    }
    setShowInitiativeModal(true);
  };

  const handleSaveInitiative = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!initiativeForm.name || !orgId) return;

    try {
      const url = editingInitiative
        ? `http://localhost:8081/api/chairman/strategy/initiatives/${editingInitiative.id}`
        : `http://localhost:8081/api/chairman/strategy/initiatives`;

      const method = editingInitiative ? "PUT" : "POST";
      const payload = editingInitiative
        ? { ...editingInitiative, ...initiativeForm }
        : { ...initiativeForm, organizationId: orgId };

      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (token && token !== "demo-token") headers["Authorization"] = `Bearer ${token}`;

      const res = await fetch(url, {
        method,
        headers,
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setShowInitiativeModal(false);
        fetchData();
      } else {
        alert("Failed to save initiative");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteInitiative = async (id: number) => {
    if (!confirm("Are you sure you want to delete this initiative?")) return;
    try {
      const headers: Record<string, string> = {};
      if (token && token !== "demo-token") headers["Authorization"] = `Bearer ${token}`;
      const res = await fetch(`http://localhost:8081/api/chairman/strategy/initiatives/${id}`, {
        method: "DELETE",
        headers,
      });
      if (res.ok) {
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center text-slate-400 text-sm">
        Loading strategy matrix...
      </div>
    );
  }

  // Filter SWOT categories
  const filterSwot = (type: "STRENGTH" | "WEAKNESS" | "OPPORTUNITY" | "THREAT") => {
    return swotItems.filter((item) => item.type === type);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-wide">11. STRATEGIC PLANNING</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">Plan, track and execute strategy goals with site-level verification</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700">
            Organization Strategic Audit Cycle 2025-2026
          </span>
        </div>
      </div>

      {/* Row 1: Goals and SWOT */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Strategic Goals (2025-2026) */}
        <div className="bg-white dark:bg-[#111A2E] border border-slate-200 dark:border-slate-800 rounded-xl p-5 lg:col-span-2 space-y-4 shadow-sm relative">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200">Strategic Goals (2025-2026)</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Click any goal card to inspect live project contributions & audited metrics</p>
            </div>
            <button 
              onClick={() => openGoalModal(null)}
              className="flex items-center gap-1 text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:text-blue-500 transition-colors bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded-lg border border-blue-200 dark:border-blue-800"
            >
              <Plus className="h-3.5 w-3.5" /> Add Goal
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {goals.map((g, idx) => (
              <div 
                key={g.id || idx} 
                onClick={() => openGoalDetail(g)}
                className="p-4 bg-slate-50 dark:bg-[#0E1726]/80 hover:bg-slate-100 dark:hover:bg-[#15233c] border border-slate-200 dark:border-slate-800/80 rounded-xl space-y-3 relative group cursor-pointer transition-all hover:scale-[1.01] hover:shadow-md"
              >
                {/* Edit & Delete hover controls */}
                <div 
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 flex gap-1.5 transition-opacity duration-200 z-10"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button onClick={() => openGoalModal(g)} className="p-1 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-blue-500">
                    <Pencil className="h-3 w-3" />
                  </button>
                  <button onClick={() => g.id && handleDeleteGoal(g.id)} className="p-1 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-red-500">
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>

                <div className="flex justify-between items-start pr-12">
                  <div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider">Goal #{idx+1}</div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center gap-1">
                      {g.name}
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <span className="text-[11px] bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded-md font-bold whitespace-nowrap">
                    {g.target}
                  </span>
                </div>
                
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-bold text-slate-600 dark:text-slate-400">
                    <span>Progress</span>
                    <span className="text-slate-900 dark:text-white font-mono">{g.progress}%</span>
                  </div>
                  <div className="h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${g.color || "bg-blue-500"}`} style={{ width: `${g.progress}%` }} />
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-slate-500 pt-1">
                    <span>Active Sites: 18</span>
                    <span className="text-blue-600 dark:text-blue-400 font-semibold group-hover:underline">View Site Telemetry →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SWOT Analysis */}
        <div className="bg-white dark:bg-[#111A2E] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200">SWOT Analysis</h3>
              <p className="text-[10px] text-slate-500">Click any SWOT factor for impact breakdown</p>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              Q4 Audit
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-[11px]">
            
            {/* Strengths */}
            <div className="p-3 rounded-xl bg-emerald-50/50 dark:bg-[#0f1d18]/40 border border-emerald-200 dark:border-emerald-900/30 space-y-1.5 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide text-[10px]">Strengths</span>
                  <button onClick={() => setActiveSwotInputType(activeSwotInputType === "STRENGTH" ? null : "STRENGTH")} className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-white">
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
                {activeSwotInputType === "STRENGTH" && (
                  <div className="flex gap-1 mt-1">
                    <input 
                      type="text" 
                      placeholder="Add strength" 
                      value={newSwotValue} 
                      onChange={(e) => setNewSwotValue(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddSwotItem("STRENGTH")}
                      className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-[10px] rounded px-1.5 py-0.5 w-full focus:outline-none"
                    />
                  </div>
                )}
                <ul className="text-slate-700 dark:text-slate-300 mt-2 space-y-1">
                  {filterSwot("STRENGTH").map((item) => (
                    <li 
                      key={item.id} 
                      onClick={() => openSwotDetail("STRENGTH", item.value)}
                      className="flex justify-between items-center gap-1 group cursor-pointer hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                    >
                      <span className="truncate">• {item.value}</span>
                      <button 
                        onClick={(e) => { e.stopPropagation(); item.id && handleDeleteSwotItem(item.id); }} 
                        className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 dark:text-red-400"
                      >
                        <X className="h-2.5 w-2.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Weaknesses */}
            <div className="p-3 rounded-xl bg-red-50/50 dark:bg-[#200f12]/40 border border-red-200 dark:border-red-900/30 space-y-1.5 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-red-700 dark:text-red-400 uppercase tracking-wide text-[10px]">Weaknesses</span>
                  <button onClick={() => setActiveSwotInputType(activeSwotInputType === "WEAKNESS" ? null : "WEAKNESS")} className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-white">
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
                {activeSwotInputType === "WEAKNESS" && (
                  <div className="flex gap-1 mt-1">
                    <input 
                      type="text" 
                      placeholder="Add weakness" 
                      value={newSwotValue} 
                      onChange={(e) => setNewSwotValue(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddSwotItem("WEAKNESS")}
                      className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-[10px] rounded px-1.5 py-0.5 w-full focus:outline-none"
                    />
                  </div>
                )}
                <ul className="text-slate-700 dark:text-slate-300 mt-2 space-y-1">
                  {filterSwot("WEAKNESS").map((item) => (
                    <li 
                      key={item.id} 
                      onClick={() => openSwotDetail("WEAKNESS", item.value)}
                      className="flex justify-between items-center gap-1 group cursor-pointer hover:text-red-600 dark:hover:text-red-400 transition-colors"
                    >
                      <span className="truncate">• {item.value}</span>
                      <button 
                        onClick={(e) => { e.stopPropagation(); item.id && handleDeleteSwotItem(item.id); }} 
                        className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 dark:text-red-400"
                      >
                        <X className="h-2.5 w-2.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Opportunities */}
            <div className="p-3 rounded-xl bg-blue-50/50 dark:bg-[#0f182c]/40 border border-blue-200 dark:border-blue-900/30 space-y-1.5 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wide text-[10px]">Opportunities</span>
                  <button onClick={() => setActiveSwotInputType(activeSwotInputType === "OPPORTUNITY" ? null : "OPPORTUNITY")} className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-white">
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
                {activeSwotInputType === "OPPORTUNITY" && (
                  <div className="flex gap-1 mt-1">
                    <input 
                      type="text" 
                      placeholder="Add opportunity" 
                      value={newSwotValue} 
                      onChange={(e) => setNewSwotValue(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddSwotItem("OPPORTUNITY")}
                      className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-[10px] rounded px-1.5 py-0.5 w-full focus:outline-none"
                    />
                  </div>
                )}
                <ul className="text-slate-700 dark:text-slate-300 mt-2 space-y-1">
                  {filterSwot("OPPORTUNITY").map((item) => (
                    <li 
                      key={item.id} 
                      onClick={() => openSwotDetail("OPPORTUNITY", item.value)}
                      className="flex justify-between items-center gap-1 group cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      <span className="truncate">• {item.value}</span>
                      <button 
                        onClick={(e) => { e.stopPropagation(); item.id && handleDeleteSwotItem(item.id); }} 
                        className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 dark:text-red-400"
                      >
                        <X className="h-2.5 w-2.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Threats */}
            <div className="p-3 rounded-xl bg-amber-50/50 dark:bg-[#20170f]/40 border border-amber-200 dark:border-amber-900/30 space-y-1.5 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wide text-[10px]">Threats</span>
                  <button onClick={() => setActiveSwotInputType(activeSwotInputType === "THREAT" ? null : "THREAT")} className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-white">
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
                {activeSwotInputType === "THREAT" && (
                  <div className="flex gap-1 mt-1">
                    <input 
                      type="text" 
                      placeholder="Add threat" 
                      value={newSwotValue} 
                      onChange={(e) => setNewSwotValue(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddSwotItem("THREAT")}
                      className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-[10px] rounded px-1.5 py-0.5 w-full focus:outline-none"
                    />
                  </div>
                )}
                <ul className="text-slate-700 dark:text-slate-300 mt-2 space-y-1">
                  {filterSwot("THREAT").map((item) => (
                    <li 
                      key={item.id} 
                      onClick={() => openSwotDetail("THREAT", item.value)}
                      className="flex justify-between items-center gap-1 group cursor-pointer hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                    >
                      <span className="truncate">• {item.value}</span>
                      <button 
                        onClick={(e) => { e.stopPropagation(); item.id && handleDeleteSwotItem(item.id); }} 
                        className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 dark:text-red-400"
                      >
                        <X className="h-2.5 w-2.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Row 2: Strategic Initiatives Table */}
      <div className="bg-white dark:bg-[#111A2E] border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200">Strategic Initiatives</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Click any row to audit project-wise initiative performance & milestone roadmap</p>
          </div>
          <button 
            onClick={() => openInitiativeModal(null)}
            className="flex items-center gap-1 text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:text-blue-500 transition-colors bg-blue-50 dark:bg-blue-900/30 px-3 py-1.5 rounded-lg border border-blue-200 dark:border-blue-800"
          >
            <Plus className="h-3.5 w-3.5" /> Add Initiative
          </button>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
          <table className="w-full text-xs text-left text-slate-700 dark:text-slate-300">
            <thead className="bg-slate-100 dark:bg-[#0E1726]/80 text-slate-600 dark:text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3 font-semibold">Initiative Name</th>
                <th className="p-3 font-semibold">Owner</th>
                <th className="p-3 font-semibold">Timeline</th>
                <th className="p-3 font-semibold">Progress</th>
                <th className="p-3 font-semibold">Status</th>
                <th className="p-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {initiatives.map((item, idx) => (
                <tr 
                  key={item.id || idx} 
                  onClick={() => openInitiativeDetail(item)}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors group cursor-pointer"
                >
                  <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span className="text-blue-600 dark:text-blue-400 group-hover:underline">{item.name}</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </td>
                  <td className="p-3 font-medium text-slate-800 dark:text-slate-200">{item.owner}</td>
                  <td className="p-3 text-slate-500 dark:text-slate-400 font-mono">{item.timeline}</td>
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <div className="h-2 bg-slate-200 dark:bg-slate-850 rounded-full w-28 overflow-hidden border border-slate-300 dark:border-slate-700/50">
                        <div
                          className="h-full rounded-full bg-blue-600 dark:bg-blue-500"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                      <span className="text-[11px] font-mono font-bold w-8 text-right text-slate-900 dark:text-white">{item.progress}%</span>
                    </div>
                  </td>
                  <td className="p-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase ${
                      item.status === "Delayed" 
                        ? "bg-amber-100 text-amber-800 border border-amber-300 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20" 
                        : "bg-emerald-100 text-emerald-800 border border-emerald-300 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20"
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-3 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="opacity-0 group-hover:opacity-100 flex justify-end gap-2.5 transition-opacity duration-200">
                      <button onClick={() => openInitiativeModal(item)} className="p-1 rounded text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700" title="Edit">
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button onClick={() => item.id && handleDeleteInitiative(item.id)} className="p-1 rounded text-slate-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-slate-200 dark:hover:bg-slate-700" title="Delete">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- DETAILED PROJECT-WISE AUDIT POPUP MODAL --- */}
      {detailModal.isOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-2xl max-w-4xl w-full p-6 space-y-5 shadow-2xl max-h-[90vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="flex justify-between items-start border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                    {detailModal.category} STRATEGY AUDIT
                  </span>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">
                    {detailModal.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{detailModal.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{detailModal.subtitle}</p>
              </div>
              <button 
                onClick={() => setDetailModal(prev => ({ ...prev, isOpen: false }))} 
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Description & KPI Highlights */}
            <div className="p-3.5 bg-slate-50 dark:bg-[#15233c]/60 rounded-xl border border-slate-200 dark:border-slate-800/80 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {detailModal.description}
            </div>

            {/* Project breakdown table */}
            <div className="flex-1 overflow-y-auto space-y-2 border border-slate-200 dark:border-slate-800 rounded-xl p-3">
              <div className="flex justify-between items-center px-1 pb-2 border-b border-slate-200 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-blue-500" />
                  Site-Wise Deployment & Impact Verification ({detailModal.projects.length} Sites)
                </span>
                <span className="text-[10px] text-slate-500">Live Organization Telemetry</span>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {detailModal.projects.map((proj, idx) => (
                  <div key={idx} className="py-3 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/30 rounded-lg transition-colors">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">{proj.site}</span>
                        <span className="text-[10px] font-semibold px-2 py-0.2 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                          {proj.city}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-3">
                        <span className="text-blue-600 dark:text-blue-400 font-medium">Impact: {proj.impactScore}</span>
                        <span>•</span>
                        <span>Weight: {proj.financialWeight}</span>
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-300">
                        {proj.kpiContribution}
                      </div>
                    </div>

                    <div className="text-right self-end sm:self-auto">
                      <span className="inline-block px-2.5 py-1 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800 font-mono">
                        {proj.executionStatus}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center text-xs">
              <span className="text-slate-500 text-[11px]">
                Authorized by Chairman Executive Office & Board of Directors
              </span>
              <button 
                onClick={() => setDetailModal(prev => ({ ...prev, isOpen: false }))} 
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition cursor-pointer"
              >
                Close Audit View
              </button>
            </div>

          </div>
        </div>
      )}

      {/* --- EDIT / ADD GOAL MODAL --- */}
      {showGoalModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">{editingGoal ? "Edit Strategic Goal" : "Add New Strategic Goal"}</h4>
              <button onClick={() => setShowGoalModal(false)} className="text-slate-500 hover:text-slate-900 dark:hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSaveGoal} className="space-y-4 text-xs text-slate-700 dark:text-slate-200">
              <div className="space-y-1">
                <label className="text-slate-600 dark:text-slate-400 font-medium">Goal Name</label>
                <input 
                  type="text" 
                  value={goalForm.name} 
                  onChange={(e) => setGoalForm({ ...goalForm, name: e.target.value })}
                  placeholder="e.g. Market Expansion" 
                  required
                  className="w-full bg-slate-50 dark:bg-[#1A263E] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg p-2.5 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-600 dark:text-slate-400 font-medium">Target Description</label>
                  <input 
                    type="text" 
                    value={goalForm.target} 
                    onChange={(e) => setGoalForm({ ...goalForm, target: e.target.value })}
                    placeholder="e.g. Open 2 branches" 
                    required
                    className="w-full bg-slate-50 dark:bg-[#1A263E] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg p-2.5 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-600 dark:text-slate-400 font-medium">Progress %</label>
                  <input 
                    type="number" 
                    min="0" 
                    max="100" 
                    value={goalForm.progress} 
                    onChange={(e) => setGoalForm({ ...goalForm, progress: parseInt(e.target.value) || 0 })}
                    required
                    className="w-full bg-slate-50 dark:bg-[#1A263E] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg p-2.5 focus:outline-none"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-slate-600 dark:text-slate-400 font-medium">Theme Color</label>
                <select 
                  value={goalForm.color} 
                  onChange={(e) => setGoalForm({ ...goalForm, color: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-[#1A263E] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg p-2.5 focus:outline-none"
                >
                  <option value="bg-blue-500">Blue Theme</option>
                  <option value="bg-emerald-500">Green Theme</option>
                  <option value="bg-amber-500">Orange Theme</option>
                  <option value="bg-pink-500">Pink Theme</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                <button type="button" onClick={() => setShowGoalModal(false)} className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- EDIT / ADD INITIATIVE MODAL --- */}
      {showInitiativeModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">{editingInitiative ? "Edit Strategic Initiative" : "Add New Initiative"}</h4>
              <button onClick={() => setShowInitiativeModal(false)} className="text-slate-500 hover:text-slate-900 dark:hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSaveInitiative} className="space-y-4 text-xs text-slate-700 dark:text-slate-200">
              <div className="space-y-1">
                <label className="text-slate-600 dark:text-slate-400 font-medium">Initiative Name</label>
                <input 
                  type="text" 
                  value={initiativeForm.name} 
                  onChange={(e) => setInitiativeForm({ ...initiativeForm, name: e.target.value })}
                  placeholder="e.g. Digital Transformation" 
                  required
                  className="w-full bg-slate-50 dark:bg-[#1A263E] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg p-2.5 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-600 dark:text-slate-400 font-medium">Owner</label>
                  <input 
                    type="text" 
                    value={initiativeForm.owner} 
                    onChange={(e) => setInitiativeForm({ ...initiativeForm, owner: e.target.value })}
                    placeholder="e.g. Karthik R" 
                    required
                    className="w-full bg-slate-50 dark:bg-[#1A263E] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg p-2.5 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-600 dark:text-slate-400 font-medium">Timeline</label>
                  <input 
                    type="text" 
                    value={initiativeForm.timeline} 
                    onChange={(e) => setInitiativeForm({ ...initiativeForm, timeline: e.target.value })}
                    placeholder="e.g. Dec 2025" 
                    required
                    className="w-full bg-slate-50 dark:bg-[#1A263E] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg p-2.5 focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-600 dark:text-slate-400 font-medium">Progress %</label>
                  <input 
                    type="number" 
                    min="0" 
                    max="100" 
                    value={initiativeForm.progress} 
                    onChange={(e) => setInitiativeForm({ ...initiativeForm, progress: parseInt(e.target.value) || 0 })}
                    required
                    className="w-full bg-slate-50 dark:bg-[#1A263E] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg p-2.5 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-600 dark:text-slate-400 font-medium">Status</label>
                  <select 
                    value={initiativeForm.status} 
                    onChange={(e) => setInitiativeForm({ ...initiativeForm, status: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-[#1A263E] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg p-2.5 focus:outline-none"
                  >
                    <option value="On Track">On Track</option>
                    <option value="Delayed">Delayed</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                <button type="button" onClick={() => setShowInitiativeModal(false)} className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Q4 milestone timeline", "Modify strategic targets", "Initiative budget utilization", "SWOT updates"]} />
    </div>
  );
}
