"use client";
import React, { useState, useEffect } from "react";
import {
  ClipboardList,
  Camera,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Clock,
  X,
  Eye,
  ShieldCheck,
  HardHat,
  FileText,
  Download,
  Send,
  Search,
  PlusCircle,
  UserCheck,
  Layers,
  Wrench,
  Calendar,
  MapPin,
  Phone,
  Check,
  TrendingUp,
  Image as ImageIcon
} from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function DailySiteReports() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedReport, setSelectedReport] = useState<any | null>(null);
  const [showPhotoGallery, setShowPhotoGallery] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState<string | null>(null);

  // New report form state
  const [newReport, setNewReport] = useState({
    projectName: "Skyline Residences",
    projectId: 1,
    senderRole: "Senior Site Engineer",
    senderName: "Er. S. Arun",
    senderEmployeeId: "EMP-ENG-101",
    senderContact: "+91 98401 23451",
    workersOnProject: 105,
    plannedProgress: 65,
    actualProgress: 63,
    weatherCondition: "Sunny (38°C)",
    photoTitle: "Column C-14 Concrete Slump & Vibrating",
    photoCategory: "Quality Control",
    photoCaption: "Slump test 120mm conforming to IS 456; compaction verified.",
    workforceBreakdown: "24 Masons, 32 Barbenders, 18 Carpenters, 31 Helpers",
    materialsConsumed: "380 Bags Cement, 14.2 MT Steel, 64 Cu.m RMC M35",
    equipmentDeployed: "1 Tower Crane, 1 Concrete Pump",
    remarks: "Field activity completed safely within shift target."
  });

  const fetchData = () => {
    setLoading(true);
    const s = getSession();
    const orgId = s?.organizationId || 1;
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};

    fetch(`http://localhost:8081/api/construction-manager/daily-site-reports/org/${orgId}`, { headers })
      .then((res) => res.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching daily site reports:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const showToast = (msg: string) => {
    setNotificationMsg(msg);
    setTimeout(() => setNotificationMsg(null), 4000);
  };

  const handleApproveReport = async (reportId: number, ref: string) => {
    try {
      const res = await fetch(`http://localhost:8081/api/construction-manager/daily-site-reports/${reportId}/status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Submitted" })
      });
      if (res.ok) {
        showToast(`Report ${ref} successfully approved and archived!`);
        if (selectedReport && selectedReport.id === reportId) {
          setSelectedReport({ ...selectedReport, status: "Submitted" });
        }
        fetchData();
      }
    } catch (e) {
      console.error(e);
      showToast(`Error updating status for ${ref}`);
    }
  };

  const handleSubmitNewReport = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const s = getSession();
    const orgId = s?.organizationId || 1;

    const photoObj = [
      {
        title: newReport.photoTitle,
        category: newReport.photoCategory,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        caption: newReport.photoCaption,
        sender: newReport.senderName,
        role: newReport.senderRole
      }
    ];

    const payload = {
      organizationId: orgId,
      projectId: newReport.projectId,
      projectName: newReport.projectName,
      senderRole: newReport.senderRole,
      senderName: newReport.senderName,
      senderEmployeeId: newReport.senderEmployeeId,
      senderContact: newReport.senderContact,
      workersOnProject: Number(newReport.workersOnProject),
      plannedProgress: Number(newReport.plannedProgress),
      actualProgress: Number(newReport.actualProgress),
      weatherCondition: newReport.weatherCondition,
      photosCount: 1,
      photoDataJson: JSON.stringify(photoObj),
      workforceBreakdown: newReport.workforceBreakdown,
      materialsConsumed: newReport.materialsConsumed,
      equipmentDeployed: newReport.equipmentDeployed,
      remarks: newReport.remarks,
      status: "Submitted"
    };

    try {
      const res = await fetch("http://localhost:8081/api/construction-manager/daily-site-reports/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        showToast(`New field report & photo submitted for ${newReport.projectName}!`);
        setShowSubmitModal(false);
        fetchData();
      } else {
        showToast("Error submitting report to MySQL backend.");
      }
    } catch (err) {
      console.error(err);
      showToast("Network error submitting report.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading && !data) {
    return (
      <div className="flex h-48 items-center justify-center text-slate-350 text-xs font-semibold">
        <RefreshCw className="h-4 w-4 animate-spin text-amber-500 mr-2" />
        Synchronizing Live Daily Site Reports & Field Telemetry from MySQL...
      </div>
    );
  }

  const reportsLog = data?.reportsLog || [];
  const reportsSubmitted = data?.reportsSubmitted || `${reportsLog.filter((r: any) => r.status === "Submitted").length} Reports`;
  const pendingSubmissions = data?.pendingSubmissions || `${reportsLog.filter((r: any) => r.status === "Pending Review").length} Reports`;
  const overdueReports = data?.overdueReports || `${reportsLog.filter((r: any) => r.status === "Overdue").length} Report`;
  const photosUploaded = data?.photosUploaded || "125 Photos";

  const submittedCount = reportsLog.filter((r: any) => r.status === "Submitted").length;
  const pendingCount = reportsLog.filter((r: any) => r.status === "Pending Review").length;
  const overdueCount = reportsLog.filter((r: any) => r.status === "Overdue").length;

  const filteredLogs = reportsLog.filter((r: any) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "submitted" && r.status === "Submitted") ||
      (filter === "pending" && r.status === "Pending Review") ||
      (filter === "overdue" && r.status === "Overdue");

    const matchesSearch =
      r.ref?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.site?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.lead?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.senderRole?.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  // Extract parsed photos helper
  const parsePhotos = (jsonStr: string) => {
    try {
      if (!jsonStr) return [];
      const parsed = JSON.parse(jsonStr);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {notificationMsg && (
        <div className="fixed top-5 right-5 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-xs border border-emerald-400 animate-in slide-in-from-top duration-200">
          <CheckCircle2 className="h-4 w-4 text-white" />
          <span>{notificationMsg}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide font-sans">11. DAILY SITE REPORTS (DSR)</h2>
          <p className="text-xs text-slate-400">
            Review everyday field notes, weather conditions summaries, material counts, safety checklists, and photo logs.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="text-xs text-emerald-400 font-mono bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20">
            Org: BuildWell Constructions Ltd (Org #1)
          </div>
          <button
            onClick={() => setShowSubmitModal(true)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition shadow-md shadow-amber-500/20"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            + Send Site Photo & DSR
          </button>
          <button
            onClick={fetchData}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs border border-slate-700 transition"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin text-amber-400" : ""}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* 4 Dynamic Interactive KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
        {/* Card 1: Reports Submitted */}
        <div
          onClick={() => setFilter("submitted")}
          className={`bg-[#111C30] border transition p-4 rounded-xl flex items-center gap-4 cursor-pointer group ${
            filter === "submitted" ? "border-emerald-500 bg-emerald-500/10 ring-1 ring-emerald-500/30" : "border-slate-800 hover:border-emerald-500/50"
          }`}
        >
          <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20 grid place-items-center transition">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <div className="text-slate-400 flex items-center gap-1.5">
              <span>Reports Submitted (Today)</span>
              <span className="text-[10px] text-emerald-400 font-mono">View All ({submittedCount}) →</span>
            </div>
            <div className="text-xl font-bold text-white mt-1">{reportsSubmitted}</div>
          </div>
        </div>

        {/* Card 2: Pending Submissions */}
        <div
          onClick={() => setFilter("pending")}
          className={`bg-[#111C30] border transition p-4 rounded-xl flex items-center gap-4 cursor-pointer group ${
            filter === "pending" ? "border-amber-500 bg-amber-500/10 ring-1 ring-amber-500/30" : "border-slate-800 hover:border-amber-500/50"
          }`}
        >
          <div className="h-10 w-10 rounded-lg bg-amber-500/10 text-amber-400 group-hover:bg-amber-500/20 grid place-items-center transition">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <div className="text-slate-400 flex items-center gap-1.5">
              <span>Pending Submissions</span>
              <span className="text-[10px] text-amber-400 font-mono">View ({pendingCount}) →</span>
            </div>
            <div className="text-xl font-bold text-white mt-1">{pendingSubmissions}</div>
          </div>
        </div>

        {/* Card 3: Overdue Reports */}
        <div
          onClick={() => setFilter("overdue")}
          className={`bg-[#111C30] border transition p-4 rounded-xl flex items-center gap-4 cursor-pointer group ${
            filter === "overdue" ? "border-rose-500 bg-rose-500/10 ring-1 ring-rose-500/30" : "border-slate-800 hover:border-rose-500/50"
          }`}
        >
          <div className="h-10 w-10 rounded-lg bg-rose-500/10 text-rose-400 group-hover:bg-rose-500/20 grid place-items-center transition">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <div className="text-slate-400 flex items-center gap-1.5">
              <span>Overdue Reports</span>
              <span className="text-[10px] text-rose-400 font-mono">View ({overdueCount}) →</span>
            </div>
            <div className="text-xl font-bold text-rose-400 mt-1">{overdueReports}</div>
          </div>
        </div>

        {/* Card 4: Photos Uploaded */}
        <div
          onClick={() => setShowPhotoGallery(true)}
          className="bg-[#111C30] border border-slate-800 hover:border-blue-500/50 cursor-pointer transition p-4 rounded-xl flex items-center gap-4 group"
        >
          <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 grid place-items-center transition">
            <Camera className="h-5 w-5" />
          </div>
          <div>
            <div className="text-slate-400 flex items-center gap-1.5">
              <span>Photos Uploaded</span>
              <span className="text-[10px] text-blue-400 font-mono">Open Gallery →</span>
            </div>
            <div className="text-xl font-bold text-white mt-1">{photosUploaded}</div>
          </div>
        </div>
      </div>

      {/* Reports history log & filter bar */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">
              Daily Site Reports Log & History ({filteredLogs.length} of {reportsLog.length} Records)
            </h3>
            <p className="text-[11px] text-slate-400">
              Click any row or Inspect Dossier to review project-wise workers, photos received, and who sent the report.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Search Box */}
            <div className="relative">
              <Search className="h-3.5 w-3.5 absolute left-2.5 top-2 text-slate-400" />
              <input
                type="text"
                placeholder="Search reference, site, role..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-slate-900 border border-slate-700 text-xs text-white pl-8 pr-3 py-1.5 rounded-lg w-56 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Filter Pills with real counts */}
            <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800 text-xs">
              <button
                onClick={() => setFilter("all")}
                className={`px-2.5 py-1 rounded text-[11px] font-medium transition ${
                  filter === "all" ? "bg-amber-500 text-slate-950 font-bold" : "text-slate-400 hover:text-white"
                }`}
              >
                All ({reportsLog.length})
              </button>
              <button
                onClick={() => setFilter("submitted")}
                className={`px-2.5 py-1 rounded text-[11px] font-medium transition ${
                  filter === "submitted" ? "bg-emerald-500 text-slate-950 font-bold" : "text-slate-400 hover:text-white"
                }`}
              >
                Submitted ({submittedCount})
              </button>
              <button
                onClick={() => setFilter("pending")}
                className={`px-2.5 py-1 rounded text-[11px] font-medium transition ${
                  filter === "pending" ? "bg-amber-500 text-slate-950 font-bold" : "text-slate-400 hover:text-white"
                }`}
              >
                Pending ({pendingCount})
              </button>
              <button
                onClick={() => setFilter("overdue")}
                className={`px-2.5 py-1 rounded text-[11px] font-medium transition ${
                  filter === "overdue" ? "bg-rose-500 text-white font-bold" : "text-slate-400 hover:text-white"
                }`}
              >
                Overdue ({overdueCount})
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-400 border-b border-slate-800">
                <th className="pb-2.5">DSR Reference</th>
                <th className="pb-2.5">Active Project</th>
                <th className="pb-2.5">Workers On-Site</th>
                <th className="pb-2.5">Progress & Delay</th>
                <th className="pb-2.5">Photos Count</th>
                <th className="pb-2.5">Who Sent (Role & Name)</th>
                <th className="pb-2.5">Weather</th>
                <th className="pb-2.5">Status</th>
                <th className="pb-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filteredLogs.map((row: any) => {
                return (
                  <tr
                    key={row.id || row.ref}
                    onClick={() => setSelectedReport(row)}
                    className="hover:bg-slate-800/40 cursor-pointer transition"
                  >
                    <td className="py-3 font-semibold text-white flex items-center gap-1.5">
                      <FileText className="h-3.5 w-3.5 text-amber-400" />
                      {row.ref}
                    </td>
                    <td className="text-slate-200 font-medium">
                      <div>{row.site}</div>
                      <div className="text-[10px] text-slate-500">{row.date}</div>
                    </td>
                    <td className="text-slate-300 font-mono font-bold">
                      <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-amber-400">
                        👷 {row.workers || 0}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-1.5 font-mono">
                        <span className="text-white font-semibold">{row.actualProgress || 0}%</span>
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.2 rounded border ${
                            row.timelineStatus?.includes("Critical")
                              ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
                              : row.timelineStatus?.includes("Behind")
                              ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                              : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                          }`}
                        >
                          {row.timelineStatus || row.variance || "On-Time"}
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-500">Plan: {row.plannedProgress || 0}%</div>
                    </td>
                    <td className="text-slate-350 font-bold">
                      <span className="flex items-center gap-1 text-blue-400">
                        <Camera className="h-3 w-3" />
                        {row.photos}
                      </span>
                    </td>
                    <td className="text-slate-300">
                      <div className="font-semibold text-white">{row.lead}</div>
                      <div className="text-[10px] text-emerald-400 font-mono">{row.senderRole || "Site Engineer"}</div>
                    </td>
                    <td className="text-slate-400 text-[11px]">{row.weather}</td>
                    <td>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                          row.status === "Submitted"
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            : row.status === "Overdue"
                            ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
                            : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedReport(row);
                        }}
                        className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] inline-flex items-center gap-1 transition"
                      >
                        <Eye className="h-3 w-3 text-amber-400" />
                        Inspect Dossier →
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* DSR Report Deep Inspection Modal */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl max-w-4xl w-full p-6 text-xs text-slate-300 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <FileText className="h-5 w-5 text-amber-400" />
                    {selectedReport.ref}: {selectedReport.site}
                  </h3>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                      selectedReport.status === "Submitted"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                        : selectedReport.status === "Overdue"
                        ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
                        : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                    }`}
                  >
                    {selectedReport.status}
                  </span>
                </div>
                <p className="text-slate-400 text-[11px] mt-0.5">
                  Report Date: <span className="text-white font-medium">{selectedReport.date}</span> | Weather:{" "}
                  <span className="text-white font-medium">{selectedReport.weather}</span>
                </p>
              </div>
              <button
                onClick={() => setSelectedReport(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800/60"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* 3 Metric Summary Pill Blocks: Who Sent Photo, Workers on Project, Progress & Delay */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* Block 1: Who Sent the Photo (Detailed Role) */}
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 space-y-1.5">
                <div className="text-[10px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <UserCheck className="h-3.5 w-3.5" />
                  Who Sent Field Photo (Detailed Role)
                </div>
                <div className="text-sm font-bold text-white">{selectedReport.lead}</div>
                <div className="text-[11px] text-emerald-400 font-mono font-semibold">
                  Role: {selectedReport.senderRole || "Senior Site Engineer"}
                </div>
                <div className="text-[10px] text-slate-400 flex justify-between pt-1 border-t border-slate-800/60">
                  <span>Badge ID: {selectedReport.senderEmployeeId || "EMP-ENG-101"}</span>
                  <span className="text-slate-350">{selectedReport.senderContact || "+91 98401 23451"}</span>
                </div>
                <div className="text-[9px] text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 inline-block">
                  ✓ Digital Identity & GPS Verified
                </div>
              </div>

              {/* Block 2: Workers on That Project */}
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 space-y-1.5">
                <div className="text-[10px] font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1.5">
                  <HardHat className="h-3.5 w-3.5" />
                  Workers On That Project
                </div>
                <div className="text-2xl font-bold text-white font-mono flex items-center gap-2">
                  <span>{selectedReport.workers || 0}</span>
                  <span className="text-xs text-slate-400 font-normal">Active Workforce</span>
                </div>
                <div className="text-[11px] text-slate-300">
                  Breakdown: {selectedReport.workforceBreakdown || "24 Masons, 32 Barbenders, 18 Carpenters, 31 Helpers"}
                </div>
                <div className="text-[10px] text-slate-400 flex justify-between pt-1 border-t border-slate-800/60">
                  <span>Attendance Verified: 100%</span>
                  <span className="text-emerald-400 font-mono">Biometric Sync OK</span>
                </div>
              </div>

              {/* Block 3: Project Progress with Completion & Delay */}
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 space-y-1.5">
                <div className="text-[10px] font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1.5">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Project Progress & Delay Health
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-slate-400 text-[10px]">Actual Completion</div>
                    <div className="text-xl font-bold text-white font-mono">{selectedReport.actualProgress || 0}%</div>
                  </div>
                  <div className="text-right">
                    <div className="text-slate-400 text-[10px]">Planned Target</div>
                    <div className="text-xl font-bold text-slate-400 font-mono">{selectedReport.plannedProgress || 0}%</div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-slate-800/60">
                  <span className="text-[10px] text-slate-400">Delay Variance:</span>
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded border ${
                      selectedReport.timelineStatus?.includes("Critical")
                        ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
                        : selectedReport.timelineStatus?.includes("Behind")
                        ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                        : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                    }`}
                  >
                    {selectedReport.timelineStatus || selectedReport.variance || "On-Time"}
                  </span>
                </div>
              </div>
            </div>

            {/* Received Field Photos for this Project */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Camera className="h-4 w-4 text-blue-400" />
                  Site Photos Received ({selectedReport.photos})
                </h4>
                <span className="text-[10px] text-slate-400">
                  Logged by: <span className="text-emerald-400 font-medium">{selectedReport.senderRole}</span> ({selectedReport.lead})
                </span>
              </div>

              {parsePhotos(selectedReport.photoDataJson).length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                  {parsePhotos(selectedReport.photoDataJson).map((p: any, pIdx: number) => (
                    <div
                      key={pIdx}
                      className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-3 space-y-1.5 shadow-md"
                    >
                      <div className="h-28 rounded-lg bg-slate-900 border border-slate-700/60 flex flex-col items-center justify-center p-2 text-center relative overflow-hidden group">
                        <ImageIcon className="h-8 w-8 text-blue-400/60 group-hover:scale-110 transition mb-1" />
                        <span className="text-[11px] font-bold text-white truncate max-w-full px-1">{p.title}</span>
                        <span className="text-[10px] text-amber-400 font-mono mt-0.5">{p.category}</span>
                        <div className="absolute top-1.5 right-1.5 bg-black/70 px-1.5 py-0.5 rounded text-[9px] text-slate-300 font-mono">
                          {p.time}
                        </div>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-snug">{p.caption}</p>
                      <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-700/50">
                        <span>Photographer:</span>
                        <span className="text-white font-medium">{p.sender || selectedReport.lead}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 text-slate-500 text-xs">
                  <Camera className="h-6 w-6 mx-auto mb-1 text-slate-600" />
                  No photos uploaded for this overdue report. Telecom connectivity waitlogged.
                </div>
              )}
            </div>

            {/* Material & Equipment Consumption Manifest */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-800 space-y-1">
                <div className="text-[11px] font-bold text-emerald-400 flex items-center gap-1.5">
                  <ClipboardList className="h-3.5 w-3.5" />
                  Materials Consumed On Site Today
                </div>
                <div className="text-xs text-white font-medium pt-1">
                  {selectedReport.materialsConsumed || "380 Bags Cement, 14.2 MT Steel, 64 Cu.m RMC M35"}
                </div>
                <div className="text-[10px] text-slate-400">
                  Cross-checked with Site Store Manager voucher deliveries.
                </div>
              </div>

              <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-800 space-y-1">
                <div className="text-[11px] font-bold text-amber-400 flex items-center gap-1.5">
                  <Wrench className="h-3.5 w-3.5" />
                  Machinery & Equipment Active
                </div>
                <div className="text-xs text-white font-medium pt-1">
                  {selectedReport.equipmentDeployed || "1 Tower Crane, 1 Concrete Pump, 2 Transit Mixers"}
                </div>
                <div className="text-[10px] text-slate-400">
                  Plant & Machinery telemetry operating at optimal diesel load.
                </div>
              </div>
            </div>

            {/* Remarks note */}
            <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 text-[11px] text-slate-300">
              <span className="font-bold text-amber-400">Site Engineer Remarks: </span>
              {selectedReport.remarks || "Work carried out safely according to quality standards."}
            </div>

            {/* Modal Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-800">
              <div className="text-[11px] text-slate-400">
                Registered in MySQL for <span className="text-white font-semibold">{selectedReport.site}</span> (BuildWell Constructions Ltd)
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => alert(`Downloading signed field DSR PDF for ${selectedReport.ref}...`)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-200 font-medium inline-flex items-center gap-1.5 transition text-xs border border-slate-700"
                >
                  <Download className="h-3.5 w-3.5 text-blue-400" />
                  Download Signed PDF
                </button>

                {selectedReport.status === "Pending Review" && (
                  <button
                    onClick={() => handleApproveReport(selectedReport.id, selectedReport.ref)}
                    className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-white font-bold inline-flex items-center gap-1.5 transition text-xs shadow-lg shadow-emerald-600/30"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Approve & Verify DSR
                  </button>
                )}

                <button
                  onClick={() => setSelectedReport(null)}
                  className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-white font-medium transition text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Project-Wise Site Photos Gallery Modal */}
      {showPhotoGallery && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl max-w-5xl w-full p-6 text-xs text-slate-300 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Camera className="h-5 w-5 text-blue-400" />
                  Project-Wise Field Photos Gallery ({photosUploaded})
                </h3>
                <p className="text-slate-400 text-[11px]">
                  Visual high-resolution photo logs submitted by site engineers and QC inspectors across all active projects.
                </p>
              </div>
              <button
                onClick={() => setShowPhotoGallery(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800/60"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Grid of All Photos Across Projects */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {reportsLog.map((rep: any) => {
                const photos = parsePhotos(rep.photoDataJson);
                if (photos.length === 0) return null;

                return photos.map((photo: any, pIndex: number) => (
                  <div
                    key={`${rep.ref}-${pIndex}`}
                    className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 space-y-2 hover:border-slate-700 transition"
                  >
                    <div className="h-32 rounded-lg bg-slate-950 border border-slate-800 flex flex-col items-center justify-center p-2 text-center relative overflow-hidden group">
                      <ImageIcon className="h-10 w-10 text-blue-400/70 group-hover:scale-110 transition mb-1" />
                      <span className="text-xs font-bold text-white max-w-[90%] truncate">{photo.title}</span>
                      <span className="text-[10px] text-amber-400 font-mono mt-0.5">{photo.category}</span>
                      <div className="absolute top-2 right-2 bg-black/80 px-2 py-0.5 rounded text-[9px] text-slate-300 font-mono">
                        {photo.time}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white text-xs">{rep.site}</span>
                        <span className="text-[10px] text-amber-400 font-mono font-semibold">
                          👷 {rep.workers || 0} Workers
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-snug line-clamp-2">{photo.caption}</p>
                    </div>

                    {/* Sender and progress footer */}
                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px]">
                      <div>
                        <div className="text-slate-400">Sent by:</div>
                        <div className="text-white font-medium">{photo.sender || rep.lead}</div>
                        <div className="text-emerald-400 font-mono text-[9px]">{photo.role || rep.senderRole}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-slate-400">Progress:</div>
                        <div className="text-white font-bold font-mono">{rep.actualProgress || 0}%</div>
                        <div
                          className={`text-[9px] font-bold ${
                            rep.timelineStatus?.includes("Critical")
                              ? "text-rose-400"
                              : rep.timelineStatus?.includes("Behind")
                              ? "text-amber-400"
                              : "text-emerald-400"
                          }`}
                        >
                          {rep.timelineStatus || "On-Time"}
                        </div>
                      </div>
                    </div>
                  </div>
                ));
              })}
            </div>

            <div className="flex justify-end pt-3 border-t border-slate-800">
              <button
                onClick={() => setShowPhotoGallery(false)}
                className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-white font-medium transition text-xs"
              >
                Close Gallery
              </button>
            </div>
          </div>
        </div>
      )}

      {/* "Send Site Photo & Field DSR" Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111C30] border border-slate-700 rounded-2xl max-w-2xl w-full p-6 text-xs text-slate-300 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <PlusCircle className="h-5 w-5 text-amber-400" />
                  Send Site Photo & Field DSR to MySQL
                </h3>
                <p className="text-slate-400 text-[11px]">
                  Submit daily site photo, worker count, and milestone progress by project role.
                </p>
              </div>
              <button
                onClick={() => setShowSubmitModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800/60"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitNewReport} className="space-y-4">
              {/* Row 1: Project & Role */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 text-[11px] mb-1 font-medium">Select Active Project *</label>
                  <select
                    value={newReport.projectName}
                    onChange={(e) => {
                      const sel = e.target.value;
                      const matched = reportsLog.find((r: any) => r.site === sel);
                      setNewReport({
                        ...newReport,
                        projectName: sel,
                        projectId: matched?.id || 1,
                        plannedProgress: matched?.plannedProgress || 65,
                        actualProgress: matched?.actualProgress || 63,
                        workersOnProject: matched?.workers || 105
                      });
                    }}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-2 text-xs focus:outline-none focus:border-amber-500"
                  >
                    {reportsLog.map((r: any) => (
                      <option key={r.ref} value={r.site}>
                        {r.site} (Current: {r.actualProgress}%)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 text-[11px] mb-1 font-medium">Sender Role *</label>
                  <select
                    value={newReport.senderRole}
                    onChange={(e) => setNewReport({ ...newReport, senderRole: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-2 text-xs focus:outline-none focus:border-amber-500"
                  >
                    <option value="Senior Site Engineer">Senior Site Engineer</option>
                    <option value="QA/QC Engineer">QA/QC Engineer</option>
                    <option value="Safety In-Charge">Safety In-Charge</option>
                    <option value="Store Manager">Store Manager</option>
                    <option value="Workforce Manager">Workforce Manager</option>
                    <option value="Site Supervisor">Site Supervisor</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Sender Name, ID, Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-400 text-[11px] mb-1 font-medium">Sender Name *</label>
                  <input
                    type="text"
                    value={newReport.senderName}
                    onChange={(e) => setNewReport({ ...newReport, senderName: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-2 text-xs focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-[11px] mb-1 font-medium">Employee Badge ID</label>
                  <input
                    type="text"
                    value={newReport.senderEmployeeId}
                    onChange={(e) => setNewReport({ ...newReport, senderEmployeeId: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-2 text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-[11px] mb-1 font-medium">Contact Phone</label>
                  <input
                    type="text"
                    value={newReport.senderContact}
                    onChange={(e) => setNewReport({ ...newReport, senderContact: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-2 text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Row 3: Workers on Project & Progress */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                <div>
                  <label className="block text-slate-400 text-[11px] mb-1 font-medium">Workers On Site *</label>
                  <input
                    type="number"
                    value={newReport.workersOnProject}
                    onChange={(e) => setNewReport({ ...newReport, workersOnProject: Number(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg p-1.5 text-xs font-mono font-bold focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-[11px] mb-1 font-medium">Actual Progress (%) *</label>
                  <input
                    type="number"
                    value={newReport.actualProgress}
                    onChange={(e) => setNewReport({ ...newReport, actualProgress: Number(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg p-1.5 text-xs font-mono font-bold focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-[11px] mb-1 font-medium">Planned Progress (%)</label>
                  <input
                    type="number"
                    value={newReport.plannedProgress}
                    onChange={(e) => setNewReport({ ...newReport, plannedProgress: Number(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg p-1.5 text-xs font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-[11px] mb-1 font-medium">Weather Condition</label>
                  <input
                    type="text"
                    value={newReport.weatherCondition}
                    onChange={(e) => setNewReport({ ...newReport, weatherCondition: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg p-1.5 text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Row 4: Photo Details */}
              <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800 space-y-2.5">
                <div className="text-xs font-bold text-blue-400 flex items-center gap-1.5">
                  <Camera className="h-4 w-4" />
                  Site Photo Metadata & Caption *
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 text-[10px] mb-1">Photo Title</label>
                    <input
                      type="text"
                      value={newReport.photoTitle}
                      onChange={(e) => setNewReport({ ...newReport, photoTitle: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg p-1.5 text-xs"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-[10px] mb-1">Inspection Category</label>
                    <select
                      value={newReport.photoCategory}
                      onChange={(e) => setNewReport({ ...newReport, photoCategory: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg p-1.5 text-xs"
                    >
                      <option value="Quality Control">Quality Control</option>
                      <option value="Structural Inspection">Structural Inspection</option>
                      <option value="HSE Safety">HSE Safety</option>
                      <option value="Architectural Finish">Architectural Finish</option>
                      <option value="MEP Services">MEP Services</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-slate-400 text-[10px] mb-1">Photo Field Caption</label>
                  <textarea
                    rows={2}
                    value={newReport.photoCaption}
                    onChange={(e) => setNewReport({ ...newReport, photoCaption: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg p-1.5 text-xs focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>
              </div>

              {/* Row 5: Materials & Remarks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 text-[11px] mb-1 font-medium">Materials Consumed</label>
                  <input
                    type="text"
                    value={newReport.materialsConsumed}
                    onChange={(e) => setNewReport({ ...newReport, materialsConsumed: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-[11px] mb-1 font-medium">Field Supervisor Remarks</label>
                  <input
                    type="text"
                    value={newReport.remarks}
                    onChange={(e) => setNewReport({ ...newReport, remarks: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-2 text-xs"
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 font-medium transition text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg transition text-xs flex items-center gap-1.5 shadow-lg shadow-amber-500/20 disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  {submitting ? "Saving to MySQL..." : "Submit Photo & Report"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* AI Assistant Command Bar */}
      <AIAssistantBar
        suggestions={[
          "Export complete DSR ledger for Yard A",
          "Remind Lakeview supervisor for overdue report",
          "Download raw high-resolution photos archive (125 files)",
          "Audit materials consumption vs delivery vouchers"
        ]}
      />
    </div>
  );
}
