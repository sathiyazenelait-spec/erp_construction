"use client";
import React, { useState } from "react";
import {
  X,
  Building2,
  Calendar,
  DollarSign,
  TrendingUp,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  HardHat,
  ShieldCheck,
  Layers,
  FileText,
  Clock,
  Printer,
  Star,
  Users,
  Activity,
  Sparkles,
  Compass,
  Briefcase,
  ChevronRight
} from "lucide-react";
import Link from "next/link";

export interface ProjectDetailData {
  id?: number | string;
  name: string;
  code?: string;
  location?: string;
  locationType?: string;
  client?: string;
  clientName?: string;
  clientEmail?: string;
  clientSatisfactionRating?: number;
  clientReview?: string;
  status?: string;
  budget?: number;
  targetBudget?: number;
  actual?: number;
  actualCost?: number;
  progress?: number;
  actualProgress?: number;
  expectedProgress?: number;
  plannedProgress?: number;
  startDate?: string;
  endDate?: string;
  manager?: string;
  projectManager?: string;
  siteEngineer?: string;
  architectName?: string;
  designPlanName?: string;
  architectSpecName?: string;
  structuralFrame?: string;
  builtupSqft?: number;
  floors?: number;
  aiSuggestedBudget?: number;
  aiEstimatedHours?: number;
  aiHazardWarnings?: string;
  workforceDetails?: string;
  labourCount?: number | string;
  safetyScore?: string | number;
  chairmanRemarks?: string;
  approvedBy?: string;
  approvalDate?: string;
  description?: string;
  issues?: string[];
}

interface ProjectDetailModalProps {
  project: ProjectDetailData | null;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "specs" | "risk">("overview");

  if (!project) return null;

  const budgetVal = project.budget || project.targetBudget || 35000000;
  const actualVal = project.actual || project.actualCost || (budgetVal * 0.74);
  const actualProg = project.actualProgress !== undefined ? project.actualProgress : (project.progress !== undefined ? project.progress : 65);
  const plannedProg = project.plannedProgress !== undefined ? project.plannedProgress : (project.expectedProgress !== undefined ? project.expectedProgress : 70);
  const isDelayed = project.status === "Delayed" || actualProg < plannedProg;
  const variance = actualProg - plannedProg;

