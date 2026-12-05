"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import {
  Clock,
  AlertTriangle,
  PlayCircle,
  X,
  CheckCircle2,
  ShieldAlert,
  Calendar,
  DollarSign,
  TrendingUp,
  UserCheck,
  Building,
  RefreshCw,
  PlusCircle,
  Download,
  Send,
  Eye,
  Check,
  FileText,
  Flame,
  ArrowRight
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function DelayManagement() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDossier, setSelectedDossier] = useState<any | null>(null);
  const [selectedLog, setSelectedLog] = useState<any | null>(null);
  const [showLogModal, setShowLogModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState<string | null>(null);

  // New delay risk form state
  const [newRisk, setNewRisk] = useState({
    projectName: "Phoenix Commercial",
    projectId: 15,
    projectCode: "PHX-COMM-01",
    delayRiskPercent: 82,
    primaryCause: "Material Shortage",
    rootCauseDescription: "Aluminium mullions and double-glazed façade panels supply delayed by 14 days from primary vendor.",
    actionRequired: "Expedite Delivery",
    mitigationPlan: "Secondary vendor contract activated with air-freight transport and night shift installation crews.",
    siteLead: "M. Vignesh",
    siteLeadRole: "Senior Site Engineer",
    siteLeadContact: "+91 98401 23465",
    totalBudget: 85.0,
    actualSpent: 78.4,
    delayCostImpact: "₹1.4 Lakhs/day idling overhead",
    plannedProgress: 71,
    actualProgress: 69,
    originalDeadline: "15 Aug 2026",
    forecastDeadline: "29 Aug 2026",
    slippageDays: 14,
    criticalPathImpact: "Zero Float on Building Envelope Closure Milestone",
    projectImage: "https://images.unsplash.com/photo-1541888946425-d0fbb186156f?q=80&w=800"
  });

  const showToast = (msg: string) => {
    setNotificationMsg(msg);
    setTimeout(() => setNotificationMsg(null), 4000);
  };

  const fetchData = () => {
    setLoading(true);
    const s = getSession();
    const orgId = s?.organizationId || 1;
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};

    fetch(`http://localhost:8081/api/construction-manager/delay-management/org/${orgId}`, { headers })
      .then((res) => res.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching delay management:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleExecuteMitigation = async (id: number, project: string) => {
    try {
      const res = await fetch(`http://localhost:8081/api/construction-manager/delay-management/${id}/action`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "Mitigation In Progress" })
      });
      if (res.ok) {
        showToast(`Mitigation recovery workflow triggered for ${project}!`);
        if (selectedLog && selectedLog.id === id) {
          setSelectedLog({ ...selectedLog, mitigationStatus: "Mitigation In Progress" });
        }
        fetchData();
      }
    } catch (e) {
      console.error(e);
      showToast("Error executing mitigation workflow.");
    }
  };

  const handleCreateRiskAlert = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const s = getSession();
    const orgId = s?.organizationId || 1;

    try {
      const res = await fetch("http://localhost:8081/api/construction-manager/delay-management/risk/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newRisk,
          organizationId: orgId,
          delayRiskPercent: Number(newRisk.delayRiskPercent),
          totalBudget: Number(newRisk.totalBudget),
          actualSpent: Number(newRisk.actualSpent),
          plannedProgress: Number(newRisk.plannedProgress),
          actualProgress: Number(newRisk.actualProgress),
          slippageDays: Number(newRisk.slippageDays)
        })
      });
      if (res.ok) {
        showToast(`New delay risk alert registered for ${newRisk.projectName}!`);
        setShowLogModal(false);
        fetchData();
      } else {
        showToast("Error saving delay risk alert to MySQL.");
      }
    } catch (e) {
      console.error(e);
      showToast("Network error submitting delay risk.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading && !data) {
    return (
      <div className="flex h-44 items-center justify-center text-slate-350 text-xs font-semibold">
        <RefreshCw className="h-4 w-4 animate-spin text-amber-500 mr-2" />
        Loading Delay Variance Analytics & Schedule Risk Mitigation from MySQL...
      </div>
    );
  }

  const atRiskCount = data?.projectsAtRisk || "3 Projects";
  const highRisk = data?.highRiskDelays || "2 Sites";
  const mediumRisk = data?.mediumRiskDelays || "1 Site";
  const lowRisk = data?.lowRiskDelays || "0 Sites";

  const delayOverview = data?.delayOverview || [
    { category: "On Track", count: 14 },
    { category: "Delayed", count: 3 },
    { category: "Critical", count: 1 }
  ];

  const delayRiskChartData = [
    { name: "On Track", value: delayOverview.find((d: any) => d.category === "On Track")?.count || 14, color: "#10B981" },
    { name: "Delayed", value: delayOverview.find((d: any) => d.category === "Delayed")?.count || 3, color: "#F59E0B" },
    { name: "Critical", value: delayOverview.find((d: any) => d.category === "Critical")?.count || 1, color: "#EF4444" }
  ];

  const mitigationLogs = data?.mitigationLogs || [
    {
      id: 1,
      project: "Phoenix Commercial",
      code: "PHX-COMM-01",
      risk: "82% Risk",
      riskPercent: 82,
      riskCategory: "High Risk",
      cause: "Material Shortage",
      rootCause: "Custom double-glazed acoustic curtain wall glass panels and anodized aluminium mullions delayed by 14 days from primary Mumbai manufacturing facility.",
      action: "Expedite Delivery",
      mitigationPlan: "Air-freight shipping chartered for initial 48 glazing units. Deployed specialized dual-shift night installation teams to recover 9 critical float days.",
      mitigationStatus: "Action Required",
      lead: "M. Vignesh",
      leadRole: "Senior Site Engineer",
      leadContact: "+91 98401 23465",
      totalBudget: "₹85.0 Cr",
      actualSpent: "₹78.4 Cr",
      delayCostImpact: "₹1.4 Lakhs/day idling overhead",
      plannedProgress: "71%",
      actualProgress: "69%",
      variance: "-2%",
      originalDeadline: "15 Aug 2026",
      forecastDeadline: "29 Aug 2026",
      slippage: "14 Days",
      criticalPath: "Zero Float on Building Envelope Closure Milestone",
      image: "https://images.unsplash.com/photo-1541888946425-d0fbb186156f?q=80&w=800"
    },
    {
      id: 2,
      project: "IT Park Phase - 1",
      code: "ITP-SIR-01",
      risk: "65% Risk",
      riskPercent: 65,
      riskCategory: "High Risk",
      cause: "Design Changes",
      rootCause: "Client and MEP consultant initiated architectural layout modifications on Floors 4 to 6 for specialized tenant server cooling pathways.",
      action: "Client Approval",
      mitigationPlan: "BIM clash detection 3D coordination model resubmitted for expedited single-window client sign-off. Concurrent electrical riser installation permitted.",
      mitigationStatus: "Action Required",
      lead: "N. Raman",
      leadRole: "Project Manager / MEP Lead",
      leadContact: "+91 98401 23454",
      totalBudget: "₹45.0 Cr",
      actualSpent: "₹42.5 Cr",
      delayCostImpact: "₹95,000/day ductwork delay",
      plannedProgress: "77%",
      actualProgress: "75%",
      variance: "-2%",
      originalDeadline: "30 Sep 2026",
      forecastDeadline: "10 Oct 2026",
      slippage: "10 Days",
      criticalPath: "Negative 4-Day Float on High-Voltage Switchgear Energization",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800"
    },
    {
      id: 3,
      project: "Lakeview Villas",
      code: "LKV-ECR-01",
      risk: "45% Risk",
      riskPercent: 45,
      riskCategory: "Medium Risk",
      cause: "Labour Shortage",
      rootCause: "Seasonal harvest migration created an unexpected deficit of 8 skilled carpenters and finish tilers across Villas 12 through 18.",
      action: "Increase Labour",
      mitigationPlan: "Mobilized 8 certified finish carpenters from central talent pool on premium overtime rate. Instituted mechanized tile cutting to boost daily output.",
      mitigationStatus: "Action Required",
      lead: "T. Karthik",
      leadRole: "Senior Site Engineer",
      leadContact: "+91 98401 23468",
      totalBudget: "₹28.0 Cr",
      actualSpent: "₹29.8 Cr",
      delayCostImpact: "₹65,000/day handover delay",
      plannedProgress: "74%",
      actualProgress: "72%",
      variance: "-2%",
      originalDeadline: "15 Jul 2026",
      forecastDeadline: "22 Jul 2026",
      slippage: "7 Days",
      criticalPath: "Critical Path Pathway on Internal Joinery Handover",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {notificationMsg && (
        <div className="fixed top-5 right-5 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-xs border border-emerald-400 animate-in slide-in-from-top duration-200">
          <CheckCircle2 className="h-4 w-4 text-white" />
          <span>{notificationMsg}</span>
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide font-sans">10. DELAY MANAGEMENT</h2>
          <p className="text-xs text-slate-400">
            Identify risk hotspots, critical bottlenecks, materials and labor shortages, and execute mitigation workflows.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="text-xs text-orange-400 font-mono bg-orange-500/10 px-3 py-1 rounded-lg border border-orange-500/20">
            Org: BuildWell Constructions Ltd (Org #1)
          </div>
          <button
            onClick={() => setShowLogModal(true)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-orange-500 hover:bg-orange-400 text-slate-950 font-bold text-xs transition shadow-md shadow-orange-500/20"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            + Log Delay Risk Alert
          </button>
          <button
            onClick={fetchData}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs border border-slate-700 transition"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin text-orange-400" : ""}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* 4 KPI Cards - Clickable to Detailed View */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        {/* Card 1: Projects At Risk */}
        <div
          onClick={() =>
            setSelectedDossier({
              title: "Projects At Schedule Risk Audit",
              metric: atRiskCount,
              subtitle: "Active Sites with Critical Path Bottlenecks",
              detail:
                "Predictive schedule intelligence flagged Phoenix Commercial (82%), IT Park Phase - 1 (65%), and Lakeview Villas (45%) for critical path schedule slippage.",
              signatures: [
                { role: "Project Director", name: "Er. Sivakumar", status: "Mitigation Assigned" },
                { role: "Senior Site Engineer", name: "M. Vignesh", status: "Field Verified" },
                { role: "Planning Engineer", name: "R. Krishnan", status: "Critical Path Recalculated" }
              ],
              breakdown: [
                { label: "Phoenix Commercial (Façade Glazing)", val: "82% Risk" },
                { label: "IT Park Phase - 1 (MEP Cabling)", val: "65% Risk" },
                { label: "Lakeview Villas (Finish Carpentry)", val: "45% Risk" }
              ]
            })
          }
          className="bg-[#111C30] border border-slate-800 hover:border-orange-500/50 rounded-xl p-4 cursor-pointer transition group"
        >
          <div className="text-slate-400">Projects At Risk</div>
          <div className="text-xl font-bold text-white font-mono mt-1">{atRiskCount}</div>
          <div className="text-[10px] text-orange-400 mt-1 flex items-center gap-1">
            <span>Click to Inspect</span>
            <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition" />
          </div>
        </div>

        {/* Card 2: High Risk Delays */}
        <div
          onClick={() =>
            setSelectedDossier({
              title: "High Risk Delay Hotspots (> 60% Variance Risk)",
              metric: highRisk,
              subtitle: "2 Critical Path Slippages Identified",
              detail:
                "Phoenix Commercial (82%) and IT Park Phase 1 (65%) have schedule floats reduced to zero. Structural and MEP fast-track interventions active.",
              signatures: [
                { role: "Senior Site Engineer", name: "M. Vignesh", status: "Fast-Track Airfreight Dispatched" },
                { role: "MEP Engineer Lead", name: "N. Raman", status: "Shop Drawings Escalated" },
                { role: "Procurement Specialist", name: "K. Ramesh", status: "Secondary Vendor PO Released" }
              ],
              breakdown: [
                { label: "Curtain Wall Glazing Delivery (Phoenix)", val: "14 Days Slippage" },
                { label: "Server AHU MEP Sign-off (IT Park)", val: "10 Days Slippage" }
              ]
            })
          }
          className="bg-[#111C30] border border-slate-800 hover:border-rose-500/50 rounded-xl p-4 cursor-pointer transition group"
        >
          <div className="text-slate-400">High Risk Delays</div>
          <div className="text-xl font-bold text-rose-400 font-mono mt-1">{highRisk}</div>
          <div className="text-[10px] text-rose-400 mt-1 flex items-center gap-1">
            <span>Click to Inspect</span>
            <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition" />
          </div>
        </div>

        {/* Card 3: Medium Risk Delays */}
        <div
          onClick={() =>
            setSelectedDossier({
              title: "Medium Risk Delay Hotspots (30% - 60% Risk)",
              metric: mediumRisk,
              subtitle: "1 Site Requiring Labour Buffer Allocation",
              detail:
                "Lakeview Villas finish joinery and tile laying crew requires 8 additional artisans to guarantee contractual handover date without liquidated damages.",
              signatures: [
                { role: "Workforce Manager", name: "A. David", status: "Overtime Crew Mobilized" },
                { role: "Site Engineer", name: "T. Karthik", status: "Tracking Shift Performance" }
              ],
              breakdown: [
                { label: "Lakeview Villas Floor Tiling", val: "45% Risk" },
                { label: "Extra Headcount Dispatched", val: "+8 Skilled Artisans" }
              ]
            })
          }
          className="bg-[#111C30] border border-slate-800 hover:border-amber-500/50 rounded-xl p-4 cursor-pointer transition group"
        >
          <div className="text-slate-400">Medium Risk Delays</div>
          <div className="text-xl font-bold text-amber-400 font-mono mt-1">{mediumRisk}</div>
          <div className="text-[10px] text-amber-400 mt-1 flex items-center gap-1">
            <span>Click to Inspect</span>
            <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition" />
          </div>
        </div>

        {/* Card 4: Low Risk Delays */}
        <div
          onClick={() =>
            setSelectedDossier({
              title: "Low Risk & Schedule Buffer Sites (< 30% Risk)",
              metric: lowRisk,
              subtitle: "0 Sites with Negative Buffer",
              detail:
                "All delay items across the organization are actively managed under pre-emptive recovery plans with zero unresolved negative float.",
              signatures: [
                { role: "Project Director", name: "Er. Sivakumar", status: "Buffer Audited" },
                { role: "Construction Manager", name: "Karthik R.", status: "Verified" }
              ],
              breakdown: [
                { label: "Proactive Float Management", val: "100% Compliant" },
                { label: "Liquidated Damages Exposure", val: "₹0 Incurred" }
              ]
            })
          }
          className="bg-[#111C30] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 cursor-pointer transition group"
        >
          <div className="text-slate-400">Low Risk Delays</div>
          <div className="text-xl font-bold text-emerald-400 font-mono mt-1">{lowRisk}</div>
          <div className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
            <span>Click to Inspect</span>
            <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition" />
          </div>
        </div>
      </div>

      {/* Delay Risk Distribution Donut & Predictive Model */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Delay Risk Overview</h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Distribution across all 18 active sites</p>
          </div>
          <div className="h-44 w-full relative my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={delayRiskChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={65}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {delayRiskChartData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xl font-bold text-white font-mono">18</span>
              <span className="text-[9px] text-slate-400">Sites</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1 text-center text-xs">
            {delayRiskChartData.map((item, idx) => (
              <div key={idx} className="dark-delay-risk-box bg-slate-900/60 p-1.5 rounded-lg border border-slate-800/80">
                <div className="text-[10px] text-slate-400">{item.name}</div>
                <div className="font-bold font-mono text-sm mt-0.5" style={{ color: item.color }}>
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Predictive schedule risk model card */}
        <div className="md:col-span-2 bg-[#111C30] border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-1.5">
                <ShieldAlert className="h-4 w-4 text-orange-400" />
                BuildWell AI Predictive Schedule Risk Model
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Deep neural schedule forecasting analyzed critical path dependencies, material lead times, and weather impact.
              </p>
            </div>
            <span className="px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 border border-orange-500/20 text-[10px] font-mono font-bold">
              AI Confidence: 94.8%
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-3">
            <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[10px] text-slate-400 font-medium">Critical Path Float Buffer</div>
              <div className="text-lg font-bold text-rose-400 font-mono">-14 Days</div>
              <div className="text-[10px] text-slate-400">Phoenix envelope closure zero-float</div>
            </div>

            <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[10px] text-slate-400 font-medium">Overrun Financial Exposure</div>
              <div className="text-lg font-bold text-amber-400 font-mono">₹1.4 L / Day</div>
              <div className="text-[10px] text-slate-400">Equipment idle + site overhead</div>
            </div>

            <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[10px] text-slate-400 font-medium">Mitigation Recovery Potential</div>
              <div className="text-lg font-bold text-emerald-400 font-mono">9 Days Float</div>
              <div className="text-[10px] text-slate-400">Recoverable via dual-shift gangs</div>
            </div>
          </div>

          <div className="dark-delay-risk-box p-3 bg-slate-900/50 rounded-xl border border-slate-800/80 flex items-center justify-between text-xs">
            <span className="text-slate-350">
              AI Recommendation: Approve secondary vendor air-freight PO and deploy 8 additional finish carpenters to save 9 days.
            </span>
            <button
              onClick={() => handleExecuteMitigation(mitigationLogs[0]?.id || 1, "Phoenix Commercial")}
              className="px-3 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-slate-950 font-bold text-xs inline-flex items-center gap-1 transition shadow-md shadow-orange-500/20"
            >
              <PlayCircle className="h-3.5 w-3.5" />
              Auto-Execute Mitigations
            </button>
          </div>
        </div>
      </div>

      {/* Delay Risks & Mitigation Log Table */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Delay Risks & Mitigation Log</h3>
            <p className="text-[11px] text-slate-400">
              Click any risk to review critical path impact, project image, budget, slippage, and trigger recovery action.
            </p>
          </div>
          <span className="text-xs text-slate-400 font-mono">
            {mitigationLogs.length} Active Risk Records in MySQL
          </span>
        </div>

        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-400 border-b border-slate-800">
                <th className="pb-2.5">Project & Code</th>
                <th className="pb-2.5">Construction Image</th>
                <th className="pb-2.5">Delay Risk</th>
                <th className="pb-2.5">Primary Cause</th>
                <th className="pb-2.5">Budget & Cost Impact</th>
                <th className="pb-2.5">Time Slippage</th>
                <th className="pb-2.5">Action Required</th>
                <th className="pb-2.5">Site Lead & Role</th>
                <th className="pb-2.5 text-right">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {mitigationLogs.map((log: any, idx: number) => {
                const isHigh = (log.riskPercent || 80) >= 60;
                return (
                  <tr
                    key={log.id || idx}
                    onClick={() => setSelectedLog(log)}
                    className="hover:bg-slate-800/40 cursor-pointer transition"
                  >
                    <td className="py-3 font-semibold text-white">
                      <div>{log.project}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{log.code || "PRJ-BLD-01"}</div>
                    </td>
                    <td>
                      <div className="h-10 w-16 rounded-lg overflow-hidden border border-slate-700 bg-slate-900">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={log.image || "https://images.unsplash.com/photo-1541888946425-d0fbb186156f?q=80&w=800"}
                          alt={log.project}
                          className="h-full w-full object-cover hover:scale-110 transition duration-300"
                        />
                      </div>
                    </td>
                    <td>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${
                          isHigh
                            ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
                            : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                        }`}
                      >
                        {log.risk}
                      </span>
                    </td>
                    <td className="text-slate-300 font-medium">{log.cause}</td>
                    <td>
                      <div className="font-mono text-white font-semibold">{log.totalBudget || "₹85.0 Cr"}</div>
                      <div className="text-[10px] text-rose-400 font-mono">{log.delayCostImpact || "₹1.4 L/day"}</div>
                    </td>
                    <td>
                      <div className="font-mono text-white font-bold">{log.slippage || "14 Days"}</div>
                      <div className="text-[10px] text-slate-500">To: {log.forecastDeadline || "29 Aug 2026"}</div>
                    </td>
                    <td>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                          log.mitigationStatus === "Mitigation In Progress"
                            ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                            : log.mitigationStatus === "Resolved"
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            : "bg-orange-500/10 text-orange-400 border-orange-500/20"
                        }`}
                      >
                        {log.mitigationStatus || log.action}
                      </span>
                    </td>
                    <td className="text-slate-300">
                      <div className="font-semibold text-white">{log.lead}</div>
                      <div className="text-[10px] text-emerald-400 font-mono">{log.leadRole || "Site Lead"}</div>
                    </td>
                    <td className="text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedLog(log);
                        }}
                        className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] inline-flex items-center gap-1 transition"
                      >
                        <Eye className="h-3 w-3 text-orange-400" />
                        Inspect Details →
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* KPI Dossier Modal (4 Cards) */}
      {selectedDossier && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl max-w-xl w-full p-6 text-xs text-slate-300 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <ShieldAlert className="h-5 w-5 text-orange-400" />
                  {selectedDossier.title}
                </h3>
                <p className="text-slate-400 text-[11px]">{selectedDossier.subtitle}</p>
              </div>
              <button
                onClick={() => setSelectedDossier(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800/60"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-900/80 rounded-xl border border-slate-800">
              <span className="text-slate-400 font-medium">Total At-Risk Metric:</span>
              <span className="text-xl font-bold text-orange-400 font-mono">{selectedDossier.metric}</span>
            </div>

            <p className="text-slate-300 leading-relaxed bg-slate-900/40 p-3 rounded-xl border border-slate-800/60">
              {selectedDossier.detail}
            </p>

            <div>
              <h4 className="text-[11px] font-bold text-slate-200 uppercase tracking-wider mb-2">Project Risk Breakdown</h4>
              <div className="space-y-1.5">
                {selectedDossier.breakdown.map((b: any, i: number) => (
                  <div key={i} className="flex justify-between p-2 rounded-lg bg-slate-800/40 border border-slate-700/50">
                    <span className="text-slate-300">{b.label}</span>
                    <span className="font-bold text-rose-400 font-mono">{b.val}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[11px] font-bold text-slate-200 uppercase tracking-wider mb-2">Connected Role Verifications</h4>
              <div className="space-y-1.5">
                {selectedDossier.signatures.map((s: any, i: number) => (
                  <div key={i} className="flex justify-between p-2 rounded-lg bg-slate-800/60 border border-slate-700/50">
                    <div>
                      <span className="font-semibold text-white">{s.name}</span>
                      <span className="text-slate-400 ml-2">({s.role})</span>
                    </div>
                    <span className="text-emerald-400 font-mono text-[11px]">{s.status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-slate-800">
              <button
                onClick={() => setSelectedDossier(null)}
                className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-white font-medium transition text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Comprehensive Delay & Time Management Detailed Dossier Modal */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl max-w-4xl w-full p-6 text-xs text-slate-300 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Building className="h-5 w-5 text-orange-400" />
                    {selectedLog.project} ({selectedLog.code || "PHX-COMM-01"})
                  </h3>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                      (selectedLog.riskPercent || 80) >= 60
                        ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
                        : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                    }`}
                  >
                    {selectedLog.risk}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                      selectedLog.mitigationStatus === "Mitigation In Progress"
                        ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                        : "bg-orange-500/10 text-orange-400 border-orange-500/20"
                    }`}
                  >
                    {selectedLog.mitigationStatus || "Action Required"}
                  </span>
                </div>
                <p className="text-slate-400 text-[11px] mt-0.5">
                  Primary Cause: <span className="text-white font-semibold">{selectedLog.cause}</span> | Site Lead:{" "}
                  <span className="text-emerald-400 font-medium">{selectedLog.lead}</span> ({selectedLog.leadRole || "Site Engineer"})
                </p>
              </div>
              <button
                onClick={() => setSelectedLog(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800/60"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Banner with Project Construction Image & Progress */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
              <div className="h-36 rounded-lg overflow-hidden border border-slate-700 bg-slate-950 relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedLog.image || "https://images.unsplash.com/photo-1541888946425-d0fbb186156f?q=80&w=800"}
                  alt={selectedLog.project}
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-1.5 left-1.5 bg-black/80 px-2 py-0.5 rounded text-[9px] text-white font-mono">
                  Site Live Status
                </div>
              </div>

              {/* Progress & Milestone */}
              <div className="md:col-span-2 space-y-2 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Actual Completion vs Planned Target</span>
                    <span className="font-mono text-white font-bold">
                      {selectedLog.actualProgress} / {selectedLog.plannedProgress} ({selectedLog.variance})
                    </span>
                  </div>
                  {/* Progress Bar */}
                  <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden mt-1.5 flex">
                    <div
                      className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${parseInt(selectedLog.actualProgress) || 69}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center pt-2 border-t border-slate-800">
                  <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800/80">
                    <div className="text-[10px] text-slate-400">Total Budget</div>
                    <div className="font-bold text-white font-mono text-xs mt-0.5">{selectedLog.totalBudget}</div>
                  </div>
                  <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800/80">
                    <div className="text-[10px] text-slate-400">Actual Spent</div>
                    <div className="font-bold text-white font-mono text-xs mt-0.5">{selectedLog.actualSpent}</div>
                  </div>
                  <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800/80">
                    <div className="text-[10px] text-slate-400">Delay Overrun</div>
                    <div className="font-bold text-rose-400 font-mono text-xs mt-0.5">{selectedLog.delayCostImpact}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Why Delay: Root Cause Analysis */}
            <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800 space-y-2">
              <h4 className="text-xs font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
                <Flame className="h-4 w-4" />
                Why Delay Occurred (In-Depth Root Cause Analysis)
              </h4>
              <p className="text-slate-300 leading-relaxed text-[11px] bg-slate-950/50 p-3 rounded-lg border border-slate-800">
                {selectedLog.rootCause || "Material delivery backlog from tier-1 suppliers causing zero float on installation."}
              </p>
              <div className="flex flex-wrap items-center gap-3 text-[10px] text-slate-400 pt-1">
                <span>
                  Primary Bottleneck: <strong className="text-white">{selectedLog.cause}</strong>
                </span>
                <span>•</span>
                <span>
                  Critical Path Impact: <strong className="text-amber-400">{selectedLog.criticalPath}</strong>
                </span>
              </div>
            </div>

            {/* Time Management & Schedule Slippage Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 space-y-1">
                <div className="text-[10px] text-slate-400 flex items-center gap-1">
                  <Calendar className="h-3 w-3 text-emerald-400" /> Original Contract Deadline
                </div>
                <div className="text-sm font-bold text-white font-mono">{selectedLog.originalDeadline || "15 Aug 2026"}</div>
                <div className="text-[10px] text-slate-500">Contractual Milestone Target</div>
              </div>

              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 space-y-1">
                <div className="text-[10px] text-slate-400 flex items-center gap-1">
                  <Clock className="h-3 w-3 text-rose-400" /> Forecasted Handover Date
                </div>
                <div className="text-sm font-bold text-rose-400 font-mono">{selectedLog.forecastDeadline || "29 Aug 2026"}</div>
                <div className="text-[10px] text-slate-500">Net Schedule Slippage: {selectedLog.slippage || "14 Days"}</div>
              </div>

              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 space-y-1">
                <div className="text-[10px] text-slate-400 flex items-center gap-1">
                  <UserCheck className="h-3 w-3 text-blue-400" /> Site Lead & Contact
                </div>
                <div className="text-sm font-bold text-white">{selectedLog.lead}</div>
                <div className="text-[10px] text-emerald-400 font-mono">{selectedLog.leadContact || "+91 98401 23456"}</div>
              </div>
            </div>

            {/* Proposed Mitigation Plan */}
            <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800 space-y-2">
              <h4 className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 uppercase tracking-wider">
                <CheckCircle2 className="h-4 w-4" />
                Action Required & Recovery Mitigation Plan
              </h4>
              <p className="text-slate-300 leading-relaxed text-[11px] bg-slate-950/50 p-3 rounded-lg border border-slate-800">
                {selectedLog.mitigationPlan || "Expediting shipment and mobilizing overtime workers to recover 9 float days."}
              </p>
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-800">
              <div className="text-[11px] text-slate-400">
                Managed under Org #1 (BuildWell Constructions Ltd) | Status:{" "}
                <span className="text-white font-semibold">{selectedLog.mitigationStatus || "Action Required"}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => alert(`Downloading full Delay Risk Analysis Dossier for ${selectedLog.project}...`)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-200 font-medium inline-flex items-center gap-1.5 transition text-xs border border-slate-700"
                >
                  <Download className="h-3.5 w-3.5 text-blue-400" />
                  Download Audit PDF
                </button>
                {selectedLog.mitigationStatus !== "Mitigation In Progress" && (
                  <button
                    onClick={() => handleExecuteMitigation(selectedLog.id, selectedLog.project)}
                    className="px-3.5 py-1.5 bg-orange-500 hover:bg-orange-400 text-slate-950 font-bold rounded-lg inline-flex items-center gap-1.5 transition text-xs shadow-lg shadow-orange-500/20"
                  >
                    <PlayCircle className="h-3.5 w-3.5" />
                    Execute Mitigation Workflow
                  </button>
                )}
                <button
                  onClick={() => setSelectedLog(null)}
                  className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-white font-medium transition text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* "+ Log New Delay Bottleneck & Risk Alert" Modal */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl max-w-2xl w-full p-6 text-xs text-slate-300 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <PlusCircle className="h-5 w-5 text-orange-400" />
                  Log Delay Bottleneck & Risk Alert to MySQL
                </h3>
                <p className="text-slate-400 text-[11px]">
                  Submit delay reason, budget overrun, schedule slippage, and recovery mitigation plan.
                </p>
              </div>
              <button
                onClick={() => setShowLogModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800/60"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateRiskAlert} className="space-y-4">
              {/* Row 1: Project & Code */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 text-[11px] mb-1 font-medium">Select Project *</label>
                  <select
                    value={newRisk.projectName}
                    onChange={(e) => {
                      const sel = e.target.value;
                      setNewRisk({
                        ...newRisk,
                        projectName: sel,
                        projectCode: sel.substring(0, 3).toUpperCase() + "-COMM-01"
                      });
                    }}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-2 text-xs focus:outline-none focus:border-orange-500"
                  >
                    <option value="Phoenix Commercial">Phoenix Commercial</option>
                    <option value="IT Park Phase - 1">IT Park Phase - 1</option>
                    <option value="Lakeview Villas">Lakeview Villas</option>
                    <option value="Oceanic Smart Tech Park">Oceanic Smart Tech Park</option>
                    <option value="Greenfield Eco-Residences">Greenfield Eco-Residences</option>
                    <option value="Metro Station Viaduct Phase 2">Metro Station Viaduct Phase 2</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 text-[11px] mb-1 font-medium">Delay Risk Probability (%) *</label>
                  <input
                    type="number"
                    value={newRisk.delayRiskPercent}
                    onChange={(e) => setNewRisk({ ...newRisk, delayRiskPercent: Number(e.target.value) })}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-2 text-xs font-mono font-bold focus:outline-none focus:border-orange-500"
                    required
                  />
                </div>
              </div>

              {/* Row 2: Primary Cause & Action Required */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 text-[11px] mb-1 font-medium">Primary Delay Cause *</label>
                  <select
                    value={newRisk.primaryCause}
                    onChange={(e) => setNewRisk({ ...newRisk, primaryCause: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-2 text-xs focus:outline-none focus:border-orange-500"
                  >
                    <option value="Material Shortage">Material Shortage</option>
                    <option value="Design Changes">Design Changes</option>
                    <option value="Labour Shortage">Labour Shortage</option>
                    <option value="Equipment Breakdown">Equipment Breakdown</option>
                    <option value="Regulatory Clearance">Regulatory Clearance</option>
                    <option value="Adverse Weather">Adverse Weather</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 text-[11px] mb-1 font-medium">Immediate Action Required *</label>
                  <input
                    type="text"
                    value={newRisk.actionRequired}
                    onChange={(e) => setNewRisk({ ...newRisk, actionRequired: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-2 text-xs focus:outline-none focus:border-orange-500"
                    required
                  />
                </div>
              </div>

              {/* Row 3: Why Delay: Root Cause Description */}
              <div>
                <label className="block text-slate-400 text-[11px] mb-1 font-medium">Why Delay Occurred (Root Cause Analysis) *</label>
                <textarea
                  rows={2}
                  value={newRisk.rootCauseDescription}
                  onChange={(e) => setNewRisk({ ...newRisk, rootCauseDescription: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-2 text-xs focus:outline-none focus:border-orange-500"
                  required
                />
              </div>

              {/* Row 4: Budget & Cost Management */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                <div>
                  <label className="block text-slate-400 text-[10px] mb-1">Total Budget (₹ Cr)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={newRisk.totalBudget}
                    onChange={(e) => setNewRisk({ ...newRisk, totalBudget: Number(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg p-1.5 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-[10px] mb-1">Actual Spent (₹ Cr)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={newRisk.actualSpent}
                    onChange={(e) => setNewRisk({ ...newRisk, actualSpent: Number(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg p-1.5 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-[10px] mb-1">Delay Cost Impact / Day</label>
                  <input
                    type="text"
                    value={newRisk.delayCostImpact}
                    onChange={(e) => setNewRisk({ ...newRisk, delayCostImpact: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg p-1.5 text-xs font-mono"
                  />
                </div>
              </div>

              {/* Row 5: Time Management & Slippage */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                <div>
                  <label className="block text-slate-400 text-[10px] mb-1">Original Deadline</label>
                  <input
                    type="text"
                    value={newRisk.originalDeadline}
                    onChange={(e) => setNewRisk({ ...newRisk, originalDeadline: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg p-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-[10px] mb-1">Forecasted Delayed Date</label>
                  <input
                    type="text"
                    value={newRisk.forecastDeadline}
                    onChange={(e) => setNewRisk({ ...newRisk, forecastDeadline: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg p-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-[10px] mb-1">Slippage (Days)</label>
                  <input
                    type="number"
                    value={newRisk.slippageDays}
                    onChange={(e) => setNewRisk({ ...newRisk, slippageDays: Number(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg p-1.5 text-xs font-mono font-bold"
                  />
                </div>
              </div>

              {/* Row 6: Mitigation Plan & Site Lead */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 text-[11px] mb-1 font-medium">Proposed Mitigation Recovery Plan</label>
                  <textarea
                    rows={2}
                    value={newRisk.mitigationPlan}
                    onChange={(e) => setNewRisk({ ...newRisk, mitigationPlan: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-2 text-xs focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div className="space-y-2">
                  <div>
                    <label className="block text-slate-400 text-[10px] mb-1">Site Lead Name & Role</label>
                    <input
                      type="text"
                      value={newRisk.siteLead}
                      onChange={(e) => setNewRisk({ ...newRisk, siteLead: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-[10px] mb-1">Project Construction Image URL</label>
                    <input
                      type="text"
                      value={newRisk.projectImage}
                      onChange={(e) => setNewRisk({ ...newRisk, projectImage: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-1.5 text-xs font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowLogModal(false)}
                  className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 font-medium transition text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-1.5 bg-orange-500 hover:bg-orange-400 text-slate-950 font-bold rounded-lg transition text-xs flex items-center gap-1.5 shadow-lg shadow-orange-500/20 disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  {submitting ? "Saving to MySQL..." : "Save Delay Risk Alert"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* AI Assistant Command Bar */}
      <AIAssistantBar
        suggestions={[
          "Auto-resolve material shortage for Phoenix Commercial",
          "Send expedite notice to client for IT Park MEP drawings",
          "Deploy 8 finish carpenters to Lakeview Villas",
          "Export complete schedule delay impact audit report"
        ]}
      />
    </div>
  );
}
