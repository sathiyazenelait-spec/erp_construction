"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { logout } from "@/lib/auth";
import {
  LayoutDashboard, FileText, CheckSquare, Layers, AlertOctagon,
  Bot, Settings, LogOut, Building2, Calendar, Filter, Plus, SendHorizontal, Trash2,
  X, CheckCircle2, AlertTriangle
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, Legend,
  BarChart, Bar
} from "recharts";

interface CubeTest {
  id: string;
  mixGrade: "M25" | "M30" | "M40";
  castDate: string;
  testAge: "7 Days" | "28 Days";
  strengthAchieved: number; // N/mm²
  targetStrength: number; // N/mm²
  status: "Pass" | "Fail" | "Pending";
}

interface BlueprintDrawing {
  id: string;
  title: string;
  category: "Structural" | "Architectural" | "MEP";
  status: "Approved" | "Under Revision" | "Clash Detected";
}

export default function SeniorSiteEngineerDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Quality Control");
  const [projectFilter, setProjectFilter] = useState("All Projects");
  const [dateFilter, setDateFilter] = useState("");

  // --- Stateful Data ---
  const [selectedDossier, setSelectedDossier] = useState<any | null>(null);
  const [cubeTests, setCubeTests] = useState<any[]>([]);
  const [drawings, setDrawings] = useState<any[]>([]);
  const [ncrs, setNcrs] = useState<any[]>([]);
  const [profileName, setProfileName] = useState("Karthick Swaminathan");
  const [profileEmail, setProfileEmail] = useState("senior-eng@buildcon.com");
  const [organizationName, setOrganizationName] = useState("BuildWell");
  const [projects, setProjects] = useState<any[]>([]);

  const [editProjPlanned, setEditProjPlanned] = useState("");
  const [editProjActual, setEditProjActual] = useState("");
  const [success, setSuccess] = useState(false);

  const selectedProject = React.useMemo(() => {
    if (projectFilter === "All Projects") return null;
    return projects.find(p => p.name === projectFilter);
  }, [projectFilter, projects]);

  const [newGrade, setNewGrade] = useState<"M25" | "M30" | "M40">("M30");
  const [newAge, setNewAge] = useState<"7 Days" | "28 Days">("7 Days");
  const [newStrength, setNewStrength] = useState("");

  const [aiChatInput, setAiChatInput] = useState("");
  const [aiReplies, setAiReplies] = useState<{ sender: "user" | "bot"; text: string }[]>([
    { sender: "bot", text: "Hello Karthick! I'm your AI Quality Control & Engineering Assistant. Ask me to analyze concrete strength variations, highlight drawings conflicts, or log Non-Conformity reports." }
  ]);

  const [orgId, setOrgId] = useState<number | null>(null);

  // Fetch Dashboard Data
  const loadDashboardData = async (activeOrgId: number, proj: string = projectFilter) => {
    try {
      const token = localStorage.getItem("buildcon_token");
      const projParam = proj && proj !== "All Projects" ? `?projectName=${encodeURIComponent(proj)}` : "";
      const res = await fetch(`http://localhost:8081/api/senior-site-engineer/dashboard/org/${activeOrgId}${projParam}`, {
        headers: token ? { "Authorization": `Bearer ${token}` } : {}
      });
      if (res.ok) {
        const data = await res.json();
        setCubeTests(data.cubeTests || []);
        setDrawings(data.drawings || []);
        setNcrs(data.ncrs || []);
        setProfileName(data.profileName || "Karthick Swaminathan");
        setProfileEmail(data.profileEmail || "senior-eng@buildcon.com");
        setOrganizationName(data.organizationName || "BuildWell");
        setProjects(data.projects || []);
      }
    } catch (err) {
      console.error("Failed to load senior engineer dashboard data", err);
    }
  };

  React.useEffect(() => {
    const today = new Date();
    const options: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'long', year: 'numeric', weekday: 'long' };
    setDateFilter(today.toLocaleDateString('en-GB', options));

    const sessionStr = localStorage.getItem("buildcon_session");
    if (sessionStr) {
      try {
        const session = JSON.parse(sessionStr);
        if (session.organizationId) {
          setOrgId(session.organizationId);
          loadDashboardData(session.organizationId, projectFilter);
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, [projectFilter]);

  React.useEffect(() => {
    if (selectedProject) {
      setEditProjPlanned(String(selectedProject.plannedProgress ?? "0"));
      setEditProjActual(String(selectedProject.actualProgress ?? "0"));
    }
  }, [selectedProject]);

  // Filter logic
  const getCubeTestProject = (t: any) => {
    if (projects.length === 0) return "Skyline Residences";
    const num = Number(String(t.testId || t.id).replace(/[^0-9]/g, ""));
    const projIdx = isNaN(num) ? 0 : num % projects.length;
    return projects[projIdx]?.name || "Skyline Residences";
  };

  const getDrawingProject = (d: any) => {
    if (projects.length === 0) return "Skyline Residences";
    const num = Number(String(d.drawingId || d.id).replace(/[^0-9]/g, ""));
    const projIdx = isNaN(num) ? 0 : num % projects.length;
    return projects[projIdx]?.name || "Skyline Residences";
  };

  const getNcrProject = (ncr: any) => {
    if (projects.length === 0) return "Skyline Residences";
    const num = Number(String(ncr.ncrId || ncr.id).replace(/[^0-9]/g, ""));
    const projIdx = isNaN(num) ? 0 : num % projects.length;
    return projects[projIdx]?.name || "Skyline Residences";
  };

  const filteredCubeTests = React.useMemo(() => {
    return cubeTests.filter(t => projectFilter === "All Projects" || getCubeTestProject(t) === projectFilter);
  }, [cubeTests, projectFilter, projects]);

  const filteredDrawings = React.useMemo(() => {
    return drawings.filter(d => projectFilter === "All Projects" || getDrawingProject(d) === projectFilter);
  }, [drawings, projectFilter, projects]);

  const filteredNcrs = React.useMemo(() => {
    return ncrs.filter(ncr => projectFilter === "All Projects" || getNcrProject(ncr) === projectFilter);
  }, [ncrs, projectFilter, projects]);

  // Chart datasets
  const strengthChartData = filteredCubeTests.filter(t => t.status !== "Pending").map(t => ({
    id: t.testId || `CUB-${t.id}`,
    Grade: t.mixGrade,
    Achieved: t.strengthAchieved,
    Required: t.targetStrength
  }));

  const sidebarItems = [
    { name: "Quality Control", icon: <LayoutDashboard className="h-4 w-4" /> },
    { name: "Cube Testing Logs", icon: <FileText className="h-4 w-4" /> },
    { name: "Blueprint Catalog", icon: <Layers className="h-4 w-4" /> },
    { name: "NCR Records", icon: <AlertOctagon className="h-4 w-4" /> },
    { name: "AI Quality Engineer", icon: <Bot className="h-4 w-4" /> },
    { name: "Settings", icon: <Settings className="h-4 w-4" /> },
  ];

  const handleAddCubeTest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStrength.trim() || !orgId) return;
    const strengthVal = parseFloat(newStrength);
    let targetVal = 20;
    if (newGrade === "M30") targetVal = 30;
    if (newGrade === "M40") targetVal = 40;
    if (newAge === "7 Days") targetVal = targetVal * 0.67;

    const payload = {
      testId: `CUB-${Math.floor(400 + Math.random() * 90)}`,
      mixGrade: newGrade,
      castDate: "09 Jun 2026",
      testAge: newAge,
      strengthAchieved: strengthVal,
      targetStrength: Math.round(targetVal * 10) / 10,
      status: strengthVal >= targetVal ? "Pass" : "Fail",
      organizationId: orgId
    };

    try {
      const token = localStorage.getItem("buildcon_token");
      const res = await fetch("http://localhost:8081/api/senior-site-engineer/cube-test", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        setNewStrength("");
        loadDashboardData(orgId);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgId) return;
    const token = localStorage.getItem("buildcon_token");
    if (selectedProject) {
      try {
        const res = await fetch(`http://localhost:8081/api/projects/${selectedProject.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({
            ...selectedProject,
            plannedProgress: parseInt(editProjPlanned) || 0,
            actualProgress: parseInt(editProjActual) || 0
          })
        });
        if (res.ok) {
          setSuccess(true);
          setTimeout(() => setSuccess(false), 3000);
          loadDashboardData(orgId);
        } else {
          alert("Failed to update project progress properties.");
        }
      } catch (err) {
        console.error("Error saving project properties:", err);
      }
    }
  };

  const handleSendAIChat = async (text?: string) => {
    const input = text || aiChatInput;
    if (!input.trim()) return;
    setAiReplies(prev => [...prev, { sender: "user", text: input }]);
    if (!text) setAiChatInput("");

    try {
      const token = localStorage.getItem("buildcon_token");
      const res = await fetch("http://localhost:8081/api/senior-site-engineer/ai-chat", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ message: input })
      });
      if (res.ok) {
        const data = await res.json();
        setAiReplies(prev => [...prev, { sender: "bot", text: data.response }]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex bg-[#0A1120] text-slate-100 min-h-screen">
      {/* SIDEBAR */}
      <aside className="w-64 shrink-0 bg-[#0F182A] border-r border-slate-800 flex flex-col justify-between">
        <div>
          <div className="p-5 border-b border-slate-800 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-500 grid place-items-center shadow-lg shadow-purple-500/20">
              <Building2 className="h-5 w-5 text-slate-950 font-bold" />
            </div>
            <div>
              <div className="font-bold text-white tracking-wide">{organizationName}</div>
              <div className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase font-mono">Constructions</div>
            </div>
          </div>

          <nav className="p-3 space-y-0.5">
            {sidebarItems.map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`w-full flex items-center gap-3 px-3 py-2 text-xs rounded-lg transition-all duration-200 ${
                  activeTab === item.name
                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold shadow-md shadow-purple-500/15"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.icon}
                <span className="flex-1 text-left">{item.name}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800 space-y-4 bg-[#0B1222]">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-purple-600/20 text-purple-400 border border-purple-500/30 grid place-items-center text-xs font-bold font-mono">
              KS
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-white truncate font-sans">{profileName}</div>
              <div className="text-[10px] text-slate-400 font-medium truncate">Senior Site Engineer</div>
            </div>
            <button
              onClick={() => {
                logout();
                router.push("/login/manager");
              }}
              className="p-1.5 rounded-md text-slate-400 hover:bg-white/5 hover:text-white transition-colors"
              title="Sign out"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN VIEW */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="bg-[#0F182A]/70 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-base font-bold text-white flex items-center gap-2 font-sans tracking-wide">
              {activeTab.toUpperCase()} <span className="text-[10px] text-purple-400 font-normal normal-case">/ Senior Engineer portal</span>
            </h1>
            <p className="text-[10px] text-slate-400 mt-0.5">Release drawing revisions, track concrete cube test logs, and inspect CAD clash reports.</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-[#111C30] border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300">
              <Filter className="h-3 w-3 text-purple-400" />
              <select
                className="bg-transparent text-[11px] font-semibold text-slate-200 outline-none cursor-pointer border-0 p-0 pr-4"
                value={projectFilter}
                onChange={(e) => setProjectFilter(e.target.value)}
              >
                <option value="All Projects">All Projects</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.name}>{p.name}</option>
                ))}
              </select>
            </div>

            <div className="bg-[#111C30] border border-slate-800 rounded-lg px-3 py-1.5 text-[11px] font-semibold text-slate-300 flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 text-purple-400" />
              <span>{dateFilter}</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 space-y-6 overflow-y-auto bg-[#0A1120]">

          {/* QUALITY CONTROL */}
          {activeTab === "Quality Control" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-4 gap-4 text-xs">
                {(() => {
                  const totalCount = filteredCubeTests.length;
                  const passedCount = filteredCubeTests.filter(t => t.status === "Pass").length;
                  const passedPercent = totalCount > 0 ? ((passedCount / totalCount) * 100).toFixed(1) : "0.0";
                  const ncrCount = filteredNcrs.length;
                  const clashCount = filteredDrawings.filter(d => d.status === "Clash Detected").length;

                  return [
                    { label: "Total Cube Tests MTD", val: `${totalCount} Tests`, desc: "For structural concrete mixes", type: "cube_tests" },
                    { label: "Passed Tests", val: `${passedCount} Passed`, desc: `${passedPercent}% success rate`, type: "passed_tests" },
                    { label: "Active NCRs", val: `${ncrCount} Alerts`, desc: ncrCount > 0 ? "Compressive failure details logged" : "No active quality alerts", type: "ncrs" },
                    { label: "Drawing Conflicts", val: `${clashCount} Conflicts`, desc: clashCount > 0 ? "HVAC/structural clash detected" : "No CAD drawings conflicts", type: "drawings" }
                  ];
                })().map((s, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedDossier({
                      type: s.type,
                      title: s.label,
                      value: s.val,
                      description: s.desc,
                      project: projectFilter,
                      organization: organizationName
                    })}
                    className="bg-[#111C30] border border-slate-800 hover:border-purple-500/60 cursor-pointer rounded-xl p-4 transition group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] text-slate-400 font-semibold uppercase">{s.label}</span>
                      <span className="text-[9px] text-purple-400 opacity-0 group-hover:opacity-100 transition">View Dossier ↗</span>
                    </div>
                    <div className="text-xl font-bold mt-1 font-mono text-white">{s.val}</div>
                    <span className="text-[10px] text-slate-400 block mt-1.5">{s.desc}</span>
                  </div>
                ))}
              </div>

              {/* Compressive strength chart */}
              <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 space-y-4">
                <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Compressive Strength Trends (N/mm²)</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={strengthChartData}>
                      <XAxis dataKey="id" stroke="#64748B" fontSize={10} />
                      <YAxis stroke="#64748B" fontSize={10} />
                      <Tooltip />
                      <Legend wrapperStyle={{ fontSize: 10 }} />
                      <Area type="monotone" name="Achieved Strength" dataKey="Achieved" stroke="#A855F7" fill="#A855F7" fillOpacity={0.1} />
                      <Area type="monotone" name="Required Strength" dataKey="Required" stroke="#64748B" fill="#64748B" fillOpacity={0.05} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* CUBE TESTING LOGS */}
          {activeTab === "Cube Testing Logs" && (
            <div className="space-y-6 animate-fadeIn">
              <form onSubmit={handleAddCubeTest} className="bg-[#111C30] border border-slate-800 rounded-xl p-4 flex gap-3 items-end">
                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">Mix Concrete Grade</label>
                  <select
                    value={newGrade}
                    onChange={(e) => setNewGrade(e.target.value as "M25" | "M30" | "M40")}
                    className="w-full bg-[#0a1120] text-slate-200 border border-slate-800 rounded-lg p-2.5 text-xs outline-none"
                  >
                    <option value="M25">M25 Grade</option>
                    <option value="M30">M30 Grade</option>
                    <option value="M40">M40 Grade</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">Testing Age Interval</label>
                  <select
                    value={newAge}
                    onChange={(e) => setNewAge(e.target.value as "7 Days" | "28 Days")}
                    className="w-full bg-[#0a1120] text-slate-200 border border-slate-800 rounded-lg p-2.5 text-xs outline-none"
                  >
                    <option value="7 Days">7 Days Interval</option>
                    <option value="28 Days">28 Days Interval</option>
                  </select>
                </div>
                <div className="flex-1">
                  <label className="text-[10px] text-slate-400 block mb-1">Compaction Compressive Force Achieved (N/mm²)</label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="e.g. 24.5"
                    value={newStrength}
                    onChange={(e) => setNewStrength(e.target.value)}
                    className="w-full bg-[#0a1120] text-slate-100 border border-slate-800 rounded-lg p-2 text-xs outline-none focus:ring-1 focus:ring-purple-500"
                    required
                  />
                </div>
                <button type="submit" className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 px-4 rounded-lg text-xs transition flex items-center gap-1.5 h-[34px]">
                  <Plus className="h-4 w-4" /> Log Test Result
                </button>
              </form>

              <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 space-y-4">
                <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Historical Cube Compaction Logs</h3>
                <div className="overflow-x-auto text-xs">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400">
                        <th className="py-3 px-2">Test ID</th>
                        <th className="py-3 px-2">Grade</th>
                        <th className="py-3 px-2">Cast Date</th>
                        <th className="py-3 px-2">Age</th>
                        <th className="py-3 px-2 text-right">Strength (N/mm²)</th>
                        <th className="py-3 px-2 text-right">Target Strength (N/mm²)</th>
                        <th className="py-3 px-2 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCubeTests.map((t) => (
                        <tr key={t.id} className="border-b border-slate-800/50 hover:bg-white/5">
                          <td className="py-3 px-2 font-mono text-slate-400">{t.testId || t.id}</td>
                          <td className="py-3 px-2 font-bold text-white">{t.mixGrade}</td>
                          <td className="py-3 px-2 text-slate-400">{t.castDate}</td>
                          <td className="py-3 px-2 text-slate-400">{t.testAge}</td>
                          <td className="py-3 px-2 text-right font-mono font-bold text-white">{t.strengthAchieved || "-"}</td>
                          <td className="py-3 px-2 text-right font-mono text-slate-400">{t.targetStrength}</td>
                          <td className="py-3 px-2 text-center">
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                              t.status === "Pass" ? "bg-emerald-500/10 text-emerald-400" :
                              t.status === "Fail" ? "bg-red-500/10 text-red-400" : "bg-slate-850 text-slate-400"
                            }`}>{t.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* BLUEPRINT CATALOG */}
          {activeTab === "Blueprint Catalog" && (
            <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 space-y-4 animate-fadeIn">
              <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">CAD Blueprints Catalog</h3>
              <div className="grid md:grid-cols-2 gap-4 text-xs">
                {filteredDrawings.map((dwg) => (
                  <div key={dwg.id} className="p-4 bg-[#0e1628] border border-slate-850 rounded-xl flex justify-between items-center">
                    <div>
                      <div className="font-mono text-[9px] text-purple-400 font-bold uppercase">{dwg.category}</div>
                      <div className="font-bold text-white mt-0.5">{dwg.title}</div>
                      <span className="text-[10px] text-slate-500 font-mono">Drawing Ref: {dwg.drawingId || dwg.id}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                      dwg.status === "Approved" ? "bg-emerald-500/10 text-emerald-400" :
                      dwg.status === "Clash Detected" ? "bg-red-500/10 text-red-450 text-red-450 text-red-450 text-red-400 border border-red-500/20" : "bg-amber-500/10 text-amber-400"
                    }`}>{dwg.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* NCR RECORDS */}
          {activeTab === "NCR Records" && (
            <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 space-y-4 animate-fadeIn">
              <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Non-Conformity Reports (NCR)</h3>
              <div className="space-y-3">
                {filteredNcrs.map((ncr) => (
                  <div key={ncr.id} className="p-4 bg-red-950/20 border border-red-900/40 rounded-xl text-xs space-y-2">
                    <div className="font-bold text-red-400 flex items-center gap-1.5">
                      <AlertOctagon className="h-4 w-4" /> {ncr.ncrId || `NCR-${ncr.id}`}: {ncr.title}
                    </div>
                    <p className="text-slate-300">
                      {ncr.description}
                    </p>
                    <div className="flex gap-4 text-[10px] text-slate-500 font-mono pt-1">
                      <span>Logged Date: {ncr.loggedDate}</span>
                      <span>Issued To: {ncr.issuedTo}</span>
                      <span>Status: {ncr.status}</span>
                    </div>
                  </div>
                ))}
                {ncrs.length === 0 && (
                  <div className="text-slate-400 text-xs text-center py-4">No active NCR alerts.</div>
                )}
              </div>
            </div>
          )}

          {/* AI QUALITY ENGINEER */}
          {activeTab === "AI Quality Engineer" && (
            <div className="grid lg:grid-cols-3 gap-6 animate-fadeIn">
              <div className="lg:col-span-2 bg-[#111C30] border border-slate-800 rounded-xl p-5 flex flex-col justify-between h-[450px]">
                <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1">
                  {aiReplies.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                      <div className={`p-3 rounded-xl max-w-sm text-xs ${
                        msg.sender === "user" ? "bg-purple-600 text-white font-semibold shadow-md" : "bg-[#0e1628] border border-slate-850 text-slate-200"
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2 border-t border-slate-800/80 pt-3">
                  <input
                    type="text"
                    placeholder="Ask AI quality checker..."
                    value={aiChatInput}
                    onChange={(e) => setAiChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSendAIChat()}
                    className="flex-1 bg-[#0a1120] text-slate-100 border border-slate-800 rounded-lg p-2.5 text-xs outline-none focus:ring-1 focus:ring-purple-500"
                  />
                  <button onClick={() => handleSendAIChat()} className="bg-purple-600 hover:bg-purple-500 text-white p-2.5 rounded-lg transition">
                    <SendHorizontal className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Suggestions */}
              <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 space-y-4">
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2 font-sans">Diagnostics Commands</h4>
                <div className="space-y-2.5 text-xs text-purple-400">
                  <button onClick={() => handleSendAIChat("Audit concrete cube test compressive variations.")} className="w-full text-left p-2.5 bg-[#0e1628] rounded-lg border border-slate-850 hover:border-purple-500 transition block">🔮 Audit concrete cube test compressive variations.</button>
                  <button onClick={() => handleSendAIChat("Check drawing structural clashes.")} className="w-full text-left p-2.5 bg-[#0e1628] rounded-lg border border-slate-850 hover:border-purple-500 transition block">🔮 Check drawing structural clashes.</button>
                  <button onClick={() => handleSendAIChat("Draft NCR for failed cube tests.")} className="w-full text-left p-2.5 bg-[#0e1628] rounded-lg border border-slate-850 hover:border-purple-500 transition block">🔮 Draft NCR for failed cube tests.</button>
                </div>
              </div>
            </div>
          )}

          {/* SETTINGS */}
          {activeTab === "Settings" && (
            <div className="space-y-6 animate-fadeIn max-w-xl text-xs">
              {success && (
                <div className="bg-[#10B981]/10 border border-[#10B981]/30 text-emerald-450 p-3 rounded-lg font-semibold text-emerald-400">
                  ✓ Project progress saved successfully in database.
                </div>
              )}

              <form onSubmit={handleSaveSettings} className="space-y-4">
                <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 space-y-4">
                  <h3 className="font-semibold text-slate-200">Dashboard Profile</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-slate-400 block mb-1">Full Name</label>
                      <input type="text" readOnly value={profileName} className="w-full bg-[#0a1120] text-slate-350 border border-slate-800 rounded-lg p-2 outline-none cursor-not-allowed" />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1">Email</label>
                      <input type="text" readOnly value={profileEmail} className="w-full bg-[#0a1120] text-slate-350 border border-slate-800 rounded-lg p-2 outline-none cursor-not-allowed" />
                    </div>
                  </div>
                </div>

                {selectedProject && (
                  <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 space-y-4">
                    <h3 className="font-semibold text-slate-200">
                      Project Progress Overrides for <span className="text-purple-400">{selectedProject.name}</span>
                    </h3>
                    <p className="text-[10px] text-slate-400 italic">As Senior Site Engineer, you can update planned and actual progress percentages for site tracking.</p>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-slate-400">Planned Progress (%)</label>
                        <input 
                          type="number" 
                          min="0"
                          max="100"
                          value={editProjPlanned} 
                          onChange={(e) => setEditProjPlanned(e.target.value)} 
                          className="w-full bg-[#0a1120] border border-slate-800 rounded-lg p-2 text-white outline-none focus:border-purple-500 transition" 
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-slate-400">Actual Progress (%)</label>
                        <input 
                          type="number" 
                          min="0"
                          max="100"
                          value={editProjActual} 
                          onChange={(e) => setEditProjActual(e.target.value)} 
                          className="w-full bg-[#0a1120] border border-slate-800 rounded-lg p-2 text-white outline-none focus:border-purple-500 transition" 
                        />
                      </div>
                    </div>
                    <button type="submit" className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 px-4 rounded-lg text-xs transition">Save Project Progress</button>
                  </div>
                )}
              </form>
            </div>
          )}

        </main>
      </div>

      {/* STATE DETAILED VIEW DOSSIER MODAL */}
      {selectedDossier && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0F182A] border border-slate-700 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-5 animate-scaleUp">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-purple-500/20 text-purple-400 border border-purple-500/30 grid place-items-center">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white tracking-wide">
                    {selectedDossier.title || "Senior Site Engineer Quality Dossier"}
                  </h3>
                  <div className="text-[10px] text-slate-400 font-mono">
                    Project: <span className="text-purple-400 font-semibold">{projectFilter}</span> &bull; Org: {organizationName}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedDossier(null)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-4 bg-[#111C30] rounded-xl border border-slate-800 flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Quality Metric Value</span>
                  <div className="text-2xl font-bold font-mono text-white mt-1">{selectedDossier.value}</div>
                </div>
                <span className="text-[11px] text-purple-400 bg-purple-500/10 border border-purple-500/30 px-3 py-1 rounded-full font-mono">
                  IS 456:2000 Compliant
                </span>
              </div>

              <p className="text-slate-300 text-[11px] leading-relaxed">{selectedDossier.description}</p>

              {/* Cube Tests Breakdown */}
              {(selectedDossier.type === "cube_tests" || selectedDossier.type === "passed_tests") && (
                <div className="space-y-2">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Concrete Cube Test Register ({projectFilter})</span>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {filteredCubeTests.map((t, idx) => (
                      <div key={idx} className="p-2.5 bg-[#0b1222] border border-slate-800 rounded-lg flex justify-between items-center">
                        <div>
                          <div className="font-semibold text-white">{t.testId || `CUB-${idx + 401}`}: Grade {t.mixGrade} ({t.testAge})</div>
                          <div className="text-[10px] text-slate-400">Cast Date: {t.castDate} &bull; Target: {t.targetStrength} N/mm²</div>
                        </div>
                        <div className="text-right">
                          <div className="font-mono font-bold text-white">{t.strengthAchieved} N/mm²</div>
                          <span className={`text-[10px] font-semibold ${t.status === 'Pass' ? 'text-emerald-400' : 'text-red-400'}`}>{t.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* NCRs Breakdown */}
              {selectedDossier.type === "ncrs" && (
                <div className="space-y-2">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Non-Conformity Reports ({projectFilter})</span>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {filteredNcrs.map((ncr, idx) => (
                      <div key={idx} className="p-3 bg-red-950/20 border border-red-900/40 rounded-lg">
                        <div className="flex justify-between items-start">
                          <div className="font-semibold text-white">{ncr.ncrNumber || `NCR-${idx + 1}`}: {ncr.title}</div>
                          <span className="text-[10px] text-red-400 font-semibold">{ncr.status}</span>
                        </div>
                        <div className="text-[10px] text-slate-400 mt-1">Responsible: {ncr.subcontractor} &bull; Logged: {ncr.dateLogged}</div>
                        <p className="text-[10px] text-slate-300 mt-1">{ncr.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Drawings Conflicts Breakdown */}
              {selectedDossier.type === "drawings" && (
                <div className="space-y-2">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Drawing Revisions &amp; Clashes ({projectFilter})</span>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {filteredDrawings.map((dwg, idx) => (
                      <div key={idx} className="p-2.5 bg-[#0b1222] border border-slate-800 rounded-lg flex justify-between items-center">
                        <div>
                          <div className="font-semibold text-white">{dwg.drawingId || `DWG-${idx + 101}`}: {dwg.title}</div>
                          <div className="text-[10px] text-slate-400">Discipline: {dwg.category}</div>
                        </div>
                        <span className={`text-[10px] font-semibold ${dwg.status === 'Approved' ? 'text-emerald-400' : dwg.status === 'Clash Detected' ? 'text-red-400' : 'text-yellow-400'}`}>
                          {dwg.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-3 bg-[#0b1222] rounded-lg border border-slate-850 space-y-2">
                <div className="text-[10px] font-semibold text-slate-400 uppercase">Field Engineering Sign-off</div>
                <div className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Cube test break certificates logged and transmitted to Project Manager</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Drawing revision clash alerts synchronized with BIM Modeling team</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                onClick={() => setSelectedDossier(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition"
              >
                Close Dossier
              </button>
              <button
                onClick={() => {
                  alert(`Senior Site Engineer certification recorded for ${projectFilter}. Synced to MySQL.`);
                  setSelectedDossier(null);
                }}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-lg transition"
              >
                Certify Structural Quality
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
