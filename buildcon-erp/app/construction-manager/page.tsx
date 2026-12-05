"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import {
  TrendingUp, Award, Clock, Users, ShieldCheck, FileCheck, HelpCircle,
  PlusCircle, AlertTriangle, Package, HardDrive, RefreshCw, X,
  CheckCircle2, AlertCircle, Info, Calendar, ExternalLink, ChevronRight,
  Filter, Search, Wrench, Hammer, Eye, Download, Send, Check, ClipboardList
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import { getSession } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function ConstructionManagerDashboard() {
  const router = useRouter();

  // Dynamic state loaded from backend
  const [loading, setLoading] = useState(true);
  const [profileName, setProfileName] = useState("Karthik R.");
  const [dashboardData, setDashboardData] = useState<any>(null);

  // Top KPI Card metrics
  const [activeProjects, setActiveProjects] = useState("18");
  const [onTimeProjects, setOnTimeProjects] = useState("0");
  const [delayedProjects, setDelayedProjects] = useState("18");
  const [workforceOnsite, setWorkforceOnsite] = useState("132");
  const [safetyScore, setSafetyScore] = useState("96%");
  const [qcPassRate, setQcPassRate] = useState("75%");

  // Sections data
  const [projects, setProjects] = useState<any[]>([]);
  const [liveSites, setLiveSites] = useState<any[]>([]);
  const [labourList, setLabourList] = useState<any[]>([]);
  const [materialList, setMaterialList] = useState<any[]>([]);
  const [equipmentFleet, setEquipmentFleet] = useState<any>({ units: [], totalUnits: 140 });
  const [qcData, setQcData] = useState<any>({ inspections: 5, passed: 3, failed: 1, pending: 1, passRate: "75%", logs: [] });
  const [safetyData, setSafetyData] = useState<any>({ toolboxTalks: "100%", ppeCompliance: "96%", nearMiss: 4, majorIncidents: 0, safetyScore: "96%", logs: [] });
  const [dailyReports, setDailyReports] = useState<any>({ submitted: 20, submittedPct: "71%", pending: 6, pendingPct: "21%", overdue: 2, overduePct: "7%", total: 28 });
  const [pendingIndents, setPendingIndents] = useState<any[]>([]);
  const [updatingIndentId, setUpdatingIndentId] = useState<string | null>(null);

  // Selected project modal
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  // Detailed View Modal states for EVERY card / feature
  const [selectedKpiDossier, setSelectedKpiDossier] = useState<any | null>(null);
  const [isProjectsModalOpen, setIsProjectsModalOpen] = useState(false);
  const [projectsFilter, setProjectsFilter] = useState<"all" | "critical" | "behind">("all");
  const [isSiteModalOpen, setIsSiteModalOpen] = useState(false);
  const [selectedSite, setSelectedSite] = useState<any | null>(null);
  const [isLabourModalOpen, setIsLabourModalOpen] = useState(false);
  const [isMaterialModalOpen, setIsMaterialModalOpen] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState<any | null>(null);
  const [isEquipmentModalOpen, setIsEquipmentModalOpen] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState<any | null>(null);
  const [isQcModalOpen, setIsQcModalOpen] = useState(false);
  const [isSafetyModalOpen, setIsSafetyModalOpen] = useState(false);
  const [isReportsModalOpen, setIsReportsModalOpen] = useState(false);

  // Quick Action form modals
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [isMaterialReqModalOpen, setIsMaterialReqModalOpen] = useState(false);
  const [isAssignLabourModalOpen, setIsAssignLabourModalOpen] = useState(false);
  const [isScheduleMeetingModalOpen, setIsScheduleMeetingModalOpen] = useState(false);
  const [isCreateWorkOrderModalOpen, setIsCreateWorkOrderModalOpen] = useState(false);

  // Form states
  const [formProjectId, setFormProjectId] = useState("1");
  const [formZone, setFormZone] = useState("");
  const [formActivity, setFormActivity] = useState("");
  const [formWorkforce, setFormWorkforce] = useState("25");
  const [formStatus, setFormStatus] = useState("In Progress");
  const [formRemarks, setFormRemarks] = useState("");

  // Toast / notification state
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const loadDashboardData = async () => {
    const s = getSession();
    const orgId = s?.organizationId || 1;
    const token = localStorage.getItem("buildcon_token");
    const headers: Record<string, string> = token ? { "Authorization": `Bearer ${token}` } : {};

    try {
      // 1. Fetch CM Dashboard User profile & configurations
      const configRes = await fetch(`http://localhost:8081/api/construction-manager/dashboard/org/${orgId}`, { headers });
      if (configRes.ok) {
        const conf = await configRes.json();
        setProfileName(conf.profileName || s?.name || "Karthik R.");
      }

      // 2. Fetch full dynamic dashboard statistics from ConstructionManagerController
      const statsRes = await fetch(`http://localhost:8081/api/construction-manager/dashboard-stats/org/${orgId}`, { headers });
      if (statsRes.ok) {
        const d = await statsRes.json();
        setDashboardData(d);

        // Map KPI state cards
        if (d.kpis) {
          setActiveProjects(String(d.kpis.activeProjects?.value ?? 18));
          setOnTimeProjects(String(d.kpis.onTimeProjects?.value ?? 0));
          setDelayedProjects(String(d.kpis.delayedProjects?.value ?? 18));
          setWorkforceOnsite(String(d.kpis.workforceOnsite?.value ?? 132));
          setSafetyScore(String(d.kpis.safetyScore?.value ?? "96%"));
          setQcPassRate(String(d.kpis.qcPassRate?.value ?? "75%"));
        }

        // Map Section collections
        if (d.projectsProgress) setProjects(d.projectsProgress);
        if (d.liveSites) setLiveSites(d.liveSites);
        if (d.labourProductivity) setLabourList(d.labourProductivity);
        if (d.materialTracking) setMaterialList(d.materialTracking);
        if (d.equipmentFleet) setEquipmentFleet(d.equipmentFleet);
        if (d.qualityControl) setQcData(d.qualityControl);
        if (d.safetyCenter) setSafetyData(d.safetyCenter);
        if (d.dailySiteReports) setDailyReports(d.dailySiteReports);
        if (d.pendingIndents) setPendingIndents(d.pendingIndents);
      }
    } catch (err) {
      console.error("Error loading Construction Manager dashboard:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  // Quick Action form submission
  const handleQuickActionSubmit = async (e: React.FormEvent, actionType: string) => {
    e.preventDefault();
    const s = getSession();
    const orgId = s?.organizationId || 1;
    const token = localStorage.getItem("buildcon_token");

    try {
      const res = await fetch("http://localhost:8081/api/construction-manager/quick-action", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { "Authorization": `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          actionType,
          organizationId: orgId,
          projectId: formProjectId,
          zone: formZone,
          activity: formActivity,
          workforce: formWorkforce,
          status: formStatus,
          remarks: formRemarks,
          submittedBy: profileName,
          timestamp: new Date().toISOString()
        })
      });

      if (res.ok) {
        showToast(`${actionType} recorded successfully in MySQL database!`);
        setIsReportModalOpen(false);
        setIsIssueModalOpen(false);
        setIsMaterialReqModalOpen(false);
        setIsAssignLabourModalOpen(false);
        setIsScheduleMeetingModalOpen(false);
        setIsCreateWorkOrderModalOpen(false);
        setFormActivity("");
        setFormZone("");
        setFormRemarks("");
        loadDashboardData();
      } else {
        showToast(`Failed to record ${actionType}`, "error");
      }
    } catch (err) {
      console.error(err);
      showToast("Network error submitting quick action", "error");
    }
  };

  // Indent approve / reject action
  const handleIndentAction = async (indentId: string, action: "APPROVED" | "REJECTED") => {
    setUpdatingIndentId(indentId);
    const s = getSession();
    const orgId = s?.organizationId || 1;
    const token = localStorage.getItem("buildcon_token");

    try {
      const res = await fetch(`http://localhost:8081/api/construction-manager/indents/${indentId}/action?orgId=${orgId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { "Authorization": `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ action, remarks: `Actioned by CM ${profileName}` })
      });

      if (res.ok) {
        setPendingIndents(prev =>
          prev.map(item => item.id === indentId ? { ...item, status: action === "APPROVED" ? "Approved by CM (Released)" : "Rejected by CM" } : item)
        );
        showToast(`Indent ${indentId} ${action.toLowerCase()} successfully!`);
      } else {
        showToast(`Failed to update indent ${indentId}`, "error");
      }
    } catch (err) {
      console.error(err);
      showToast("Network error updating indent", "error");
    } finally {
      setUpdatingIndentId(null);
    }
  };

  // Equipment chart data
  const equipmentChartData = [
    { name: "Operational", value: 122, color: "#10B981" },
    { name: "Maintenance", value: 12, color: "#F59E0B" },
    { name: "Standby / Idle", value: 6, color: "#3B82F6" },
  ];

  // Daily reports chart data
  const reportChartData = [
    { name: "Submitted", value: dailyReports.submitted || 20, color: "#10B981" },
    { name: "Pending", value: dailyReports.pending || 6, color: "#F59E0B" },
    { name: "Overdue", value: dailyReports.overdue || 2, color: "#EF4444" },
  ];

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center text-slate-300 text-sm font-semibold">
        <RefreshCw className="w-5 h-5 animate-spin mr-2 text-amber-400" />
        Connecting to Site Telemetry & MySQL Portfolios...
      </div>
    );
  }

  // Filtered projects
  const filteredProjects = projects.filter(p => {
    if (projectsFilter === "critical") return p.isCritical || (p.status && p.status.includes("Critical"));
    if (projectsFilter === "behind") return p.status && p.status.includes("Behind");
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="dark-welcome-banner flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-[#111C30] to-[#0d1526] p-5 rounded-2xl border border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide font-sans flex items-center gap-2">
            CONSTRUCTION MANAGER DASHBOARD
            <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 text-[10px] font-mono border border-amber-500/20">
              BuildWell Constructions Ltd
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Welcome, <strong className="text-amber-400 font-semibold">{profileName}</strong> — track site status, workforce logistics, material consumption, and equipment status.
          </p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-center">
          <button
            onClick={() => loadDashboardData()}
            className="px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700/60 text-xs flex items-center gap-1.5 transition cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh Telemetry
          </button>
        </div>
      </div>

      {/* Top 6 KPI Cards Row - ALL CLICKABLE TO DETAILED DOSSIER MODAL */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {/* Card 1: Active Projects */}
        <div
          onClick={() => setSelectedKpiDossier({
            title: "Active Construction Portfolios",
            metric: activeProjects,
            subtitle: "18 Active Projects Deployed",
            change: "↑ 12.5% vs Last Month",
            isPositive: true,
            icon: TrendingUp,
            roleSignatures: [
              { role: "Senior Site Engineer", name: "Er. Rajesh V.", status: "Verified Active Sites" },
              { role: "Project Director", name: "Er. Sivakumar", status: "Approved Portfolio Allocation" }
            ],
            breakdown: [
              { label: "Commercial Developments", value: "6 Sites", detail: "IT Parks, Shopping Plazas, Logistics" },
              { label: "Residential Enclaves", value: "7 Sites", detail: "High-Rise Towers, Eco-Villas, Apartments" },
              { label: "Infrastructure Projects", value: "5 Sites", detail: "Metro Demolition, Viaducts, Bridge Piers" }
            ],
            notes: "All 18 projects are actively manned by on-site project management teams across Chennai, Bangalore, and Kochi."
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-amber-500/50 rounded-xl p-3.5 flex flex-col justify-between transition-all duration-200 cursor-pointer group hover:shadow-lg hover:shadow-amber-500/10"
        >
          <div className="flex justify-between items-start">
            <span className="text-[11px] text-slate-400 font-medium group-hover:text-amber-300 transition">Active Projects</span>
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:bg-amber-500/20 group-hover:text-amber-300 transition">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-white font-mono group-hover:text-amber-400 transition">{activeProjects}</div>
            <div className="text-[10px] font-semibold text-emerald-400 mt-0.5">↑ 12.5% vs Last Month</div>
            <span className="text-[9px] text-slate-500 group-hover:text-amber-400/80 transition flex items-center gap-0.5 mt-1 font-mono">
              Inspect Dossier →
            </span>
          </div>
        </div>

        {/* Card 2: On-Time Projects */}
        <div
          onClick={() => setSelectedKpiDossier({
            title: "On-Time Schedule Adherence Audit",
            metric: onTimeProjects,
            subtitle: "0 Projects at 0% Schedule Lag",
            change: "↓ 100% vs Last Month",
            isPositive: false,
            icon: Award,
            roleSignatures: [
              { role: "Senior Site Engineer", name: "Er. Rajesh V.", status: "Delay Variance Logged" },
              { role: "Workforce Manager", name: "A. David", status: "Manpower Reallocation Triggered" }
            ],
            breakdown: [
              { label: "Minor Schedule Variance (-2% to -5%)", value: "13 Projects", detail: "Finishing & MEP delay buffer" },
              { label: "Critical Schedule Variance (-10% to -15%)", value: "5 Projects", detail: "Monsoon & foundation hold-ups" },
              { label: "Zero-Variance Targets", value: "0 Projects", detail: "Requires site overtime clearance" }
            ],
            notes: "Rainfall across South India during early November delayed foundation excavation cycles by 8 to 14 calendar days."
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-amber-500/50 rounded-xl p-3.5 flex flex-col justify-between transition-all duration-200 cursor-pointer group hover:shadow-lg hover:shadow-amber-500/10"
        >
          <div className="flex justify-between items-start">
            <span className="text-[11px] text-slate-400 font-medium group-hover:text-amber-300 transition">On-Time Projects</span>
            <div className="p-1.5 rounded-lg bg-slate-800 text-slate-400 group-hover:bg-amber-500/20 group-hover:text-amber-300 transition">
              <Award className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-white font-mono group-hover:text-amber-400 transition">{onTimeProjects}</div>
            <div className="text-[10px] font-semibold text-rose-400 mt-0.5">↓ 100% vs Last Month</div>
            <span className="text-[9px] text-slate-500 group-hover:text-amber-400/80 transition flex items-center gap-0.5 mt-1 font-mono">
              Inspect Dossier →
            </span>
          </div>
        </div>

        {/* Card 3: Delayed Projects */}
        <div
          onClick={() => setSelectedKpiDossier({
            title: "Delayed Projects & Schedule Variance Register",
            metric: delayedProjects,
            subtitle: "18 Projects Currently Lagging Target Milestone",
            change: "↑ 350% vs Last Month",
            isPositive: false,
            icon: Clock,
            roleSignatures: [
              { role: "Project Director", name: "Er. Sivakumar", status: "Recovery Schedule Required" },
              { role: "Senior Site Engineer", name: "Er. Rajesh V.", status: "Fast-Track Concreting Proposed" }
            ],
            breakdown: [
              { label: "Greenfield Eco-Residences", value: "Critical (-15%)", detail: "Basement waterproofing rework" },
              { label: "Oceanic Smart Tech Park", value: "Critical (-15%)", detail: "Piling rig hydraulic breakdown" },
              { label: "Metro Station Viaduct Phase 2", value: "Critical (-15%)", detail: "Traffic diversion clearance pending" },
              { label: "Lakeview Waterfront Enclave", value: "Critical (-15%)", detail: "Groundwater dewatering pumping" },
              { label: "Apex Health Sciences Hospital", value: "Critical (-10%)", detail: "Rock blasting permission awaited" }
            ],
            notes: "Catch-up plans include deploying double-shift casting gangs and expediting batching plant cycles."
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-amber-500/50 rounded-xl p-3.5 flex flex-col justify-between transition-all duration-200 cursor-pointer group hover:shadow-lg hover:shadow-amber-500/10"
        >
          <div className="flex justify-between items-start">
            <span className="text-[11px] text-slate-400 font-medium group-hover:text-amber-300 transition">Delayed Projects</span>
            <div className="p-1.5 rounded-lg bg-orange-500/10 text-orange-400 group-hover:bg-amber-500/20 group-hover:text-amber-300 transition">
              <Clock className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-white font-mono group-hover:text-amber-400 transition">{delayedProjects}</div>
            <div className="text-[10px] font-semibold text-orange-400 mt-0.5">↑ 350% vs Last Month</div>
            <span className="text-[9px] text-slate-500 group-hover:text-amber-400/80 transition flex items-center gap-0.5 mt-1 font-mono">
              Inspect Dossier →
            </span>
          </div>
        </div>

        {/* Card 4: Workforce On-Site */}
        <div
          onClick={() => setSelectedKpiDossier({
            title: "Workforce Logistics & Muster Roll",
            metric: workforceOnsite,
            subtitle: "132 Tradesmen Active Across Sites",
            change: "↑ 23.4% vs Last Month",
            isPositive: true,
            icon: Users,
            roleSignatures: [
              { role: "Workforce Manager", name: "A. David", status: "Biometric Muster Verified" },
              { role: "Safety In-Charge", name: "S. Murugan", status: "Site Inductions Completed" }
            ],
            breakdown: [
              { label: "Masonry & Bricklaying", value: "42 Tradesmen", detail: "Lead: A. David (Workforce Mgr)" },
              { label: "Concrete & RMC Placement", value: "35 Tradesmen", detail: "Lead: Er. Rajesh V. (SSE)" },
              { label: "Plastering & Rendering", value: "28 Tradesmen", detail: "Lead: P. Selvam (Supervisor)" },
              { label: "MEP Electrical / Plumbing", value: "15 Tradesmen", detail: "Lead: K. Murugesan (MEP)" },
              { label: "Carpentry & Finishing", value: "12 Tradesmen", detail: "Lead: S. Arun (Site Eng)" }
            ],
            notes: "Biometric muster rolls logged at 07:30 AM today. 100% verified against insurance and ESI/PF registration."
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-amber-500/50 rounded-xl p-3.5 flex flex-col justify-between transition-all duration-200 cursor-pointer group hover:shadow-lg hover:shadow-amber-500/10"
        >
          <div className="flex justify-between items-start">
            <span className="text-[11px] text-slate-400 font-medium group-hover:text-amber-300 transition">Workforce On-Site</span>
            <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-amber-500/20 group-hover:text-amber-300 transition">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-white font-mono group-hover:text-amber-400 transition">{workforceOnsite}</div>
            <div className="text-[10px] font-semibold text-emerald-400 mt-0.5">↑ 23.4% vs Last Month</div>
            <span className="text-[9px] text-slate-500 group-hover:text-amber-400/80 transition flex items-center gap-0.5 mt-1 font-mono">
              Inspect Dossier →
            </span>
          </div>
        </div>

        {/* Card 5: Safety Score */}
        <div
          onClick={() => setSelectedKpiDossier({
            title: "HSE Safety Audit & Compliance Certification",
            metric: safetyScore,
            subtitle: "Corporate Safety Rating (BuildWell Index)",
            change: "↑ 2% vs Last Month",
            isPositive: true,
            icon: ShieldCheck,
            roleSignatures: [
              { role: "Safety In-Charge", name: "S. Murugan", status: "Safety Protocol Certified" },
              { role: "Safety Inspector", name: "P. Vignesh", status: "Harness Tags Cleared" }
            ],
            breakdown: [
              { label: "Daily Toolbox Safety Talks", value: "100%", detail: "All 18 site shifts conducted morning briefs" },
              { label: "PPE Compliance Index", value: "96%", detail: "4 minor warnings issued for goggles/gloves" },
              { label: "Near-Miss Incidents", value: "4 Reported", detail: "Scaffolding toe-board re-fixed immediately" },
              { label: "Lost-Time Injuries (LTI)", value: "0 Incidents", detail: "1,240,000 Safe Work Hours achieved" }
            ],
            notes: "Zero reportable injuries across all active BuildWell project parcels during the current calendar month."
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-amber-500/50 rounded-xl p-3.5 flex flex-col justify-between transition-all duration-200 cursor-pointer group hover:shadow-lg hover:shadow-amber-500/10"
        >
          <div className="flex justify-between items-start">
            <span className="text-[11px] text-slate-400 font-medium group-hover:text-amber-300 transition">Safety Score</span>
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:bg-amber-500/20 group-hover:text-amber-300 transition">
              <ShieldCheck className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-white font-mono group-hover:text-amber-400 transition">{safetyScore}</div>
            <div className="text-[10px] font-semibold text-emerald-400 mt-0.5">↑ 2% vs Last Month</div>
            <span className="text-[9px] text-slate-500 group-hover:text-amber-400/80 transition flex items-center gap-0.5 mt-1 font-mono">
              Inspect Dossier →
            </span>
          </div>
        </div>

        {/* Card 6: QC Pass Rate */}
        <div
          onClick={() => setSelectedKpiDossier({
            title: "QA/QC Structural Testing & Cube Strength Pass Rate",
            metric: qcPassRate,
            subtitle: "3 Passed / 1 Failed / 1 Pending",
            change: "↓ 22% vs Last Month",
            isPositive: false,
            icon: FileCheck,
            roleSignatures: [
              { role: "QA/QC Lead Engineer", name: "Er. K. Suresh", status: "Cube Compression Lab Certified" },
              { role: "Senior Site Engineer", name: "Er. Rajesh V.", status: "Rectification Plan Issued" }
            ],
            breakdown: [
              { label: "CT-801: Shear Wall SW-03", value: "32.4 N/mm² (Pass)", detail: "Skyvilla Guesthouse • M30 mix" },
              { label: "CT-802: Column C-12 Level 3", value: "34.1 N/mm² (Pass)", detail: "Skyline Residences • M30 mix" },
              { label: "CT-803: Raft Slab Pour 4", value: "29.8 N/mm² (Pass)", detail: "Greenfield Apartments • M25 mix" },
              { label: "CT-804: Retaining Wall Grid B", value: "22.1 N/mm² (Fail)", detail: "Oceanic Tech Park • 30 N/mm² req." },
              { label: "CT-805: Podium Beam PB-08", value: "Pending (14-Day)", detail: "Phoenix Commercial • Curing active" }
            ],
            notes: "Retaining Wall Grid B failed 28-day target. Core-drilling test commissioned to determine micro-concrete grouting schedule."
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-amber-500/50 rounded-xl p-3.5 flex flex-col justify-between transition-all duration-200 cursor-pointer group hover:shadow-lg hover:shadow-amber-500/10"
        >
          <div className="flex justify-between items-start">
            <span className="text-[11px] text-slate-400 font-medium group-hover:text-amber-300 transition">QC Pass Rate</span>
            <div className="p-1.5 rounded-lg bg-orange-500/10 text-orange-400 group-hover:bg-amber-500/20 group-hover:text-amber-300 transition">
              <FileCheck className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-white font-mono group-hover:text-amber-400 transition">{qcPassRate}</div>
            <div className="text-[10px] font-semibold text-rose-400 mt-0.5">↓ 22% vs Last Month</div>
            <span className="text-[9px] text-slate-500 group-hover:text-amber-400/80 transition flex items-center gap-0.5 mt-1 font-mono">
              Inspect Dossier →
            </span>
          </div>
        </div>
      </div>

      {/* Row 1: Project Progress Overview, Site Monitoring Live, Labour Productivity */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Widget 1: Project Progress Overview */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-amber-400" />
                  Project Progress Overview
                </h3>
                <span className="text-[10px] text-slate-400">18 Active Projects Monitored</span>
              </div>
              <button
                onClick={() => setIsProjectsModalOpen(true)}
                className="text-[10px] text-amber-400 hover:text-amber-300 font-semibold cursor-pointer underline flex items-center gap-0.5"
              >
                View All Projects →
              </button>
            </div>

            <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
              {projects.map((p) => {
                const isCritical = p.isCritical || (p.status && p.status.includes("Critical"));
                return (
                  <div
                    key={p.id}
                    onClick={() => setSelectedProject(p)}
                    className="p-2.5 rounded-lg bg-[#0e1628] border border-slate-800/80 hover:border-amber-500/40 hover:bg-slate-800/40 transition cursor-pointer group"
                  >
                    <div className="flex justify-between items-center text-xs mb-1">
                      <span className="font-semibold text-white group-hover:text-amber-300 transition truncate max-w-[190px]">
                        {p.name}
                      </span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded font-mono ${
                        isCritical
                          ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                          : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                      }`}>
                        {p.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isCritical ? "bg-rose-500" : "bg-amber-400"
                          }`}
                          style={{ width: `${p.progress}%` }}
                        />
                      </div>
                      <span className="text-xs font-mono font-bold text-white w-9 text-right">{p.progress}%</span>
                    </div>

                    <div className="flex items-center justify-between text-[9px] text-slate-400 mt-1 font-mono">
                      <span>{p.site} • {p.currentMilestone}</span>
                      <span className="text-slate-500">{p.inCharge ? p.inCharge.split("(")[0] : "Site Team"}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="pt-3 border-t border-slate-800 mt-3 text-center">
            <button
              onClick={() => setIsProjectsModalOpen(true)}
              className="text-xs text-amber-400 hover:text-amber-300 font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              Examine Full 18 Project Milestones Register →
            </button>
          </div>
        </div>

        {/* Widget 2: Site Monitoring (Live) */}
        <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Eye className="w-4 h-4 text-emerald-400" />
                  Site Monitoring (Live)
                </h3>
                <span className="text-[10px] text-slate-400">Live CCTV & Muster Integration</span>
              </div>
              <button
                onClick={() => {
                  setSelectedSite(liveSites[0] || null);
                  setIsSiteModalOpen(true);
                }}
                className="text-[10px] text-emerald-400 hover:text-emerald-300 font-semibold cursor-pointer underline"
              >
                View All Sites →
              </button>
            </div>

            <div className="space-y-3">
              {liveSites.map((site) => (
                <div
                  key={site.siteId}
                  onClick={() => {
                    setSelectedSite(site);
                    setIsSiteModalOpen(true);
                  }}
                  className="bg-[#0e1628] border border-slate-800 hover:border-emerald-500/40 rounded-xl p-3 text-xs transition cursor-pointer group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <div className="font-bold text-white group-hover:text-emerald-300 transition flex items-center gap-1.5">
                        <span className="text-emerald-400 font-mono text-[11px]">{site.siteId}</span>
                        <span>•</span>
                        <span className="truncate">{site.name}</span>
                      </div>
                      <div className="text-[10px] text-slate-400">{site.location}</div>
                    </div>
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      {site.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-850 text-center font-mono">
                    <div className="bg-[#090E1A] p-1.5 rounded-lg border border-slate-800">
                      <div className="text-[9px] text-slate-400 font-sans">👷 Workers</div>
                      <div className="text-sm font-bold text-white">{site.workers}</div>
                    </div>
                    <div className="bg-[#090E1A] p-1.5 rounded-lg border border-slate-800">
                      <div className="text-[9px] text-slate-400 font-sans">📈 Progress</div>
                      <div className="text-sm font-bold text-amber-400">{site.progress}%</div>
                    </div>
                    <div className="bg-[#090E1A] p-1.5 rounded-lg border border-slate-800">
                      <div className="text-[9px] text-slate-400 font-sans">⚠️ Issues</div>
                      <div className="text-sm font-bold text-emerald-400">{site.issues}</div>
                    </div>
                  </div>

                  <div className="mt-2 text-[10px] text-slate-400 flex items-center justify-between">
                    <span className="truncate">Lead: {site.engineer}</span>
                    <span className="text-emerald-400 font-semibold group-hover:underline">Inspect Site →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 mt-3 text-center">
            <span className="text-[10px] text-slate-400">Live feeds connected from 18 site PTZ cameras</span>
          </div>
        </div>

        {/* Widget 3: Labour Productivity (Today) */}
        <div
          onClick={() => setIsLabourModalOpen(true)}
          className="bg-[#111C30] border border-slate-800 hover:border-blue-500/50 rounded-xl p-5 flex flex-col justify-between transition cursor-pointer group"
        >
          <div>
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Award className="w-4 h-4 text-blue-400" />
                  Labour Productivity (Today)
                </h3>
                <span className="text-[10px] text-slate-400">Target vs Actual Output</span>
              </div>
              <span className="text-[10px] text-blue-400 hover:text-blue-300 font-semibold cursor-pointer underline">
                View Report →
              </span>
            </div>

            <div className="space-y-3.5">
              {labourList.map((item, idx) => (
                <div key={idx} className="space-y-1 text-xs">
                  <div className="flex justify-between items-center text-slate-200">
                    <span className="font-semibold group-hover:text-blue-300 transition">{item.trade}</span>
                    <div className="flex items-center gap-2 font-mono">
                      <span className={`text-[10px] font-bold ${item.variance.startsWith("+") ? "text-emerald-400" : "text-amber-400"}`}>
                        {item.variance}
                      </span>
                      <span className="font-bold text-white">{item.rate}%</span>
                    </div>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        item.rate >= 85 ? "bg-emerald-500" : item.rate >= 75 ? "bg-blue-500" : "bg-amber-500"
                      }`}
                      style={{ width: `${item.rate}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[9px] text-slate-400 font-mono">
                    <span>Target: {item.target}%</span>
                    <span>{item.lead}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 mt-4 flex items-center justify-between text-xs text-slate-400">
            <span>Overall Site Productivity: <strong className="text-white font-mono">79.2%</strong></span>
            <span className="text-blue-400 font-semibold group-hover:underline">Open Report →</span>
          </div>
        </div>
      </div>

      {/* Row 2: Material Tracking, Equipment Fleet, Quality Control */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Widget 4: Material Tracking (This Month) */}
        <div
          onClick={() => setIsMaterialModalOpen(true)}
          className="bg-[#111C30] border border-slate-800 hover:border-amber-500/50 rounded-xl p-5 flex flex-col justify-between transition cursor-pointer group"
        >
          <div>
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Package className="w-4 h-4 text-amber-400" />
                  Material Tracking (This Month)
                </h3>
                <span className="text-[10px] text-slate-400">Inventory Stocks & Consumption</span>
              </div>
              <span className="text-[10px] text-amber-400 hover:text-amber-300 font-semibold cursor-pointer underline">
                View All Materials →
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2 text-center text-xs">
              {materialList.map((mat, idx) => {
                const isOutOfStock = mat.quantity === "0 Pcs" || mat.change === "Out of Stock";
                return (
                  <div
                    key={idx}
                    className={`bg-[#0e1628] border rounded-xl p-2.5 flex flex-col justify-between transition ${
                      isOutOfStock ? "border-rose-500/50 bg-rose-950/10" : "border-slate-800 hover:border-amber-500/30"
                    }`}
                  >
                    <span className="text-xl mb-1">{mat.icon}</span>
                    <span className="font-semibold text-white text-[11px] truncate">{mat.name}</span>
                    <span className="font-bold text-amber-300 font-mono text-[10px] mt-1">{mat.quantity}</span>
                    <span className={`text-[9px] font-bold mt-1 px-1 py-0.5 rounded ${
                      isOutOfStock
                        ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                        : mat.change.startsWith("↑")
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-slate-800 text-slate-300"
                    }`}>
                      {mat.change}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 mt-4 flex items-center justify-between text-xs text-slate-400">
            <span>Store In-Charge: <strong className="text-white">P. Natarajan</strong></span>
            <span className="text-amber-400 font-semibold group-hover:underline">Audit Store →</span>
          </div>
        </div>

        {/* Widget 5: Equipment Monitoring & Fleet Maintenance */}
        <div
          onClick={() => setIsEquipmentModalOpen(true)}
          className="bg-[#111C30] border border-slate-800 hover:border-cyan-500/50 rounded-xl p-5 flex flex-col justify-between transition cursor-pointer group"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <HardDrive className="w-4 h-4 text-cyan-400" />
                  Equipment Monitoring & Fleet Maintenance
                </h3>
                <p className="text-[10px] text-slate-400">Real-time status, running hours, and fuel consumption</p>
              </div>
              <div className="h-20 w-20 relative shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={equipmentChartData} dataKey="value" nameKey="name" innerRadius={18} outerRadius={30} paddingAngle={2}>
                      {equipmentChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xs font-bold text-white font-mono">140</span>
                  <span className="text-[7px] text-slate-400 uppercase">Units</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              {(equipmentFleet.units || []).slice(0, 4).map((mach: any, i: number) => {
                const isMaintenance = mach.status && mach.status.includes("Maint");
                return (
                  <div key={i} className="p-2 rounded-lg bg-[#0e1628] border border-slate-850 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-semibold text-white flex items-center gap-1.5">
                        <span className="font-mono text-amber-400 text-[10px] font-bold">{mach.code}</span>
                        <span className="text-[11px] truncate max-w-[170px]">{mach.name}</span>
                      </div>
                      <div className="text-[9px] text-slate-400 font-mono mt-0.5">
                        Meter: {mach.meter} | Fuel: {mach.fuelPower} | Service: <strong className={isMaintenance ? "text-rose-400" : "text-slate-300"}>{mach.service}</strong>
                      </div>
                    </div>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${
                      isMaintenance
                        ? "bg-rose-500/10 text-rose-400 border-rose-500/30 animate-pulse"
                        : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                    }`}>
                      {mach.status}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 mt-3 flex items-center justify-between text-xs text-slate-400">
            <span>Fleet Manager: <strong className="text-white">K. Ramanathan</strong></span>
            <span className="text-cyan-400 font-semibold group-hover:underline">Inspect 140 Fleet Units →</span>
          </div>
        </div>

        {/* Widget 6: Quality Control (This Month) */}
        <div
          onClick={() => setIsQcModalOpen(true)}
          className="bg-[#111C30] border border-slate-800 hover:border-purple-500/50 rounded-xl p-5 flex flex-col justify-between transition cursor-pointer group"
        >
          <div>
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-purple-400" />
                  Quality Control (This Month)
                </h3>
                <span className="text-[10px] text-slate-400">Compression Tests & Rebar Inspection</span>
              </div>
              <span className="text-[10px] text-purple-400 hover:text-purple-300 font-semibold cursor-pointer underline">
                View Report →
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center text-xs mb-3">
              <div className="bg-[#0e1628] border border-slate-800 rounded-xl p-2">
                <div className="h-6 w-6 rounded-full bg-blue-500/10 text-blue-400 grid place-items-center mx-auto text-xs font-bold font-mono mb-1">
                  {qcData.inspections || 5}
                </div>
                <div className="text-[9px] text-slate-400">Inspections</div>
              </div>
              <div className="bg-[#0e1628] border border-slate-800 rounded-xl p-2">
                <div className="h-6 w-6 rounded-full bg-emerald-500/10 text-emerald-400 grid place-items-center mx-auto text-xs font-bold font-mono mb-1">
                  {qcData.passed || 3}
                </div>
                <div className="text-[9px] text-slate-400">Passed</div>
              </div>
              <div className="bg-[#0e1628] border border-slate-800 rounded-xl p-2">
                <div className="h-6 w-6 rounded-full bg-rose-500/10 text-rose-400 grid place-items-center mx-auto text-xs font-bold font-mono mb-1">
                  {qcData.failed || 1}
                </div>
                <div className="text-[9px] text-slate-400">Failed</div>
              </div>
              <div className="bg-[#0e1628] border border-slate-800 rounded-xl p-2">
                <div className="h-6 w-6 rounded-full bg-amber-500/10 text-amber-400 grid place-items-center mx-auto text-xs font-bold font-mono mb-1">
                  {qcData.pending || 1}
                </div>
                <div className="text-[9px] text-slate-400">Pending</div>
              </div>
            </div>

            <div className="bg-[#0e1628] border border-slate-850 p-2.5 rounded-xl space-y-1 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-slate-300">QC Pass Rate:</span>
                <span className="font-bold text-emerald-400 font-mono text-sm">{qcData.passRate || qcPassRate}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full rounded-full bg-emerald-500" style={{ width: qcData.passRate || qcPassRate }} />
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 mt-4 flex items-center justify-between text-xs text-slate-400">
            <span>QA/QC Lead: <strong className="text-white">Er. K. Suresh</strong></span>
            <span className="text-purple-400 font-semibold group-hover:underline">Open Cube Logs →</span>
          </div>
        </div>
      </div>

      {/* Row 3: Safety Center, Delay Management, Daily Site Reports */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Widget 7: Safety Center */}
        <div
          onClick={() => setIsSafetyModalOpen(true)}
          className="bg-[#111C30] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-5 flex flex-col justify-between transition cursor-pointer group"
        >
          <div>
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Safety Center
                </h3>
                <span className="text-[10px] text-slate-400">OSHA / NBC Construction Safety Protocol</span>
              </div>
              <span className="text-[10px] text-emerald-400 hover:text-emerald-300 font-semibold cursor-pointer underline">
                View Safety Report →
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center text-xs mb-3">
              <div className="bg-[#0e1628] border border-slate-800 rounded-xl p-2">
                <div className="text-emerald-400 font-bold font-mono text-xs">{safetyData.toolboxTalks || "100%"}</div>
                <div className="text-[8px] text-slate-400 mt-1">Toolbox Talks</div>
              </div>
              <div className="bg-[#0e1628] border border-slate-800 rounded-xl p-2">
                <div className="text-emerald-400 font-bold font-mono text-xs">{safetyData.ppeCompliance || "96%"}</div>
                <div className="text-[8px] text-slate-400 mt-1">PPE Compliance</div>
              </div>
              <div className="bg-[#0e1628] border border-slate-800 rounded-xl p-2">
                <div className="text-amber-400 font-bold font-mono text-xs">{safetyData.nearMiss || 4}</div>
                <div className="text-[8px] text-slate-400 mt-1">Near Miss</div>
              </div>
              <div className="bg-[#0e1628] border border-slate-800 rounded-xl p-2">
                <div className="text-emerald-400 font-bold font-mono text-xs">{safetyData.majorIncidents || 0}</div>
                <div className="text-[8px] text-slate-400 mt-1">Major Incident</div>
              </div>
            </div>

            <div className="bg-[#0e1628] border border-slate-850 p-2.5 rounded-xl space-y-1 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Overall Safety Score:</span>
                <span className="font-bold text-emerald-400 font-mono text-sm">{safetyData.safetyScore || safetyScore}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full rounded-full bg-emerald-500" style={{ width: safetyData.safetyScore || safetyScore }} />
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 mt-4 flex items-center justify-between text-xs text-slate-400">
            <span>Safety In-Charge: <strong className="text-white">S. Murugan</strong></span>
            <span className="text-emerald-400 font-semibold group-hover:underline">Audit Safety Logs →</span>
          </div>
        </div>

        {/* Widget 8: Delay Management */}
        <div
          onClick={() => setIsProjectsModalOpen(true)}
          className="bg-[#111C30] border border-slate-800 hover:border-orange-500/50 rounded-xl p-5 flex flex-col justify-between transition cursor-pointer group"
        >
          <div>
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Clock className="w-4 h-4 text-orange-400" />
                  Delay Management
                </h3>
                <span className="text-[10px] text-slate-400">Live Project Schedule Variance</span>
              </div>
              <span className="text-[10px] text-orange-400 hover:text-orange-300 font-semibold cursor-pointer underline">
                View All Delays →
              </span>
            </div>

            <div className="space-y-2.5 text-xs">
              {projects.filter(p => p.isCritical || (p.status && p.status.includes("Critical"))).slice(0, 3).map((p, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-[#0e1628] border border-slate-850 flex justify-between items-center">
                  <div>
                    <div className="font-semibold text-white truncate max-w-[170px]">{p.name}</div>
                    <div className="text-[9px] text-slate-400 font-mono mt-0.5">
                      Milestone: {p.currentMilestone} • In-Charge: {p.inCharge ? p.inCharge.split("(")[0] : "Site Team"}
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20 font-mono shrink-0">
                    {p.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 mt-4 flex items-center justify-between text-xs text-slate-400">
            <span>5 Critical Sites Flagged</span>
            <span className="text-orange-400 font-semibold group-hover:underline">Review Variance Dossier →</span>
          </div>
        </div>

        {/* Widget 9: Daily Site Reports */}
        <div
          onClick={() => setIsReportsModalOpen(true)}
          className="bg-[#111C30] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-5 flex items-center justify-between transition cursor-pointer group"
        >
          <div className="flex-1 pr-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2 mb-1">
              <ClipboardList className="w-4 h-4 text-emerald-400" />
              Daily Site Reports
            </h3>
            <span className="text-[10px] text-slate-400 block mb-3">Today's Shift Submissions</span>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Submitted
                </span>
                <span className="font-bold text-white font-mono">{dailyReports.submitted} ({dailyReports.submittedPct})</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <span className="h-2 w-2 rounded-full bg-amber-500" />
                  Pending
                </span>
                <span className="font-bold text-white font-mono">{dailyReports.pending} ({dailyReports.pendingPct})</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <span className="h-2 w-2 rounded-full bg-rose-500" />
                  Overdue
                </span>
                <span className="font-bold text-white font-mono">{dailyReports.overdue} ({dailyReports.overduePct})</span>
              </div>
            </div>
          </div>

          <div className="h-28 w-28 relative shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={reportChartData} dataKey="value" nameKey="name" innerRadius={22} outerRadius={38} paddingAngle={2}>
                  {reportChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-sm font-bold text-white font-mono">{dailyReports.total}</span>
              <span className="text-[7px] text-slate-400 uppercase">Total Reports</span>
            </div>
          </div>
        </div>
      </div>

      {/* Pending Site Store Indent Requests */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Package className="h-4 w-4 text-amber-400" />
              Pending Site Store Indent Requests
              <span className="ml-2 px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-bold border border-amber-500/30">
                {pendingIndents.length} Pending Actions
              </span>
            </h3>
            <span className="text-[10px] text-slate-400">Raised by Site Management — Awaiting Construction Manager Action</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-[10px] uppercase font-mono">
                <th className="py-2.5 px-3">Indent ID</th>
                <th className="py-2.5 px-3">Requested Material</th>
                <th className="py-2.5 px-3">Site Location</th>
                <th className="py-2.5 px-3">Site Engineer</th>
                <th className="py-2.5 px-3">Required By</th>
                <th className="py-2.5 px-3 text-center">Urgency</th>
                <th className="py-2.5 px-3 text-center">Current Status</th>
                <th className="py-2.5 px-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {pendingIndents.map((ind) => (
                <tr key={ind.id} className="hover:bg-slate-800/30 transition">
                  <td className="py-3 px-3 font-mono font-bold text-amber-400">{ind.id}</td>
                  <td className="py-3 px-3">
                    <div className="font-semibold text-white">{ind.item}</div>
                    <div className="text-[10px] text-slate-400">{ind.category} • Est: {ind.estimatedCost}</div>
                  </td>
                  <td className="py-3 px-3 text-slate-300 font-medium">{ind.project}</td>
                  <td className="py-3 px-3 text-slate-400 font-mono text-[11px]">{ind.siteEngineer}</td>
                  <td className="py-3 px-3 font-mono text-slate-300 font-bold">{ind.dateRequired}</td>
                  <td className="py-3 px-3 text-center">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                      ind.urgency === "Critical"
                        ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                        : ind.urgency === "Urgent"
                        ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                        : "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                    }`}>
                      {ind.urgency}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
                      {ind.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <div className="flex items-center justify-center gap-2">
                      {updatingIndentId === ind.id ? (
                        <span className="text-[10px] text-amber-400 animate-pulse font-mono">Syncing...</span>
                      ) : (
                        <>
                          <button
                            onClick={() => handleIndentAction(ind.id, "APPROVED")}
                            className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 border border-emerald-500/40 transition cursor-pointer flex items-center gap-1"
                          >
                            <Check className="w-3 h-3" /> Approve
                          </button>
                          <button
                            onClick={() => handleIndentAction(ind.id, "REJECTED")}
                            className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 border border-rose-500/40 transition cursor-pointer flex items-center gap-1"
                          >
                            <X className="w-3 h-3" /> Reject
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions Bar - ALL BUTTONS WORK WITH INTERACTIVE DIALOGS */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-4 flex flex-wrap gap-2.5 items-center justify-between text-xs">
        <span className="font-bold text-slate-300 uppercase text-[10px] tracking-wider flex items-center gap-1.5">
          <Wrench className="w-3.5 h-3.5 text-amber-400" />
          Site Quick Actions:
        </span>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setIsReportModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-medium transition cursor-pointer"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            Add Site Report
          </button>
          <button
            onClick={() => setIsIssueModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 border border-orange-500/30 font-medium transition cursor-pointer"
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            Raise Issue
          </button>
          <button
            onClick={() => setIsMaterialReqModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 font-medium transition cursor-pointer"
          >
            <Package className="h-3.5 w-3.5" />
            Request Material
          </button>
          <button
            onClick={() => setIsAssignLabourModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30 font-medium transition cursor-pointer"
          >
            <Users className="h-3.5 w-3.5" />
            Assign Labour
          </button>
          <button
            onClick={() => setIsScheduleMeetingModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 border border-purple-500/30 font-medium transition cursor-pointer"
          >
            <Clock className="h-3.5 w-3.5" />
            Schedule Meeting
          </button>
          <button
            onClick={() => setIsCreateWorkOrderModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 font-medium transition cursor-pointer"
          >
            <HardDrive className="h-3.5 w-3.5" />
            Create Work Order
          </button>
        </div>
      </div>

      {/* AI Assistant Bar */}
      <AIAssistantBar suggestions={[
        "Which project is at risk?",
        "Show material over-consumption",
        "What is the reason for delay in Phoenix Commercial?",
        "Predict completion date for all projects"
      ]} />

      {/* ============================================================ */}
      {/* 1. KPI CARD DETAILED DOSSIER AUDIT MODAL (MySQL Dynamic)       */}
      {/* ============================================================ */}
      {selectedKpiDossier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-amber-500/40 rounded-2xl p-6 w-full max-w-2xl shadow-2xl relative text-slate-200 space-y-4">
            <button
              onClick={() => setSelectedKpiDossier(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-3 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30">
                <selectedKpiDossier.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-wide">{selectedKpiDossier.title}</h3>
                <p className="text-xs text-slate-400 font-mono">
                  Organization: BuildWell Constructions Ltd (Org #1) • TiDB Cloud MySQL
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 bg-[#111C30] p-4 rounded-xl border border-slate-800">
              <div>
                <div className="text-[10px] uppercase text-slate-400 font-mono">Consolidated Metric</div>
                <div className="text-3xl font-extrabold text-white font-mono mt-1">{selectedKpiDossier.metric}</div>
                <div className={`text-xs font-semibold mt-1 ${selectedKpiDossier.isPositive ? "text-emerald-400" : "text-rose-400"}`}>
                  {selectedKpiDossier.change}
                </div>
              </div>
              <div className="text-xs text-slate-300 leading-relaxed border-l border-slate-800 pl-4 flex flex-col justify-center">
                <strong className="text-white mb-1 font-semibold">{selectedKpiDossier.subtitle}</strong>
                <span>{selectedKpiDossier.notes}</span>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2 font-mono">Breakdown & Telemetry Analysis</h4>
              <div className="space-y-2">
                {selectedKpiDossier.breakdown.map((item: any, i: number) => (
                  <div key={i} className="p-2.5 rounded-lg bg-[#0e1628] border border-slate-800 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-semibold text-white">{item.label}</div>
                      <div className="text-[10px] text-slate-400">{item.detail}</div>
                    </div>
                    <span className="font-mono font-bold text-amber-400 text-sm">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-mono">Connected Stakeholders & Signatures</h4>
              <div className="grid grid-cols-2 gap-2">
                {selectedKpiDossier.roleSignatures.map((sig: any, idx: number) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-[#0e1628] border border-slate-800 text-[11px]">
                    <div className="text-amber-400 font-semibold">{sig.role}</div>
                    <div className="font-bold text-white">{sig.name}</div>
                    <div className="text-[9px] text-emerald-400 font-mono mt-0.5">✓ {sig.status}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => {
                  showToast("Dossier exported to PDF Audit log");
                  setSelectedKpiDossier(null);
                }}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Export Audit Log
              </button>
              <button
                onClick={() => setSelectedKpiDossier(null)}
                className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 2. FULL 18 PROJECT PROGRESS OVERVIEW MODAL                   */}
      {/* ============================================================ */}
      {isProjectsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-amber-500/40 rounded-2xl p-6 w-full max-w-4xl shadow-2xl relative text-slate-200 max-h-[90vh] flex flex-col">
            <button
              onClick={() => setIsProjectsModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-base font-bold text-white tracking-wide flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-amber-400" />
                  All 18 Construction Projects Master Register
                </h3>
                <span className="text-xs text-slate-400 font-mono">
                  Organization: BuildWell Constructions Ltd • Live MySQL Tracking
                </span>
              </div>
              <div className="flex items-center gap-1.5 mr-8">
                <button
                  onClick={() => setProjectsFilter("all")}
                  className={`px-2.5 py-1 rounded text-xs font-bold transition ${
                    projectsFilter === "all" ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  All (18)
                </button>
                <button
                  onClick={() => setProjectsFilter("critical")}
                  className={`px-2.5 py-1 rounded text-xs font-bold transition ${
                    projectsFilter === "critical" ? "bg-rose-500 text-white" : "bg-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  Critical (5)
                </button>
                <button
                  onClick={() => setProjectsFilter("behind")}
                  className={`px-2.5 py-1 rounded text-xs font-bold transition ${
                    projectsFilter === "behind" ? "bg-amber-500/30 text-amber-400" : "bg-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  Behind (13)
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2.5 my-4 pr-1">
              {filteredProjects.map((p) => {
                const isCritical = p.isCritical || (p.status && p.status.includes("Critical"));
                return (
                  <div
                    key={p.id}
                    onClick={() => {
                      setIsProjectsModalOpen(false);
                      setSelectedProject(p);
                    }}
                    className="p-3 rounded-xl bg-[#111C30] border border-slate-800 hover:border-amber-500/50 hover:bg-slate-800/40 transition cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-amber-400">{p.site}</span>
                        <span className="font-bold text-white text-sm">{p.name}</span>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold font-mono ${
                          isCritical
                            ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                            : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                        }`}>
                          {p.status}
                        </span>
                      </div>
                      <div className="text-xs text-slate-400 mt-1 flex flex-wrap gap-x-4 gap-y-0.5 font-mono">
                        <span>Milestone: <strong className="text-slate-300">{p.currentMilestone}</strong></span>
                        <span>Location: {p.location}</span>
                        <span>Budget: <strong className="text-white">{p.budget}</strong></span>
                        <span>Lead: {p.inCharge}</span>
                      </div>
                    </div>

                    <div className="w-full sm:w-44 shrink-0 flex items-center gap-2">
                      <div className="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${isCritical ? "bg-rose-500" : "bg-amber-400"}`}
                          style={{ width: `${p.progress}%` }}
                        />
                      </div>
                      <span className="font-mono font-bold text-white text-xs w-10 text-right">{p.progress}%</span>
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-800 flex justify-between items-center text-xs">
              <span className="text-slate-400">Click any project to view blueprints, milestones, and site cameras</span>
              <button
                onClick={() => setIsProjectsModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-bold"
              >
                Close Register
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 3. LIVE SITE INSPECTION MODAL                                 */}
      {/* ============================================================ */}
      {isSiteModalOpen && selectedSite && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-emerald-500/40 rounded-2xl p-6 w-full max-w-2xl shadow-2xl relative text-slate-200 space-y-4">
            <button
              onClick={() => setIsSiteModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                <Eye className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-wide">
                  {selectedSite.siteId} • {selectedSite.name}
                </h3>
                <p className="text-xs text-slate-400 font-mono">Location: {selectedSite.location} • In-Charge: {selectedSite.engineer}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center font-mono">
              <div className="bg-[#111C30] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase font-sans">Tradesmen on Site</div>
                <div className="text-2xl font-bold text-white mt-1">{selectedSite.workers}</div>
                <div className="text-[9px] text-emerald-400 font-sans mt-0.5">Biometric Verified</div>
              </div>
              <div className="bg-[#111C30] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase font-sans">Physical Progress</div>
                <div className="text-2xl font-bold text-amber-400 mt-1">{selectedSite.progress}%</div>
                <div className="text-[9px] text-amber-400 font-sans mt-0.5">{selectedSite.status} Target</div>
              </div>
              <div className="bg-[#111C30] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase font-sans">Safety Index</div>
                <div className="text-2xl font-bold text-emerald-400 mt-1">100%</div>
                <div className="text-[9px] text-emerald-400 font-sans mt-0.5">{selectedSite.safetyStatus}</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#111C30] border border-slate-800 space-y-2 text-xs">
              <div className="font-semibold text-white flex items-center justify-between">
                <span>📹 Telemetry & Live Site Feed:</span>
                <span className="text-[10px] text-emerald-400 font-mono">● LIVE 1080P STREAM</span>
              </div>
              <div className="h-32 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-500 font-mono text-xs">
                {selectedSite.liveFeed}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => {
                  showToast(`Live alert dispatched to ${selectedSite.engineer}`);
                  setIsSiteModalOpen(false);
                }}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer"
              >
                Dispatch Site Engineer Ping
              </button>
              <button
                onClick={() => setIsSiteModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 4. LABOUR PRODUCTIVITY REPORT MODAL                          */}
      {/* ============================================================ */}
      {isLabourModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-blue-500/40 rounded-2xl p-6 w-full max-w-2xl shadow-2xl relative text-slate-200 space-y-4">
            <button
              onClick={() => setIsLabourModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-3 rounded-xl bg-blue-500/15 text-blue-400 border border-blue-500/30">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-wide">Labour Productivity & Trade Output Audit</h3>
                <p className="text-xs text-slate-400 font-mono">132 Active Tradesmen • Workforce Manager: A. David</p>
              </div>
            </div>

            <div className="space-y-3">
              {labourList.map((item, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-[#111C30] border border-slate-800 space-y-1.5 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white text-sm">{item.trade}</span>
                    <div className="flex items-center gap-2 font-mono">
                      <span className="text-slate-400">Headcount: <strong className="text-white">{item.headcount}</strong></span>
                      <span className={`font-bold ${item.variance.startsWith("+") ? "text-emerald-400" : "text-amber-400"}`}>
                        {item.variance} vs Target
                      </span>
                      <span className="text-base font-bold text-blue-400">{item.rate}%</span>
                    </div>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${item.rate >= 85 ? "bg-emerald-500" : item.rate >= 75 ? "bg-blue-500" : "bg-amber-500"}`}
                      style={{ width: `${item.rate}%` }}
                    />
                  </div>
                  <div className="text-[10px] text-slate-400 flex justify-between font-mono">
                    <span>Target Efficiency: {item.target}%</span>
                    <span>Trade Lead: {item.lead}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => {
                  showToast("Labour Productivity report exported to HR & Management");
                  setIsLabourModalOpen(false);
                }}
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold cursor-pointer"
              >
                Export Trade Breakdown
              </button>
              <button
                onClick={() => setIsLabourModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 5. MATERIAL TRACKING AUDIT MODAL                             */}
      {/* ============================================================ */}
      {isMaterialModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-amber-500/40 rounded-2xl p-6 w-full max-w-3xl shadow-2xl relative text-slate-200 space-y-4 max-h-[90vh] flex flex-col">
            <button
              onClick={() => setIsMaterialModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-3 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30">
                <Package className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-wide">Material Inventory & Consumption Audit</h3>
                <p className="text-xs text-slate-400 font-mono">Store Manager: P. Natarajan • Central Depot & Staging Sites</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {materialList.map((mat, idx) => {
                const isOutOfStock = mat.quantity === "0 Pcs" || mat.change === "Out of Stock";
                return (
                  <div key={idx} className="p-3 rounded-xl bg-[#111C30] border border-slate-800 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{mat.icon}</span>
                      <div>
                        <div className="font-bold text-white text-sm">{mat.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">Location: {mat.site} • Reorder Threshold: {mat.reorderLevel}</div>
                      </div>
                    </div>

                    <div className="text-right font-mono">
                      <div className="text-base font-bold text-amber-400">{mat.quantity}</div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        isOutOfStock ? "bg-rose-500/20 text-rose-400 border border-rose-500/30" : "bg-emerald-500/10 text-emerald-400"
                      }`}>
                        {mat.change}
                      </span>
                    </div>

                    {isOutOfStock && (
                      <button
                        onClick={() => {
                          showToast(`Emergency Purchase Order triggered for ${mat.name}`);
                        }}
                        className="ml-3 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs cursor-pointer"
                      >
                        Trigger PO
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => {
                  setIsMaterialReqModalOpen(true);
                  setIsMaterialModalOpen(false);
                }}
                className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer"
              >
                Create New Material Requisition
              </button>
              <button
                onClick={() => setIsMaterialModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 6. EQUIPMENT & FLEET TELEMATICS MODAL                         */}
      {/* ============================================================ */}
      {isEquipmentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-cyan-500/40 rounded-2xl p-6 w-full max-w-3xl shadow-2xl relative text-slate-200 space-y-4 max-h-[90vh] flex flex-col">
            <button
              onClick={() => setIsEquipmentModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-3 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                <HardDrive className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-wide">Fleet Telematics & Preventative Maintenance Dossier</h3>
                <p className="text-xs text-slate-400 font-mono">140 Fleet Units • Fleet & Machinery In-Charge: K. Ramanathan</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
              {(equipmentFleet.units || []).map((mach: any, idx: number) => {
                const isOverdue = mach.service && mach.service.includes("Overdue");
                return (
                  <div key={idx} className="p-3 rounded-xl bg-[#111C30] border border-slate-800 text-xs space-y-1">
                    <div className="flex justify-between items-center">
                      <div className="font-bold text-white text-sm flex items-center gap-2">
                        <span className="font-mono text-amber-400">{mach.code}</span>
                        <span>{mach.name}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        isOverdue ? "bg-rose-500/20 text-rose-400 border border-rose-500/30 animate-pulse" : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                      }`}>
                        {mach.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-[10px] font-mono text-slate-300 pt-1">
                      <div>Meter Reading: <strong className="text-white">{mach.meter}</strong></div>
                      <div>Power / Fuel: <strong className="text-white">{mach.fuelPower}</strong></div>
                      <div>Service Status: <strong className={isOverdue ? "text-rose-400" : "text-amber-400"}>{mach.service}</strong></div>
                    </div>

                    <div className="text-[10px] text-slate-400 pt-1 border-t border-slate-850 flex justify-between font-mono">
                      <span>Operator: {mach.operator}</span>
                      <span className="text-cyan-400">Telemetry: {mach.telematics}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => {
                  showToast("Service ticket created for Batching Plant BP-02");
                  setIsEquipmentModalOpen(false);
                }}
                className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold cursor-pointer"
              >
                Schedule Fleet Maintenance
              </button>
              <button
                onClick={() => setIsEquipmentModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 7. QA/QC CUBE TEST INSPECTION MODAL                          */}
      {/* ============================================================ */}
      {isQcModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-purple-500/40 rounded-2xl p-6 w-full max-w-2xl shadow-2xl relative text-slate-200 space-y-4">
            <button
              onClick={() => setIsQcModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-3 rounded-xl bg-purple-500/15 text-purple-400 border border-purple-500/30">
                <FileCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-wide">QA/QC Cube Test & Compression Register</h3>
                <p className="text-xs text-slate-400 font-mono">Pass Rate: 75% • Lead QA/QC Engineer: Er. K. Suresh</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {(qcData.logs || []).map((test: any, idx: number) => (
                <div key={idx} className="p-3 rounded-xl bg-[#111C30] border border-slate-800 flex justify-between items-center text-xs">
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      <span className="font-mono text-purple-400">{test.id}</span>
                      <span>{test.element}</span>
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                      {test.project} • {test.date} • Verified by: {test.lead}
                    </div>
                  </div>

                  <div className="text-right font-mono">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      test.status === "Pass"
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                        : test.status === "Fail"
                        ? "bg-rose-500/20 text-rose-400 border border-rose-500/30 animate-pulse"
                        : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                    }`}>
                      {test.result}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => {
                  showToast("Rectification order issued for CT-804 Retaining Wall Grid B");
                  setIsQcModalOpen(false);
                }}
                className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold cursor-pointer"
              >
                Issue Non-Conformance Rectification (NCR)
              </button>
              <button
                onClick={() => setIsQcModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 8. SAFETY AUDIT DOSSIER MODAL                                */}
      {/* ============================================================ */}
      {isSafetyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-emerald-500/40 rounded-2xl p-6 w-full max-w-2xl shadow-2xl relative text-slate-200 space-y-4">
            <button
              onClick={() => setIsSafetyModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-wide">HSE Safety Checklist & Site Audit Register</h3>
                <p className="text-xs text-slate-400 font-mono">Score: 96% • Safety Officer: S. Murugan</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {(safetyData.logs || []).map((log: any, idx: number) => (
                <div key={idx} className="p-3 rounded-xl bg-[#111C30] border border-slate-800 flex justify-between items-center text-xs">
                  <div>
                    <div className="font-bold text-white">{log.topic}</div>
                    <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                      Conducted by: {log.officer} • Status: {log.status}
                    </div>
                  </div>
                  <span className="font-mono font-bold text-emerald-400 text-sm">{log.score}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => {
                  showToast("Safety audit verified and uploaded to Corporate HSE board");
                  setIsSafetyModalOpen(false);
                }}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer"
              >
                Sign HSE Compliance
              </button>
              <button
                onClick={() => setIsSafetyModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 9. DAILY SITE REPORTS AUDIT MODAL                            */}
      {/* ============================================================ */}
      {isReportsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-emerald-500/40 rounded-2xl p-6 w-full max-w-2xl shadow-2xl relative text-slate-200 space-y-4">
            <button
              onClick={() => setIsReportsModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                <ClipboardList className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-wide">Daily Site Reports (DSR) Master Status</h3>
                <p className="text-xs text-slate-400 font-mono">28 Total Reports • 20 Submitted (71%) • 6 Pending (21%) • 2 Overdue (7%)</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center font-mono">
              <div className="bg-[#111C30] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase font-sans">Submitted</div>
                <div className="text-2xl font-bold text-emerald-400 mt-1">{dailyReports.submitted}</div>
                <div className="text-[9px] text-emerald-400 font-sans mt-0.5">{dailyReports.submittedPct} Compliance</div>
              </div>
              <div className="bg-[#111C30] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase font-sans">Pending EOD</div>
                <div className="text-2xl font-bold text-amber-400 mt-1">{dailyReports.pending}</div>
                <div className="text-[9px] text-amber-400 font-sans mt-0.5">{dailyReports.pendingPct} In-Progress</div>
              </div>
              <div className="bg-[#111C30] p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase font-sans">Overdue Escalations</div>
                <div className="text-2xl font-bold text-rose-400 mt-1">{dailyReports.overdue}</div>
                <div className="text-[9px] text-rose-400 font-sans mt-0.5">{dailyReports.overduePct} Action Required</div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => {
                  setIsReportModalOpen(true);
                  setIsReportsModalOpen(false);
                }}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer"
              >
                Log New Daily Site Report
              </button>
              <button
                onClick={() => setIsReportsModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 10. QUICK ACTION FORM MODALS                                 */}
      {/* ============================================================ */}
      {/* Add Site Report Modal */}
      {isReportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-emerald-500/40 rounded-2xl p-6 w-full max-w-md shadow-2xl relative text-slate-200">
            <button onClick={() => setIsReportModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <PlusCircle className="h-4 w-4 text-emerald-400" />
              Add Daily Site Report
            </h3>
            <form onSubmit={(e) => handleQuickActionSubmit(e, "Daily Site Report")} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Select Project *</label>
                <select
                  value={formProjectId}
                  onChange={(e) => setFormProjectId(e.target.value)}
                  className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                >
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>{p.site} • {p.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Zone / Block *</label>
                <input
                  type="text"
                  value={formZone}
                  onChange={(e) => setFormZone(e.target.value)}
                  placeholder="e.g. Tower B - Level 4 Slab"
                  className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Activity *</label>
                <input
                  type="text"
                  value={formActivity}
                  onChange={(e) => setFormActivity(e.target.value)}
                  placeholder="e.g. M30 Concrete Pouring & Vibrating"
                  className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Tradesmen Count</label>
                  <input
                    type="number"
                    value={formWorkforce}
                    onChange={(e) => setFormWorkforce(e.target.value)}
                    className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Shift Status</label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value)}
                    className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                  >
                    <option value="Completed">Completed</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Delayed">Delayed</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setIsReportModalOpen(false)} className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold">
                  Submit to MySQL
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Raise Issue Modal */}
      {isIssueModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-orange-500/40 rounded-2xl p-6 w-full max-w-md shadow-2xl relative text-slate-200">
            <button onClick={() => setIsIssueModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-orange-400" />
              Raise Construction Site Issue
            </h3>
            <form onSubmit={(e) => handleQuickActionSubmit(e, "Site Issue Alert")} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Project *</label>
                <select
                  value={formProjectId}
                  onChange={(e) => setFormProjectId(e.target.value)}
                  className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                >
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>{p.site} • {p.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Issue Headline *</label>
                <input
                  type="text"
                  value={formActivity}
                  onChange={(e) => setFormActivity(e.target.value)}
                  placeholder="e.g. Scaffolding anchor pin shear failure"
                  className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Root Cause & Action Needed</label>
                <textarea
                  value={formRemarks}
                  onChange={(e) => setFormRemarks(e.target.value)}
                  placeholder="Describe delay impact and recovery instructions..."
                  className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white h-20 resize-none"
                  required
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setIsIssueModalOpen(false)} className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-bold">
                  Dispatch Issue Notice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Request Material Modal */}
      {isMaterialReqModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-amber-500/40 rounded-2xl p-6 w-full max-w-md shadow-2xl relative text-slate-200">
            <button onClick={() => setIsMaterialReqModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <Package className="h-4 w-4 text-amber-400" />
              Request Site Material Indent
            </h3>
            <form onSubmit={(e) => handleQuickActionSubmit(e, "Material Indent Request")} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Site Project *</label>
                <select
                  value={formProjectId}
                  onChange={(e) => setFormProjectId(e.target.value)}
                  className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                >
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>{p.site} • {p.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Material Name & Spec *</label>
                <input
                  type="text"
                  value={formActivity}
                  onChange={(e) => setFormActivity(e.target.value)}
                  placeholder="e.g. 500 Bags OPC 53 Grade Cement"
                  className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Delivery Requirement Date</label>
                <input
                  type="text"
                  value={formRemarks}
                  onChange={(e) => setFormRemarks(e.target.value)}
                  placeholder="e.g. Today EOD (Emergency Pour)"
                  className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                  required
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setIsMaterialReqModalOpen(false)} className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold">
                  Send to Store Manager
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Assign Labour Modal */}
      {isAssignLabourModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-blue-500/40 rounded-2xl p-6 w-full max-w-md shadow-2xl relative text-slate-200">
            <button onClick={() => setIsAssignLabourModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <Users className="h-4 w-4 text-blue-400" />
              Assign & Reallocate Site Labour Gang
            </h3>
            <form onSubmit={(e) => handleQuickActionSubmit(e, "Labour Reallocation")} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Target Project Site *</label>
                <select
                  value={formProjectId}
                  onChange={(e) => setFormProjectId(e.target.value)}
                  className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                >
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>{p.site} • {p.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Trade Category & Gang Size *</label>
                <input
                  type="text"
                  value={formActivity}
                  onChange={(e) => setFormActivity(e.target.value)}
                  placeholder="e.g. 25 Concrete Placement Gang from Yard A"
                  className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Workforce Manager Instructions</label>
                <textarea
                  value={formRemarks}
                  onChange={(e) => setFormRemarks(e.target.value)}
                  placeholder="Deployment instructions for A. David (Workforce Manager)..."
                  className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white h-20 resize-none"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setIsAssignLabourModalOpen(false)} className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold">
                  Confirm Reallocation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Schedule Meeting Modal */}
      {isScheduleMeetingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-purple-500/40 rounded-2xl p-6 w-full max-w-md shadow-2xl relative text-slate-200">
            <button onClick={() => setIsScheduleMeetingModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <Clock className="h-4 w-4 text-purple-400" />
              Schedule Site Coordination Meeting
            </h3>
            <form onSubmit={(e) => handleQuickActionSubmit(e, "Site Coordination Meeting")} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Agenda / Meeting Title *</label>
                <input
                  type="text"
                  value={formActivity}
                  onChange={(e) => setFormActivity(e.target.value)}
                  placeholder="e.g. Oceanic Tech Park Substructure Catch-up"
                  className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Stakeholder Roles Required</label>
                <input
                  type="text"
                  value={formRemarks}
                  onChange={(e) => setFormRemarks(e.target.value)}
                  placeholder="e.g. Senior Site Engineer, Safety Officer, Subcontractor Lead"
                  className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                  required
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setIsScheduleMeetingModalOpen(false)} className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold">
                  Schedule & Send Invites
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create Work Order Modal */}
      {isCreateWorkOrderModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-cyan-500/40 rounded-2xl p-6 w-full max-w-md shadow-2xl relative text-slate-200">
            <button onClick={() => setIsCreateWorkOrderModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <HardDrive className="h-4 w-4 text-cyan-400" />
              Create Construction Work Order (WO)
            </h3>
            <form onSubmit={(e) => handleQuickActionSubmit(e, "Construction Work Order")} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Project Site *</label>
                <select
                  value={formProjectId}
                  onChange={(e) => setFormProjectId(e.target.value)}
                  className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                >
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>{p.site} • {p.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Work Order Scope *</label>
                <input
                  type="text"
                  value={formActivity}
                  onChange={(e) => setFormActivity(e.target.value)}
                  placeholder="e.g. WO-2026-904: Pile cap reinforcement binding"
                  className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">Target Completion & Assigned Lead</label>
                <input
                  type="text"
                  value={formRemarks}
                  onChange={(e) => setFormRemarks(e.target.value)}
                  placeholder="e.g. 05 Dec 2026 • Lead: Er. Rajesh V."
                  className="w-full bg-[#111C30] border border-slate-800 rounded-lg p-2.5 text-white"
                  required
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setIsCreateWorkOrderModalOpen(false)} className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold">
                  Release Work Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-2xl transition-all duration-300 ${
          toast.type === "success"
            ? "bg-[#0B1A2E] border-emerald-500/50 text-emerald-300 ring-2 ring-emerald-500/20"
            : "bg-[#2A0E15] border-rose-500/50 text-rose-300 ring-2 ring-rose-500/20"
        }`}>
          {toast.type === "success" ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertCircle className="w-4 h-4 text-rose-400" />}
          <span className="text-xs font-semibold">{toast.message}</span>
        </div>
      )}

      {/* Project Detail Modal */}
      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
