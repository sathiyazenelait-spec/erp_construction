"use client";
import React from "react";
import {
  X, Eye, Target, Wrench, Workflow, Users, Box, ExternalLink, Sparkles
} from "lucide-react";

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme?: string;
}

export default function AboutModal({ isOpen, onClose, theme = "dark" }: AboutModalProps) {
  if (!isOpen) return null;
  const isLight = theme === "light";

  return (
    <div className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div
        className={`w-full max-w-5xl max-h-[90vh] rounded-3xl border shadow-2xl flex flex-col overflow-hidden ${
          isLight
            ? "bg-white border-slate-200 text-slate-900"
            : "bg-[#0c1220] border-slate-800 text-slate-100"
        }`}
      >
        {/* Header */}
        <div className={`px-6 py-4 border-b flex items-center justify-between ${isLight ? "border-slate-200 bg-slate-50" : "border-slate-800 bg-[#080d18]"}`}>
          <div>
            <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#FF2E93]">
              Zenelait Infotech Private Limited
            </div>
            <h2 className="text-lg font-extrabold tracking-tight">About Us — Vision, Mission &amp; Craft</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl border border-white/10 hover:bg-white/10 text-slate-400 hover:text-white transition"
            aria-label="Close About"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Our Vision & Our Mission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className={`p-5 rounded-2xl border ${isLight ? "bg-slate-50 border-slate-200" : "bg-[#11192d] border-white/10"}`}>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">
                <Eye className="h-4 w-4" /> Our Vision
              </div>
              <p className={`text-xs sm:text-sm leading-relaxed ${isLight ? "text-slate-700" : "text-slate-300"}`}>
                To become the global digital backbone for construction and infrastructure enterprises — where every blueprint,
                material indent, concrete cube test, and boardroom approval operates in real time with zero blind spots.
              </p>
            </div>
            <div className={`p-5 rounded-2xl border ${isLight ? "bg-slate-50 border-slate-200" : "bg-[#11192d] border-white/10"}`}>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF2E93] mb-2">
                <Target className="h-4 w-4" /> Our Mission
              </div>
              <p className={`text-xs sm:text-sm leading-relaxed ${isLight ? "text-slate-700" : "text-slate-300"}`}>
                Empower builders, EPC contractors, and engineering teams with multi-tenant cloud ERP, AI-driven schedule &amp;
                cost forecasting, and customizable role governance tailored to real site workflows.
              </p>
            </div>
          </div>

          {/* What We Do */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-3">
              <Wrench className="h-4 w-4" /> What We Do
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  title: "Construction ERP Engineering",
                  desc: "24+ role-specific portals spanning Chairman, Directors, PMs, QS, Site Engineers, QA/QC, Stores, Vendors, and Clients.",
                },
                {
                  title: "AI 3D CAD & Forecasting",
                  desc: "Automated pre-project cost estimation, predictive delay risk modeling, and generative 3D architectural blueprints.",
                },
                {
                  title: "Custom SaaS & Enterprise Cloud",
                  desc: "Multi-tenant MySQL isolation, customizable organization packages, and end-to-end ERP deployment & support.",
                },
              ].map((item) => (
                <div key={item.title} className={`p-4 rounded-xl border ${isLight ? "bg-white border-slate-200" : "bg-[#080d18] border-white/10"}`}>
                  <div className="font-bold text-xs sm:text-sm mb-1">{item.title}</div>
                  <p className={`text-xs leading-relaxed ${isLight ? "text-slate-600" : "text-slate-400"}`}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* How Work Works */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2 mb-3">
              <Workflow className="h-4 w-4" /> How Work Works
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              {[
                { step: "01", title: "Discovery & BoQ Mapping", desc: "We map your tenders, organization hierarchy, and custom roles." },
                { step: "02", title: "Tenant & Role Setup", desc: "Provision isolated MySQL tenant, custom logo, and active features." },
                { step: "03", title: "Site-to-Office Sync", desc: "Connect DSRs, GRNs, cube tests, and QS progress claims live." },
                { step: "04", title: "Executive Telemetry", desc: "Board-ready cash flow, CapEx approvals, and AI insights." },
              ].map((w) => (
                <div key={w.step} className={`p-4 rounded-xl border ${isLight ? "bg-slate-50 border-slate-200" : "bg-[#080d18] border-white/10"}`}>
                  <div className="text-[10px] font-mono font-bold text-amber-400 mb-1">STEP {w.step}</div>
                  <div className="font-bold text-xs mb-1">{w.title}</div>
                  <p className={`text-[11px] leading-relaxed ${isLight ? "text-slate-600" : "text-slate-400"}`}>{w.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Our Products */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-blue-400 flex items-center gap-2 mb-3">
              <Box className="h-4 w-4" /> Our Products
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {[
                { name: "Zenelait Construction ERP", desc: "24-role construction & AI platform", href: "#home" },
                { name: "AI CRM", desc: "Intelligent lead & pipeline engine", href: "https://ai-crm-zenelait.onrender.com" },
                { name: "HRMS", desc: "Workforce, payroll & attendance", href: "https://hrms-w61t.onrender.com" },
                { name: "LMS", desc: "Corporate & technical learning hub", href: "https://lms-app-b93p.onrender.com/" },
                { name: "School Cab", desc: "SafePassage live fleet tracking", href: "https://safepassage-school-transport.onrender.com/" },
              ].map((prod) => {
                const isExternal = prod.href.startsWith("http");
                return (
                  <a
                    key={prod.name}
                    href={prod.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    onClick={!isExternal ? onClose : undefined}
                    className={`p-3.5 rounded-xl border transition flex flex-col justify-between ${
                      isLight
                        ? "bg-slate-50 border-slate-200 hover:border-blue-500/50"
                        : "bg-[#080d18] border-white/10 hover:border-blue-400/50"
                    }`}
                  >
                    <div>
                      <div className="font-bold text-xs flex items-center justify-between gap-1">
                        <span>{prod.name}</span>
                        {isExternal ? <ExternalLink className="h-3 w-3 text-slate-400 shrink-0" /> : <Sparkles className="h-3 w-3 text-[#FF2E93] shrink-0" />}
                      </div>
                      <p className={`text-[11px] mt-1 ${isLight ? "text-slate-600" : "text-slate-400"}`}>{prod.desc}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
