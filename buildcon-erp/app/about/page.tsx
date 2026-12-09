"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Eye, Target, Wrench, Workflow, Users, Box, ExternalLink, Sparkles
} from "lucide-react";
import PublicNavbar from "@/components/PublicNavbar";

export default function AboutPage() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("buildcon_theme") || "dark";
      setTheme(saved);
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    if (typeof window !== "undefined") {
      localStorage.setItem("buildcon_theme", next);
      document.documentElement.classList.toggle("light-theme", next === "light");
      document.body.classList.toggle("light-theme", next === "light");
    }
  };

  const isLight = theme === "light";

  return (
    <main className={`min-h-screen font-sans transition-colors duration-300 ${isLight ? "light-theme bg-slate-50 text-black" : "bg-[#070b13] text-white"}`}>
      <PublicNavbar theme={theme} onToggleTheme={toggleTheme} />

      {/* Hero Header */}
      <section className="max-w-6xl mx-auto px-6 pt-14 pb-10">
        <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#FF2E93] mb-2">
          About Zenelait Infotech
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
          Our Vision, Mission &amp; Construction Craft
        </h1>
        <p className={`text-sm sm:text-base max-w-3xl leading-relaxed ${isLight ? "text-slate-700" : "text-slate-300"}`}>
          Built in Chennai and delivered across India and worldwide, Zenelait Infotech engineers multi-tenant cloud ERP,
          AI 3D CAD, and site-to-boardroom execution platforms for modern construction enterprises.
        </p>
      </section>

      <div className="max-w-6xl mx-auto px-6 pb-20 space-y-12">
        {/* Our Vision & Our Mission */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className={`p-6 rounded-2xl border ${isLight ? "bg-white border-slate-200 shadow-sm" : "bg-[#0d1424] border-white/10"}`}>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3">
              <Eye className="h-4 w-4" /> Our Vision
            </div>
            <p className={`text-sm leading-relaxed ${isLight ? "text-slate-700" : "text-slate-300"}`}>
              To become the global digital backbone for construction and infrastructure enterprises — where every blueprint,
              material indent, concrete cube test, and boardroom approval operates in real time with zero blind spots.
            </p>
          </div>
          <div className={`p-6 rounded-2xl border ${isLight ? "bg-white border-slate-200 shadow-sm" : "bg-[#0d1424] border-white/10"}`}>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF2E93] mb-3">
              <Target className="h-4 w-4" /> Our Mission
            </div>
            <p className={`text-sm leading-relaxed ${isLight ? "text-slate-700" : "text-slate-300"}`}>
              Empower builders, EPC contractors, and engineering teams with multi-tenant cloud ERP, AI-driven schedule &amp;
              cost forecasting, and customizable role governance tailored to real site workflows.
            </p>
          </div>
        </section>

        {/* What We Do */}
        <section>
          <h2 className="text-base font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-4">
            <Wrench className="h-4 w-4" /> What We Do
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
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
              <div key={item.title} className={`public-smooth-card p-5 rounded-2xl border ${isLight ? "bg-white border-slate-200 shadow-sm hover:shadow-md" : "bg-[#0d1424] border-white/10 hover:border-cyan-500/40"}`}>
                <div className="font-bold text-sm mb-2">{item.title}</div>
                <p className={`text-xs leading-relaxed ${isLight ? "text-slate-600" : "text-slate-400"}`}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How Work Works */}
        <section>
          <h2 className="text-base font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2 mb-4">
            <Workflow className="h-4 w-4" /> How Work Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { step: "01", title: "Discovery & BoQ Mapping", desc: "We map your tenders, organization hierarchy, and custom roles." },
              { step: "02", title: "Tenant & Role Setup", desc: "Provision isolated MySQL tenant, custom logo, and active features." },
              { step: "03", title: "Site-to-Office Sync", desc: "Connect DSRs, GRNs, cube tests, and QS progress claims live." },
              { step: "04", title: "Executive Telemetry", desc: "Board-ready cash flow, CapEx approvals, and AI insights." },
            ].map((w) => (
              <div key={w.step} className={`p-5 rounded-2xl border ${isLight ? "bg-white border-slate-200 shadow-sm" : "bg-[#0d1424] border-white/10"}`}>
                <div className="text-[10px] font-mono font-bold text-amber-400 mb-1.5">STEP {w.step}</div>
                <div className="font-bold text-sm mb-1.5">{w.title}</div>
                <p className={`text-xs leading-relaxed ${isLight ? "text-slate-600" : "text-slate-400"}`}>{w.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Our Products */}
        <section>
          <h2 className="text-base font-bold uppercase tracking-wider text-blue-400 flex items-center gap-2 mb-4">
            <Box className="h-4 w-4" /> Our Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { name: "Zenelait Construction ERP", desc: "24-role construction & AI platform", href: "/" },
              { name: "AI CRM", desc: "Intelligent lead & pipeline engine", href: "https://ai-crm-zenelait.onrender.com" },
              { name: "HRMS", desc: "Workforce, payroll & attendance", href: "https://hrms-w61t.onrender.com" },
              { name: "LMS", desc: "Corporate & technical learning hub", href: "https://lms-app-b93p.onrender.com/" },
              { name: "School Cab", desc: "SafePassage live fleet tracking", href: "https://safepassage-school-transport.onrender.com/" },
            ].map((prod) => {
              const isExternal = prod.href.startsWith("http");
              return isExternal ? (
                <a
                  key={prod.name}
                  href={prod.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-4 rounded-2xl border transition flex flex-col justify-between ${
                    isLight ? "bg-white border-slate-200 hover:border-blue-500/50" : "bg-[#0d1424] border-white/10 hover:border-blue-400/50"
                  }`}
                >
                  <div>
                    <div className="font-bold text-xs flex items-center justify-between gap-1">
                      <span>{prod.name}</span>
                      <ExternalLink className="h-3 w-3 text-slate-400 shrink-0" />
                    </div>
                    <p className={`text-[11px] mt-1.5 ${isLight ? "text-slate-600" : "text-slate-400"}`}>{prod.desc}</p>
                  </div>
                </a>
              ) : (
                <Link
                  key={prod.name}
                  href={prod.href}
                  className={`p-4 rounded-2xl border transition flex flex-col justify-between ${
                    isLight ? "bg-white border-slate-200 hover:border-blue-500/50" : "bg-[#0d1424] border-white/10 hover:border-blue-400/50"
                  }`}
                >
                  <div>
                    <div className="font-bold text-xs flex items-center justify-between gap-1">
                      <span>{prod.name}</span>
                      <Sparkles className="h-3 w-3 text-[#FF2E93] shrink-0" />
                    </div>
                    <p className={`text-[11px] mt-1.5 ${isLight ? "text-slate-600" : "text-slate-400"}`}>{prod.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
