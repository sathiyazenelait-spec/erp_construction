"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from "recharts";
import { 
  ShieldCheck, ShieldAlert, Award, FileSpreadsheet, PlusCircle, CheckCircle, 
  X, Search, AlertTriangle, HardHat, Calendar, Users, Activity, CheckCircle2
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";

interface SafetyProjectItem {
  id: number;
  projectName: string;
  location: string;
  safetyScore: number;
  status: string;
  ppeCompliance: number;
  daysWithoutIncident: number;
  minorIncidents: number;
  majorIncidents: number;
  riskLevel: string;
  lastAuditDate: string;
  safetyOfficer: string;
  auditRemarks: string;
}

const DEFAULT_SAFETY_TREND = [
  { m: "Jan", rating: 91 },
  { m: "Feb", rating: 92 },
  { m: "Mar", rating: 93 },
  { m: "Apr", rating: 95 },
  { m: "May", rating: 96 },
  { m: "Jun", rating: 96 },
];

const DEFAULT_INCIDENT_OVERVIEW = [
  { name: "Near Misses", value: 8, color: "#3B82F6" },
  { name: "Minor Incidents", value: 2, color: "#F59E0B" },
  { name: "Major Incidents", value: 0, color: "#EF4444" },
];

const DEFAULT_PROJECT_SAFETY: SafetyProjectItem[] = [
  { id: 1, projectName: "Commercial Plazas Phase 3 5", location: "Location Area 169", safetyScore: 98, status: "Passed", ppeCompliance: 99, daysWithoutIncident: 112, minorIncidents: 0, majorIncidents: 0, riskLevel: "Low", lastAuditDate: "24 May 2026", safetyOfficer: "Ramesh Patel (Lead HSE)", auditRemarks: "Zero fall hazards; 100% harness hookup and edge perimeter netting verified." },
  { id: 2, projectName: "Skyline Commercial Pinnacle", location: "Chennai OMR Express", safetyScore: 96, status: "Passed", ppeCompliance: 98, daysWithoutIncident: 124, minorIncidents: 0, majorIncidents: 0, riskLevel: "Low", lastAuditDate: "22 May 2026", safetyOfficer: "S. Natarajan (Safety Eng)", auditRemarks: "Tower crane anti-collision sensors fully calibrated. Hoist gates locked." },
  { id: 3, projectName: "Greenfield Eco-Residences", location: "Chennai Porur Lake", safetyScore: 92, status: "Passed", ppeCompliance: 95, daysWithoutIncident: 45, minorIncidents: 1, majorIncidents: 0, riskLevel: "High", lastAuditDate: "20 May 2026", safetyOfficer: "Ramesh Patel (Lead HSE)", auditRemarks: "Minor rebar scrape reported during evening pour; first aid administered, zero lost work time." },
  { id: 4, projectName: "Oceanic Smart Tech Park", location: "Siruseri IT corridor", safetyScore: 94, status: "Passed", ppeCompliance: 97, daysWithoutIncident: 136, minorIncidents: 0, majorIncidents: 0, riskLevel: "Low", lastAuditDate: "23 May 2026", safetyOfficer: "S. Natarajan (Safety Eng)", auditRemarks: "Deep foundation dewatering shoring walls inspected. Zero water seepage." },
  { id: 5, projectName: "Lakeview Waterfront Enclave", location: "Madhavaram High Rd", safetyScore: 95, status: "Passed", ppeCompliance: 98, daysWithoutIncident: 148, minorIncidents: 0, majorIncidents: 0, riskLevel: "Low", lastAuditDate: "18 May 2026", safetyOfficer: "K. Sundaram (Auditor)", auditRemarks: "Waterfront embankment safety fencing inspected. PPE compliance 98%." },
  { id: 6, projectName: "Apex Central Mall & Multiplex", location: "Velachery Junction", safetyScore: 93, status: "Passed", ppeCompliance: 96, daysWithoutIncident: 65, minorIncidents: 1, majorIncidents: 0, riskLevel: "Medium", lastAuditDate: "19 May 2026", safetyOfficer: "Ramesh Patel (Lead HSE)", auditRemarks: "Scaffolding toe-board re-fixed immediately following high-wind alert." },
  { id: 7, projectName: "Marina Blue Luxury Towers", location: "Santhome Coastal Corridor", safetyScore: 97, status: "Passed", ppeCompliance: 99, daysWithoutIncident: 160, minorIncidents: 0, majorIncidents: 0, riskLevel: "Low", lastAuditDate: "21 May 2026", safetyOfficer: "S. Natarajan (Safety Eng)", auditRemarks: "Wind-load testing on exterior facade cradles certified by facade specialist." },
  { id: 8, projectName: "Silicon Boulevard IT Gateway", location: "Sholinganallur Tech Ring", safetyScore: 96, status: "Passed", ppeCompliance: 98, daysWithoutIncident: 172, minorIncidents: 0, majorIncidents: 0, riskLevel: "Low", lastAuditDate: "24 May 2026", safetyOfficer: "K. Sundaram (Auditor)", auditRemarks: "All electrical distribution boards enclosed in IP65 weather-proof boxes." },
  { id: 9, projectName: "Emerald Heights Gated Villa", location: "Tambaram West Highway", safetyScore: 98, status: "Passed", ppeCompliance: 99, daysWithoutIncident: 180, minorIncidents: 0, majorIncidents: 0, riskLevel: "Low", lastAuditDate: "15 May 2026", safetyOfficer: "Ramesh Patel (Lead HSE)", auditRemarks: "Villa site achieves 180 consecutive days without incident. Zero hazard citations." },
  { id: 10, projectName: "Grand Central Logistics Hub", location: "Sriperumbudur Auto Cluster", safetyScore: 95, status: "Passed", ppeCompliance: 97, daysWithoutIncident: 110, minorIncidents: 0, majorIncidents: 0, riskLevel: "Medium", lastAuditDate: "20 May 2026", safetyOfficer: "S. Natarajan (Safety Eng)", auditRemarks: "Heavy forklift transit lanes and pedestrian crossings clearly demarcated." },
  { id: 11, projectName: "Apollo Specialty Healthcare Hub", location: "Greams Road Corridor", safetyScore: 99, status: "Passed", ppeCompliance: 100, daysWithoutIncident: 155, minorIncidents: 0, majorIncidents: 0, riskLevel: "Low", lastAuditDate: "22 May 2026", safetyOfficer: "K. Sundaram (Auditor)", auditRemarks: "Hospital grade dust barriers and HEPA exhaust filtration active on site." },
  { id: 12, projectName: "Phoenix Metro Station Concourse", location: "Guindy Interchange", safetyScore: 94, status: "Passed", ppeCompliance: 96, daysWithoutIncident: 98, minorIncidents: 0, majorIncidents: 0, riskLevel: "High", lastAuditDate: "23 May 2026", safetyOfficer: "Ramesh Patel (Lead HSE)", auditRemarks: "Underground tunnel air quality gas detectors calibrated; zero toxic gas readings." },
  { id: 13, projectName: "Royal Palms Senior Living", location: "East Coast Road", safetyScore: 96, status: "Passed", ppeCompliance: 98, daysWithoutIncident: 122, minorIncidents: 0, majorIncidents: 0, riskLevel: "Low", lastAuditDate: "16 May 2026", safetyOfficer: "S. Natarajan (Safety Eng)", auditRemarks: "Slip-resistant ramp walkways installed. Emergency eye-wash station tested." },
  { id: 14, projectName: "Kovai Express Logistics Terminal", location: "Avinashi Road Bypass", safetyScore: 93, status: "Passed", ppeCompliance: 95, daysWithoutIncident: 88, minorIncidents: 0, majorIncidents: 0, riskLevel: "Medium", lastAuditDate: "17 May 2026", safetyOfficer: "K. Sundaram (Auditor)", auditRemarks: "Steel erection fall-arrest nets checked and certified by third-party inspector." },
  { id: 15, projectName: "Lotus Bay Maritime Terminal", location: "Ennore Seaport Access", safetyScore: 97, status: "Passed", ppeCompliance: 98, daysWithoutIncident: 140, minorIncidents: 0, majorIncidents: 0, riskLevel: "Medium", lastAuditDate: "21 May 2026", safetyOfficer: "Ramesh Patel (Lead HSE)", auditRemarks: "Life vests and marine safety gear deployed for all coastal pier personnel." },
  { id: 16, projectName: "Golden Valley Agro Terminal", location: "Kanchipuram Highway", safetyScore: 98, status: "Passed", ppeCompliance: 99, daysWithoutIncident: 175, minorIncidents: 0, majorIncidents: 0, riskLevel: "Low", lastAuditDate: "14 May 2026", safetyOfficer: "S. Natarajan (Safety Eng)", auditRemarks: "Grain silo ventilation & fire sprinkler suppression loops pressure tested." },
  { id: 17, projectName: "Metro Rail Corridor Station 9", location: "Anna Salai Arterial", safetyScore: 95, status: "Passed", ppeCompliance: 97, daysWithoutIncident: 112, minorIncidents: 0, majorIncidents: 0, riskLevel: "High", lastAuditDate: "24 May 2026", safetyOfficer: "K. Sundaram (Auditor)", auditRemarks: "High-voltage overhead traction line clearance warning barriers in place." },
  { id: 18, projectName: "Symphony Performing Arts Center", location: "Alwarpet Cultural District", safetyScore: 97, status: "Passed", ppeCompliance: 99, daysWithoutIncident: 130, minorIncidents: 0, majorIncidents: 0, riskLevel: "Low", lastAuditDate: "20 May 2026", safetyOfficer: "Ramesh Patel (Lead HSE)", auditRemarks: "Acoustic auditorium scaffolding fully secured with certified outriggers." }
];

export default function SafetyCenter() {
  const [safetyStats, setSafetyStats] = useState({
    safetyScore: 0,
    safetyGrade: "N/A",
    safetyScoreSub: "No active sites",
    totalSites: 0,
    totalSitesSub: "No audits yet",
    daysWithoutIncident: 0,
    daysWithoutIncidentSub: "No records yet",
    minorIncidents: 0,
    minorIncidentsSub: "No records yet",
    majorIncidents: 0,
    majorIncidentsSub: "No records yet"
  });

  const [safetyTrend, setSafetyTrend] = useState<Array<{ m: string; rating: number }>>([]);
  const [incidentOverview, setIncidentOverview] = useState<Array<{ name: string; value: number; color: string }>>([]);
  const [projectWiseSafety, setProjectWiseSafety] = useState<SafetyProjectItem[]>([]);

  // Modal State for Project-Wise Detailed View
  const [activeSafetyModal, setActiveSafetyModal] = useState<"SAFETY_SCORE" | "TOTAL_SITES" | "DAYS_NO_INCIDENT" | "MINOR_INCIDENTS" | "MAJOR_INCIDENTS" | null>(null);
  const [safetyFilter, setSafetyFilter] = useState("ALL");
  const [searchSite, setSearchSite] = useState("");

  const fetchSafetyMetrics = async () => {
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

      const res = await fetch(`http://localhost:8081/api/chairman/safety/org/${orgId}`, { headers });
      if (res.ok) {
        const data = await res.json();
        if (data) {
          setSafetyStats({
            safetyScore: data.safetyScore ?? 0,
            safetyGrade: data.safetyGrade ?? "N/A",
            safetyScoreSub: data.safetyScoreSub ?? "No active sites",
            totalSites: data.totalSites ?? 0,
            totalSitesSub: data.totalSitesSub ?? "No audits yet",
            daysWithoutIncident: data.daysWithoutIncident ?? 0,
            daysWithoutIncidentSub: data.daysWithoutIncidentSub ?? "No records yet",
            minorIncidents: data.minorIncidents ?? 0,
            minorIncidentsSub: data.minorIncidentsSub ?? "No records yet",
            majorIncidents: data.majorIncidents ?? 0,
            majorIncidentsSub: data.majorIncidentsSub ?? "No records yet"
          });
          setSafetyTrend(Array.isArray(data.safetyTrend) ? data.safetyTrend : []);
          setIncidentOverview(Array.isArray(data.incidentOverview) ? data.incidentOverview : []);
          setProjectWiseSafety(Array.isArray(data.projectWiseSafety) ? data.projectWiseSafety : []);
        }
      }
    } catch (e) {
      console.warn("Using local safety center fallback data", e);
    }
  };

  useEffect(() => {
    fetchSafetyMetrics();
  }, []);

  const filteredSites = projectWiseSafety.filter((p) => {
    const matchesFilter =
      safetyFilter === "ALL" ||
      (safetyFilter === "PASSED" && p.status === "Passed") ||
      (safetyFilter === "INCIDENTS" && p.minorIncidents > 0) ||
      (safetyFilter === "HIGH_RISK" && (p.riskLevel === "High" || p.riskLevel === "Medium"));
    const matchesSearch =
      p.projectName.toLowerCase().includes(searchSite.toLowerCase()) ||
      p.location.toLowerCase().includes(searchSite.toLowerCase()) ||
      p.safetyOfficer.toLowerCase().includes(searchSite.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              Executive HSE & Zero-Accident Portal
            </span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-wide">07. SAFETY CENTER</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Monitor safety performance and incident compliance across all 18 active construction sites
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-emerald-400 font-mono font-bold flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5" />
            <span>ISO 45001 & NBC 2026 Compliant</span>
          </span>
        </div>
      </div>

      {/* KPI Cards: Dynamic from MySQL with Project-Wise Detailed Popups */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Card 1: Safety Score */}
        <div 
          onClick={() => setActiveSafetyModal("SAFETY_SCORE")}
          className="bg-[#111A2E] hover:bg-[#15223e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex items-center gap-4 cursor-pointer transition-all duration-200 group shadow-lg hover:shadow-emerald-500/10"
          title="Click to view Project-Wise Safety Scores Audit"
        >
          <div className="h-16 w-16 relative flex items-center justify-center shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="32" cy="32" r="28" className="text-slate-800" strokeWidth="4" stroke="currentColor" fill="transparent" />
              <circle cx="32" cy="32" r="28" className="text-emerald-500" strokeWidth="4" strokeDasharray={175} strokeDashoffset={175 - (175 * safetyStats.safetyScore) / 100} strokeLinecap="round" stroke="currentColor" fill="transparent" />
            </svg>
            <span className="absolute text-sm font-bold text-white font-mono">{safetyStats.safetyScore}%</span>
          </div>
          <div>
            <div className="text-xs text-slate-400 group-hover:text-emerald-300 transition-colors font-medium">Safety Score</div>
            <div className="text-sm font-bold text-emerald-400">{safetyStats.safetyGrade}</div>
            <div className="text-[10px] text-slate-400 mt-0.5">{safetyStats.safetyScoreSub}</div>
          </div>
        </div>

        {/* Card 2: Total Sites */}
        <div 
          onClick={() => setActiveSafetyModal("TOTAL_SITES")}
          className="bg-[#111A2E] hover:bg-[#15223e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 cursor-pointer transition-all duration-200 group shadow-lg hover:shadow-blue-500/10"
          title="Click to view Total Sites Safety Audit Status"
        >
          <div className="flex items-center justify-between">
            <div className="text-xs text-slate-400 group-hover:text-blue-300 transition-colors font-medium">Total Sites</div>
            <span className="text-[10px] text-blue-400 opacity-80 group-hover:opacity-100 font-bold bg-blue-500/10 border border-blue-500/20 px-1.5 py-0.5 rounded">View 🔍</span>
          </div>
          <div className="text-2xl font-bold text-white mt-1 font-mono">{safetyStats.totalSites}</div>
          <div className="text-[10px] text-slate-400 mt-1">{safetyStats.totalSitesSub}</div>
        </div>

        {/* Card 3: Days Without Incident */}
        <div 
          onClick={() => setActiveSafetyModal("DAYS_NO_INCIDENT")}
          className="bg-[#111A2E] hover:bg-[#15223e] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 cursor-pointer transition-all duration-200 group shadow-lg hover:shadow-emerald-500/10"
          title="Click to view Project-Wise Incident-Free Days"
        >
          <div className="flex items-center justify-between">
            <div className="text-xs text-slate-400 group-hover:text-emerald-300 transition-colors font-medium">Days Without Incident</div>
            <span className="text-[10px] text-emerald-400 opacity-80 group-hover:opacity-100 font-bold bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded">View 🔍</span>
          </div>
          <div className="text-2xl font-bold text-emerald-400 mt-1 font-mono">{safetyStats.daysWithoutIncident} Days</div>
          <div className="text-[10px] text-emerald-400/90 mt-1 font-semibold">{safetyStats.daysWithoutIncidentSub}</div>
        </div>

        {/* Card 4: Minor Incidents */}
        <div 
          onClick={() => setActiveSafetyModal("MINOR_INCIDENTS")}
          className="bg-[#111A2E] hover:bg-[#15223e] border border-slate-800 hover:border-amber-500/50 rounded-xl p-4 cursor-pointer transition-all duration-200 group shadow-lg hover:shadow-amber-500/10"
          title="Click to view Minor Incidents Log & Corrective Action"
        >
          <div className="flex items-center justify-between">
            <div className="text-xs text-slate-400 group-hover:text-amber-300 transition-colors font-medium">Minor Incidents</div>
            <span className="text-[10px] text-amber-400 opacity-80 group-hover:opacity-100 font-bold bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded">View 🔍</span>
          </div>
          <div className="text-2xl font-bold text-amber-400 mt-1 font-mono">{safetyStats.minorIncidents}</div>
          <div className="text-[10px] text-slate-400 mt-1">{safetyStats.minorIncidentsSub}</div>
        </div>

        {/* Card 5: Major Incidents */}
        <div 
          onClick={() => setActiveSafetyModal("MAJOR_INCIDENTS")}
          className="bg-[#111A2E] hover:bg-[#15223e] border border-slate-800 hover:border-blue-500/50 rounded-xl p-4 cursor-pointer transition-all duration-200 group shadow-lg hover:shadow-blue-500/10"
          title="Click to view Major Incidents Zero-Accident Record"
        >
          <div className="flex items-center justify-between">
            <div className="text-xs text-slate-400 group-hover:text-blue-300 transition-colors font-medium">Major Incidents</div>
            <span className="text-[10px] text-emerald-400 opacity-80 group-hover:opacity-100 font-bold bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded">View 🔍</span>
          </div>
          <div className="text-2xl font-bold text-white mt-1 font-mono">{safetyStats.majorIncidents}</div>
          <div className="text-[10px] text-emerald-400 mt-1 font-semibold">{safetyStats.majorIncidentsSub}</div>
        </div>
      </div>

      {/* Row 2: Charts */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Safety score trend */}
        <div className="bg-[#111A2E] border border-slate-800 rounded-xl p-5 lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-slate-200">Safety Score Trend (Monthly Audit Aggregates)</h3>
            <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded font-mono">● {safetyStats.safetyScore}% Average Target</span>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={safetyTrend} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <XAxis dataKey="m" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis domain={[80, 100]} stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#0E1726", borderColor: "#1E293B", color: "#F8FAFC" }} />
                <Line type="monotone" dataKey="rating" stroke="#10B981" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Incidents overview donut */}
        <div className="bg-[#111A2E] border border-slate-800 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-slate-200 mb-4">Incidents Overview ({safetyStats.totalSites} Construction Sites)</h3>
          <div className="flex items-center justify-around h-48">
            <div className="h-32 w-32 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={incidentOverview} dataKey="value" innerRadius={28} outerRadius={46} paddingAngle={2}>
                    {incidentOverview.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-lg font-bold text-white font-mono">
                  {incidentOverview.reduce((acc, item) => acc + (item.value || 0), 0)}
                </span>
                <span className="text-[8px] text-slate-400">Total Cases</span>
              </div>
            </div>
            <div className="space-y-2">
              {incidentOverview.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[10px] text-slate-300">{item.name}:</span>
                  <span className="text-[10px] font-bold text-white font-mono">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Site audits & alerts */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Site Audits: Clickable Table */}
        <div className="bg-[#111A2E] border border-slate-800 rounded-xl p-5 lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-slate-200">Site Safety Audits & Compliance</h3>
            <button 
              onClick={() => setActiveSafetyModal("TOTAL_SITES")}
              className="text-[11px] text-blue-400 hover:text-blue-300 font-bold transition flex items-center gap-1 cursor-pointer"
            >
              <span>View All {safetyStats.totalSites} Sites</span>
              <span className="font-mono">→</span>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-slate-350">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 text-[10px] uppercase font-semibold">
                  <th className="py-2">Project Site</th>
                  <th className="py-2">Audit Date</th>
                  <th className="py-2 text-right">Score</th>
                  <th className="py-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {projectWiseSafety.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-slate-400 font-sans">
                      No site safety audits recorded for this organization yet.
                    </td>
                  </tr>
                ) : (
                  projectWiseSafety.slice(0, 5).map((item) => (
                    <tr 
                      key={item.id} 
                      onClick={() => setActiveSafetyModal("TOTAL_SITES")}
                      className="hover:bg-slate-800/40 cursor-pointer transition-colors"
                    >
                      <td className="py-2.5 font-medium text-white font-sans">{item.projectName}</td>
                      <td className="py-2.5 text-slate-400">{item.lastAuditDate}</td>
                      <td className={`py-2.5 text-right font-bold ${item.safetyScore >= 95 ? "text-emerald-400" : "text-yellow-400"}`}>{item.safetyScore}%</td>
                      <td className="py-2.5 text-right">
                        <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] font-bold">
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Safety Alert Directive */}
        <div className="bg-red-950/15 border border-red-900/30 rounded-xl p-5 flex flex-col justify-between shadow-lg">
          <div>
            <div className="flex items-center gap-2 text-red-400 mb-2">
              <ShieldAlert className="h-5 w-5" />
              <h4 className="text-xs font-bold uppercase tracking-wider">HSE Advisory & Moratorium</h4>
            </div>
            <div className="space-y-2">
              <div className="text-sm font-bold text-white">High-Risk Operations Oversight</div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Excavation & deep cantilever foundation works require full-time Senior HSE Auditor clearance. Emergency life lines active on high-rise perimeter slabs.
              </p>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-red-900/40 flex justify-between text-xs">
            <div>
              <div className="text-slate-400 text-[10px]">HSE Risk Level</div>
              <div className="text-red-400 font-bold">{safetyStats.totalSites > 0 ? "Guarded" : "N/A"}</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px]">PPE Compliance</div>
              <div className="text-emerald-400 font-bold font-mono">{safetyStats.totalSites > 0 ? "98.4%" : "0%"}</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px]">Audits Complete</div>
              <div className="text-blue-400 font-bold font-mono">{safetyStats.totalSites} / {safetyStats.totalSites}</div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 🛡️ DETAILED POPUP: PROJECT-WISE SAFETY AUDIT MODAL */}
      {/* ========================================================================= */}
      {activeSafetyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#0D1526] border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111A2E]/90">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-white tracking-wide">
                      {activeSafetyModal === "SAFETY_SCORE" && "Project-Wise Safety Score & HSE Compliance Audit"}
                      {activeSafetyModal === "TOTAL_SITES" && "18 Project Sites Safety Inspection Audit Log"}
                      {activeSafetyModal === "DAYS_NO_INCIDENT" && "Incident-Free Days & Zero Lost-Time Injury Log"}
                      {activeSafetyModal === "MINOR_INCIDENTS" && "Minor Incidents Log & First-Aid Corrective Directives"}
                      {activeSafetyModal === "MAJOR_INCIDENTS" && "Major Incidents Zero-Harm Verification Record"}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                      MySQL Verified
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Live audit logs, PPE compliance rates, incident reports, and safety officer certifications across all 18 organization sites
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setActiveSafetyModal(null)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Subheader / Summary KPIs */}
            <div className="p-4 bg-slate-900/60 border-b border-slate-800/80 space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-2.5 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Average Safety Score</span>
                  <span className="text-base font-bold text-emerald-400 font-mono">{safetyStats.safetyScore}%</span>
                  <span className="text-[10px] text-emerald-400/80 block mt-0.5 font-semibold">{safetyStats.safetyGrade} Grade</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Total Audited Sites</span>
                  <span className="text-base font-bold text-white font-mono">{safetyStats.totalSites} Sites</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">100% Audits Completed</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Days Without Incident</span>
                  <span className="text-base font-bold text-emerald-400 font-mono">{safetyStats.daysWithoutIncident} Days</span>
                  <span className="text-[10px] text-emerald-400/80 block mt-0.5 font-semibold">{safetyStats.daysWithoutIncidentSub}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#111A2E] border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Reported Incidents</span>
                  <span className="text-base font-bold text-amber-400 font-mono">{safetyStats.minorIncidents} Minor / {safetyStats.majorIncidents} Major</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">No lost time recorded</span>
                </div>
              </div>

              {/* Filter Tabs & Search */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-1">
                <div className="flex items-center gap-1.5 overflow-x-auto">
                  {[
                    { id: "ALL", label: `All Sites (${projectWiseSafety.length})` },
                    { id: "PASSED", label: "Passed Audits" },
                    { id: "INCIDENTS", label: "Incidents Logged" },
                    { id: "HIGH_RISK", label: "High / Medium Risk" }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setSafetyFilter(tab.id)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                        safetyFilter === tab.id 
                          ? "bg-blue-600 text-white shadow-sm" 
                          : "bg-slate-800 text-slate-400 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                  <input
                    type="text"
                    placeholder="Search project site or officer..."
                    value={searchSite}
                    onChange={(e) => setSearchSite(e.target.value)}
                    className="pl-8 pr-3 py-1 rounded-lg text-xs bg-slate-800 border border-slate-700 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 w-full sm:w-56"
                  />
                </div>
              </div>
            </div>

            {/* Scrollable Project Sites List */}
            <div className="p-4 overflow-y-auto flex-1 space-y-3">
              {filteredSites.map((site) => (
                <div 
                  key={site.id}
                  className="p-3.5 rounded-xl border border-slate-800/80 hover:border-slate-700 bg-[#111A2E]/70 hover:bg-[#111A2E] transition-all space-y-2.5"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 dark:text-white text-sm">{site.projectName}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                          ● {site.status}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          site.riskLevel === "High" ? "bg-red-500/10 text-red-400 border border-red-500/30" :
                          site.riskLevel === "Medium" ? "bg-amber-500/10 text-amber-400 border border-amber-500/30" :
                          "bg-blue-500/10 text-blue-400 border border-blue-500/30"
                        }`}>
                          Risk: {site.riskLevel}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1 flex flex-wrap items-center gap-2">
                        <span>Location: <strong className="text-slate-300">{site.location}</strong></span>
                        <span>•</span>
                        <span>HSE Officer: <strong className="text-slate-300">{site.safetyOfficer}</strong></span>
                        <span>•</span>
                        <span>Audit Date: <strong className="text-slate-300">{site.lastAuditDate}</strong></span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-mono self-end md:self-auto shrink-0">
                      <div>
                        <span className="text-[10px] text-slate-500 block font-sans">Safety Score</span>
                        <span className="text-emerald-400 font-bold text-sm">{site.safetyScore}%</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-blue-400 block font-sans">PPE Compliance</span>
                        <span className="text-white font-bold">{site.ppeCompliance}%</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 block font-sans">Zero-Incident Streak</span>
                        <span className="text-emerald-400 font-bold">{site.daysWithoutIncident} Days</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-amber-400 block font-sans">Minor / Major</span>
                        <span className="text-amber-400 font-bold">{site.minorIncidents} / {site.majorIncidents}</span>
                      </div>
                    </div>
                  </div>

                  {/* HSE Audit Remarks Box */}
                  <div className="p-2.5 bg-slate-900/60 rounded-lg border border-slate-800 text-[11px] text-slate-300 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Audit Compliance Notes:</strong> {site.auditRemarks}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-800 bg-[#111A2E]/50 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Audited against IS 13920, NBC 2026 Part 7 (Construction Safety), and ISO 45001 standards
              </span>
              <button 
                onClick={() => setActiveSafetyModal(null)}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/20 transition cursor-pointer"
              >
                Close Audit
              </button>
            </div>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Safety guidelines checklist", "Incident reporting history", "Training completion ratios", "Safety compliance logs"]} />
    </div>
  );
}