  const formatCurrency = (val: number) => {
    if (!val) return "₹ 0.0 Cr";
    if (val >= 10000000) return `₹ ${(val / 10000000).toFixed(2)} Cr`;
    if (val >= 100000) return `₹ ${(val / 100000).toFixed(1)} L`;
    return `₹ ${val.toLocaleString()}`;
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto shadow-2xl shadow-cyan-950/60 p-5 sm:p-7 space-y-6 text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-800">
          <div className="flex items-start gap-3.5">
            <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/40 rounded-xl text-cyan-400 mt-0.5">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-bold text-white tracking-tight">{project.name}</h3>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  project.status === "Delayed" || isDelayed
                    ? "bg-rose-500/10 text-rose-400 border border-rose-500/30"
                    : project.status === "Planning"
                    ? "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                    : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                }`}>
                  {project.status || (isDelayed ? "Delayed" : "On Track")}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-cyan-950/60 border border-cyan-800/40 text-cyan-300">
                  {project.floors ? `${project.floors} Floors` : "Multi-Story"}
                </span>
              </div>
              <div className="text-xs text-slate-400 mt-1.5 flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  {project.location || "Tamil Nadu, India"}
                </span>
                <span>•</span>
                <span className="text-slate-400">ID: PRJ-{project.id || "001"}</span>
                <span>•</span>
                <span className="text-cyan-300 font-mono">
                  {project.builtupSqft ? `${project.builtupSqft.toLocaleString()} sqft` : "25,000 sqft"}
                </span>
                <span>•</span>
                <span className="text-slate-400">{project.locationType || "Metropolitan Area"}</span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-slate-800/80 pb-2 text-xs">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-3 py-1.5 rounded-lg font-semibold transition ${
              activeTab === "overview"
                ? "bg-cyan-500 text-slate-950 font-bold shadow-sm"
                : "text-slate-400 hover:text-white hover:bg-slate-800/50"
            }`}
          >
            Overview & Budget
          </button>
          <button
            onClick={() => setActiveTab("specs")}
            className={`px-3 py-1.5 rounded-lg font-semibold transition ${
              activeTab === "specs"
                ? "bg-cyan-500 text-slate-950 font-bold shadow-sm"
                : "text-slate-400 hover:text-white hover:bg-slate-800/50"
            }`}
          >
            Engineering & Workforce Specs
          </button>
          <button
            onClick={() => setActiveTab("risk")}
            className={`px-3 py-1.5 rounded-lg font-semibold transition ${
              activeTab === "risk"
                ? "bg-cyan-500 text-slate-950 font-bold shadow-sm"
                : "text-slate-400 hover:text-white hover:bg-slate-800/50"
            }`}
          >
            AI Risk & Board Directives
          </button>
        </div>

        {/* Tab 1: Overview & Financial Health */}
        {activeTab === "overview" && (
          <div className="space-y-4">
            {/* 3 KPI Blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-[#101B36] rounded-xl border border-slate-800">
                <span className="text-slate-400 block font-medium mb-1 flex items-center justify-between">
                  Target Budget
                  <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                </span>
                <span className="text-lg font-bold text-white font-mono">{formatCurrency(budgetVal)}</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Approved Allocation</span>
              </div>
              <div className="p-3.5 bg-[#101B36] rounded-xl border border-slate-800">
                <span className="text-slate-400 block font-medium mb-1 flex items-center justify-between">
                  Actual Incurred Cost
                  <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
                </span>
                <span className="text-lg font-bold text-cyan-400 font-mono">{formatCurrency(actualVal)}</span>
                <span className="text-[10px] text-emerald-400 block mt-0.5">
                  {Math.round((actualVal / (budgetVal || 1)) * 100)}% of Budget Absorbed
                </span>
              </div>
              <div className="p-3.5 bg-[#101B36] rounded-xl border border-slate-800">
                <span className="text-slate-400 block font-medium mb-1 flex items-center justify-between">
                  Estimated Profit Margin
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                </span>
                <span className="text-lg font-bold text-emerald-400 font-mono">
                  {formatCurrency(budgetVal - actualVal)}
                </span>
                <span className="text-[10px] text-emerald-400 block mt-0.5">
                  {(((budgetVal - actualVal) / (budgetVal || 1)) * 100).toFixed(1)}% Projected Margin
                </span>
              </div>
            </div>

            {/* Physical Completion Progress Bar */}
            <div className="p-4 bg-[#101B36] rounded-xl border border-slate-800 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-white flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  Physical Milestone Progress (Actual vs Target)
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] text-slate-400">Target: <strong className="text-blue-300 font-mono">{plannedProg}%</strong></span>
                  <span className="text-xs font-mono font-bold text-cyan-400">Actual: {actualProg}%</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${variance >= 0 ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"}`}>
                    {variance >= 0 ? `+${variance}% Ahead` : `${variance}% Lag`}
                  </span>
                </div>
              </div>
              <div className="w-full bg-slate-800/80 h-3 rounded-full overflow-hidden p-0.5">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    isDelayed ? "bg-gradient-to-r from-amber-500 to-rose-500" : "bg-gradient-to-r from-cyan-500 to-emerald-400"
                  }`}
                  style={{ width: `${Math.min(100, Math.max(5, actualProg))}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-slate-400 pt-1">
                <span>Start Date: <strong className="text-slate-200">{project.startDate || "01 Jun 2026"}</strong></span>
                <span>Target Handover: <strong className="text-slate-200">{project.endDate || "31 Dec 2026"}</strong></span>
              </div>
            </div>

            {/* Quick Details Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800/80">
                <span className="text-slate-400 text-[10px] uppercase font-bold block mb-1">Architect</span>
                <span className="text-white font-medium truncate block">{project.architectName || "Sridhar Associates"}</span>
              </div>
              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800/80">
                <span className="text-slate-400 text-[10px] uppercase font-bold block mb-1">Built-up GFA</span>
                <span className="text-cyan-300 font-bold font-mono">{(project.builtupSqft || 25000).toLocaleString()} sqft</span>
              </div>
              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800/80">
                <span className="text-slate-400 text-[10px] uppercase font-bold block mb-1">Floors Extrusion</span>
                <span className="text-white font-bold">{project.floors || 2} Stories</span>
              </div>
              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800/80">
                <span className="text-slate-400 text-[10px] uppercase font-bold block mb-1">AI Est. Effort</span>
                <span className="text-amber-300 font-bold font-mono">{(project.aiEstimatedHours || 2400).toLocaleString()} hrs</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Technical Specs & Workforce */}
        {activeTab === "specs" && (
          <div className="space-y-3.5 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-800/80 space-y-1.5">
                <span className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-cyan-400" />
                  Structural Framing Spec
                </span>
                <p className="text-slate-200 font-medium">
                  {project.structuralFrame || project.designPlanName || "IS 13920 SMRF Ductile Frame + Fe550D High-Yield Rebar Grid"}
                </p>
                <span className="text-[10px] text-slate-400 block">Grade M35 RCC Concrete with seismic joint detailing</span>
              </div>

              <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-800/80 space-y-1.5">
                <span className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-cyan-400" />
                  Architectural Specifications
                </span>
                <p className="text-slate-200 font-medium">
                  {project.architectSpecName || "Double Low-E Acoustic Glazing + Aerated Autoclaved Concrete (AAC) Blocks"}
                </p>
                <span className="text-[10px] text-slate-400 block">High thermal insulation & weather-proof standing seam roofing</span>
              </div>
            </div>

            <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-800/80 space-y-1.5">
              <span className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-cyan-400" />
                Workforce Deployment & Site Crew
              </span>
              <p className="text-slate-200 font-medium">
                {project.workforceDetails || "120 Masons, 95 Carpenters, 48 Bar Benders, 177 General Site Labour (Total Deployed: 440)"}
              </p>
              <div className="flex gap-4 text-[10px] text-slate-400 pt-1">
                <span>Site In-Charge: <strong className="text-slate-200">Rohan Sharma (Sr. Site Eng)</strong></span>
                <span>•</span>
                <span>Safety Officer: <strong className="text-emerald-400">Neha Gupta (EHS Lead)</strong></span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800/80 space-y-1">
                <span className="text-slate-400 text-[10px] uppercase font-bold">HSE Safety Compliance</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" />
                  {project.safetyScore || "98.5% (Zero Lost Time Incidents)"}
                </span>
              </div>
              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800/80 space-y-1">
                <span className="text-slate-400 text-[10px] uppercase font-bold">AI Budget Optimization</span>
                <span className="text-cyan-400 font-bold font-mono">
                  {formatCurrency(project.aiSuggestedBudget || budgetVal * 0.94)}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Risk & Board Directives */}
        {activeTab === "risk" && (
          <div className="space-y-3.5 text-xs">
            <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-800/80 space-y-1.5">
              <span className="text-rose-400 text-[10px] uppercase font-bold flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                AI Hazard Warnings & Site Constraints
              </span>
              <p className="text-slate-200 leading-relaxed">
                {project.aiHazardWarnings || "No critical structural hazards detected. Foundation soil bearing pressure within safe 220 kN/sqm limit. Wet Hessian curing mandatory for shear walls."}
              </p>
            </div>

            <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-800/80 space-y-1.5">
              <span className="text-cyan-400 text-[10px] uppercase font-bold flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
                Chairman & Board Executive Directives
              </span>
              <p className="text-slate-200 italic leading-relaxed">
                &ldquo;{project.chairmanRemarks || "Authorized for ongoing active execution under MD & Executive Board governance. Weekly milestone audits confirmed on schedule."}&rdquo;
              </p>
              <div className="flex gap-4 text-[10px] text-slate-400 pt-1">
                <span>Authorized by: <strong className="text-slate-200">{project.approvedBy || "Dr. S. K. Buildcon (Chairman)"}</strong></span>
                <span>•</span>
                <span>Authorization Date: <strong className="text-slate-200">{project.approvalDate || "15 Jan 2026"}</strong></span>
              </div>
            </div>

            {/* Client feedback if present */}
            {project.clientName && (
              <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-800/80 space-y-1.5">
                <span className="text-amber-400 text-[10px] uppercase font-bold flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5" />
                  Client Portfolio Review: {project.clientName}
                </span>
                <p className="text-slate-300 leading-relaxed">&ldquo;{project.clientReview || "Great civil execution and timely schedule adherence."}&rdquo;</p>
                <div className="text-[10px] text-slate-400">
                  Rating: <strong className="text-amber-400">{project.clientSatisfactionRating || 4.8} / 5.0 ★</strong>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Modal Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
          <Link
            href="/drawings"
            className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition shadow-lg shadow-cyan-900/30"
          >
            <Layers className="w-4 h-4" />
            <span>Open in 3D BIM & CAD Studio</span>
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Dossier</span>
            </button>
            <button
              onClick={onClose}
              className="px-5 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs transition cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
