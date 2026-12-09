"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Building2, Landmark, Wrench, Users, Sparkles, ShieldCheck, ArrowRight } from "lucide-react";
import PublicNavbar from "@/components/PublicNavbar";

export default function IndustriesPage() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setTheme(localStorage.getItem("buildcon_theme") || "dark");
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

  const industries = [
    {
      title: "Real Estate & High-Rise Developers",
      desc: "End-to-end RERA milestones, unit sales CRM, agreement payment schedules, live site photo streams, and client snagging portals.",
      roles: ["Chairman", "Sales Executive", "Client Portal", "Finance Director"],
      icon: <Building2 className="h-6 w-6 text-red-400" />,
    },
    {
      title: "Infrastructure & Civil EPC",
      desc: "Multi-site Gantt tracking, predictive delay risk models, BoQ rate reconciliation, and board-level CapEx governance.",
      roles: ["Managing Director", "Project Director", "Project Manager", "Quantity Surveyor"],
      icon: <Landmark className="h-6 w-6 text-blue-400" />,
    },
    {
      title: "Commercial & Industrial Contractors",
      desc: "Daily Site Reports (DSR), 7/14/28-day concrete cube compressive strength logs, NCR closure, and equipment fleet monitoring.",
      roles: ["Construction Manager", "Senior Site Engineer", "QA/QC Engineer", "Site Management"],
      icon: <Wrench className="h-6 w-6 text-emerald-400" />,
    },
    {
      title: "MEP & Trade Subcontractors",
      desc: "Dedicated subcontractor portal for daily crew headcount logs, scope progress in Lakhs ₹, and QS-certified progress claims.",
      roles: ["Subcontractor", "Workforce Manager", "Quantity Surveyor"],
      icon: <Users className="h-6 w-6 text-amber-400" />,
    },
    {
      title: "Architectural & PMC Studios",
      desc: "AI 3D architectural blueprint studio, CAD drawing revision control, clash logs, and Chairman 3D model approvals.",
      roles: ["Project Director", "Chairman", "Senior Site Engineer"],
      icon: <Sparkles className="h-6 w-6 text-purple-400" />,
    },
    {
      title: "Material Suppliers & Ready-Mix Plants",
      desc: "Vendor RFQ quotation bidding, active Purchase Orders, Goods Receipt Notes (GRN), inter-site stock transfers, and settlement tracking.",
      roles: ["Procurement Manager", "Store Manager", "Vendor Portal", "Finance & Accounts"],
      icon: <ShieldCheck className="h-6 w-6 text-cyan-400" />,
    },
  ];

  return (
    <main className={`min-h-screen font-sans transition-colors duration-300 ${isLight ? "light-theme bg-slate-50 text-black" : "bg-[#070b13] text-white"}`}>
      <PublicNavbar theme={theme} onToggleTheme={toggleTheme} />

      <section className="max-w-6xl mx-auto px-6 pt-14 pb-20">
        <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-red-500 mb-2">
          Industries We Serve
        </div>
        <div className="public-fade-up">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
          Built for Every Construction Vertical
        </h1>
        <p className={`text-sm sm:text-base max-w-2xl mb-10 ${isLight ? "text-slate-700" : "text-slate-300"}`}>
          Purpose-built workflows, role permissions, and real-time MySQL telemetry tailored for modern engineering, real estate, and infrastructure enterprises.
        </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 public-fade-up-1">
          {industries.map((ind) => (
            <div
              key={ind.title}
              className={`public-smooth-card rounded-2xl p-6 border flex flex-col justify-between hover:border-red-600/40 ${
                isLight ? "bg-white border-slate-200 shadow-sm hover:shadow-md" : "bg-[#0d1424] border-white/10"
              }`}
            >
              <div>
                <div className="h-12 w-12 rounded-xl bg-white/5 border border-white/10 grid place-items-center mb-4">
                  {ind.icon}
                </div>
                <h2 className="text-base font-bold mb-2">{ind.title}</h2>
                <p className={`text-xs leading-relaxed mb-4 ${isLight ? "text-slate-600" : "text-slate-400"}`}>
                  {ind.desc}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                {ind.roles.map((r) => (
                  <span key={r} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-semibold text-cyan-400">
                    {r}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/contact"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 via-red-700 to-black text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 hover:brightness-110 transition"
          >
            Request Industry Walkthrough <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
