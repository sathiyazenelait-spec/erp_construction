"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { TrendingUp, UserCheck, GraduationCap, Bus, Building2, ExternalLink, ArrowRight, HeartPulse, Receipt, Smartphone } from "lucide-react";
import PublicNavbar from "@/components/PublicNavbar";

export default function ProductsPage() {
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

  const products = [
    {
      num: "01",
      name: "Hospital HRMS",
      tag: "Healthcare Suite",
      desc: "Shift scheduling, doctor & nursing roster management, hospital payroll, and compliance tracking for clinics and multi-specialty hospitals.",
      href: "#",
      cta: "Demo Link (Coming Soon)",
      external: false,
      isDummy: true,
      icon: <HeartPulse className="h-6 w-6 text-rose-400" />,
      accent: "hover:border-rose-500/50",
    },
    {
      num: "02",
      name: "ERP Construction",
      tag: "Flagship Platform",
      desc: "24-role multi-tenant construction ERP with BoQ, Daily Site Reports (DSR), concrete cube QA/QC, 3-way PO-GRN billing, and AI 3D CAD.",
      href: "/",
      cta: "Open ERP Construction",
      external: false,
      isDummy: false,
      icon: <Building2 className="h-6 w-6 text-[#FF2E93]" />,
      accent: "hover:border-[#FF2E93]/50",
    },
    {
      num: "03",
      name: "LMS",
      tag: "Corporate Learning",
      desc: "Enterprise learning management system for technical safety inductions, assessments, and skill certification.",
      href: "https://lms-app-b93p.onrender.com/",
      cta: "Launch LMS",
      external: true,
      isDummy: false,
      icon: <GraduationCap className="h-6 w-6 text-emerald-400" />,
      accent: "hover:border-emerald-500/50",
    },
    {
      num: "04",
      name: "Billing Software",
      tag: "Finance & GST",
      desc: "Fast GST invoicing, automated tax ledgers, payment reminders, and multi-branch POS & B2B billing workflows.",
      href: "#",
      cta: "Demo Link (Coming Soon)",
      external: false,
      isDummy: true,
      icon: <Receipt className="h-6 w-6 text-cyan-400" />,
      accent: "hover:border-cyan-500/50",
    },
    {
      num: "05",
      name: "AI CRM",
      tag: "Sales Intelligence",
      desc: "Intelligent customer relationship management, automated lead scoring, pipeline velocity, and conversion analytics.",
      href: "https://ai-crm-zenelait.onrender.com",
      cta: "Launch AI CRM",
      external: true,
      isDummy: false,
      icon: <TrendingUp className="h-6 w-6 text-[#FF2E93]" />,
      accent: "hover:border-[#FF2E93]/50",
    },
    {
      num: "06",
      name: "HRMS",
      tag: "People Operations",
      desc: "Workforce automation, biometric attendance, payroll engine, leave approvals, and performance appraisal workflows.",
      href: "https://hrms-w61t.onrender.com",
      cta: "Launch HRMS",
      external: true,
      isDummy: false,
      icon: <UserCheck className="h-6 w-6 text-blue-400" />,
      accent: "hover:border-blue-500/50",
    },
    {
      num: "07",
      name: "Ridu App",
      tag: "Mobile & Mobility",
      desc: "Smart on-demand ride & field mobility application with live route dispatch, trip telemetry, and instant rider notifications.",
      href: "#",
      cta: "Demo Link (Coming Soon)",
      external: false,
      isDummy: true,
      icon: <Smartphone className="h-6 w-6 text-violet-400" />,
      accent: "hover:border-violet-500/50",
    },
    {
      num: "08",
      name: "School Cab",
      tag: "Smart Transit",
      desc: "SafePassage smart school transport tracking, route safety telemetry, live GPS alerts, and parent portal.",
      href: "https://safepassage-school-transport.onrender.com/",
      cta: "Launch School Cab",
      external: true,
      isDummy: false,
      icon: <Bus className="h-6 w-6 text-amber-400" />,
      accent: "hover:border-amber-500/50",
    },
  ];

  return (
    <main className={`min-h-screen font-sans transition-colors duration-300 ${isLight ? "light-theme bg-slate-50 text-black" : "bg-[#070b13] text-white"}`}>
      <PublicNavbar theme={theme} onToggleTheme={toggleTheme} />

      <section className="max-w-6xl mx-auto px-6 pt-14 pb-20">
        <div className="public-fade-up">
          <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-blue-400 mb-2">
            Zenelait Ecosystem • 8 Core Products
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">Our Products</h1>
          <p className={`text-sm sm:text-base max-w-2xl mb-10 ${isLight ? "text-slate-700" : "text-slate-300"}`}>
            A unified suite of cloud-native enterprise applications engineered by Zenelait Infotech for healthcare, construction, learning, billing, CRM, HR, and smart mobility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 public-fade-up-1">
          {products.map((p) => {
            const cardClass = `public-smooth-card rounded-2xl p-6 border flex flex-col justify-between ${p.accent} ${
              isLight ? "bg-white border-slate-200 shadow-sm hover:shadow-md" : "bg-[#0d1424] border-white/10 hover:shadow-xl hover:shadow-black/30"
            }`;
            const inner = (
              <>
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-12 w-12 rounded-xl bg-white/5 border border-white/10 grid place-items-center">
                      {p.icon}
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/5 border border-white/10 text-slate-300">
                      {p.num} • {p.tag}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold mb-2">{p.name}</h2>
                  <p className={`text-xs leading-relaxed ${isLight ? "text-slate-600" : "text-slate-400"}`}>{p.desc}</p>
                </div>
                <div className={`mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${p.isDummy ? "text-amber-400" : "text-[#FF2E93]"}`}>
                  {p.cta} {p.external ? <ExternalLink className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
                </div>
              </>
            );
            if (p.isDummy) {
              return (
                <a
                  key={p.name}
                  href="#coming-soon"
                  onClick={(e) => e.preventDefault()}
                  title="Demo link coming soon"
                  className={cardClass}
                >
                  {inner}
                </a>
              );
            }
            return p.external ? (
              <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" className={cardClass}>
                {inner}
              </a>
            ) : (
              <Link key={p.name} href={p.href} className={cardClass}>
                {inner}
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
