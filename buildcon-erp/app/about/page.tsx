"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight, Award, Building2, Compass, Globe, Layers, ShieldCheck, Target
} from "lucide-react";
import PublicNavbar from "@/components/PublicNavbar";

export default function AboutPage() {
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

  return (
    <main
      className={`min-h-screen font-sans transition-colors duration-300 ${
        isLight ? "light-theme bg-stone-50 text-black" : "bg-[#040406] text-white"
      }`}
    >
      <PublicNavbar theme={theme} onToggleTheme={toggleTheme} />

      {/* ULTRA-LUXURY ARCHITECTURAL SHOWCASE HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 pt-16 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center public-fade-up">
            {/* Left Editorial Statement */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-red-600 via-red-700 to-black text-[10px] font-bold uppercase tracking-[0.25em] !text-white shadow-lg shadow-red-900/30">
                <Globe className="h-3.5 w-3.5" /> Zenelait InfoTech • Est. Global Standard
              </div>

              <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.03]">
                The Private Command <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-600 to-red-800">
                  Behind Iconic Skylines
                </span>
              </h1>

              <p className={`text-base sm:text-lg max-w-xl leading-relaxed font-light ${isLight ? "text-stone-700" : "text-stone-300"}`}>
                Zenelait InfoTech architects bespoke enterprise platforms, institutional capital governance, and high-trust digital ecosystems for premier real estate developers, EPC conglomerates, and global service leaders.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-red-600 via-red-700 to-black hover:brightness-110 !text-white text-xs font-bold uppercase tracking-widest shadow-xl shadow-red-900/30 transition-all duration-300"
                >
                  Schedule Private Briefing <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/products"
                  className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-full border text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                    isLight
                      ? "border-stone-300 text-stone-800 hover:bg-stone-200/60"
                      : "border-white/15 text-white hover:bg-white/5"
                  }`}
                >
                  Explore Suites
                </Link>
              </div>
            </div>

            {/* Right High-Contrast Architectural Frame */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-red-900/40 shadow-2xl shadow-red-950/30 aspect-[4/4.3] bg-black">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85"
                  alt="Luxury modern architectural tower"
                  className="h-full w-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-black/75 backdrop-blur-md border border-white/15 text-white">
                  <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-red-400 font-bold mb-1">
                    Executive Philosophy
                  </div>
                  <div className="text-sm font-semibold leading-snug">
                    &ldquo;Precision software engineered for organizations where every milestone, margin, and reputation matters.&rdquo;
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-COLUMN LUXURY KPI STRIP WITH HAIRLINE DIVIDERS */}
          <div
            className={`mt-14 grid grid-cols-2 lg:grid-cols-4 rounded-2xl border divide-y lg:divide-y-0 lg:divide-x ${
              isLight
                ? "bg-white border-stone-200 divide-stone-200 shadow-sm"
                : "bg-[#09090d] border-white/10 divide-white/10"
            }`}
          >
            {[
              { val: "24+", label: "Executive & Site Portals", sub: "Boardroom to field alignment" },
              { val: "99.9%", label: "Enterprise Availability", sub: "Dedicated isolated tenants" },
              { val: "8", label: "Flagship Cloud Suites", sub: "ERP, HMS, LMS, CRM & Mobility" },
              { val: "360°", label: "Governance Visibility", sub: "Real-time capital & audit trails" },
            ].map((stat) => (
              <div key={stat.label} className="p-6 sm:p-7">
                <div className="text-3xl sm:text-4xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700">
                  {stat.val}
                </div>
                <div className="text-xs font-bold uppercase tracking-wider mt-2">{stat.label}</div>
                <div className={`text-[11px] mt-1 ${isLight ? "text-stone-500" : "text-stone-400"}`}>
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISION & MISSION — REFINED EDITORIAL MONOLITHS */}
      <section className="max-w-7xl mx-auto px-6 py-20 space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 public-fade-up-1">
          <div
            className={`public-smooth-card rounded-3xl p-8 sm:p-12 border relative overflow-hidden ${
              isLight
                ? "bg-white border-stone-200 shadow-sm"
                : "bg-gradient-to-br from-[#0c090b] to-[#050507] border-white/10 hover:border-red-600/40"
            }`}
          >
            <div className="h-1 w-14 bg-gradient-to-r from-red-600 to-black mb-6 rounded-full" />
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-red-500 mb-3">
              <Compass className="h-4 w-4" /> Our Vision
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-4">
              Setting the Global Benchmark for Infrastructure Intelligence
            </h2>
            <p className={`text-sm leading-relaxed ${isLight ? "text-stone-600" : "text-stone-300"}`}>
              To be the premier technology partner for ambitious developers and enterprise groups worldwide—transforming complex capital projects into predictable, transparent, and highly profitable digital operations.
            </p>
          </div>

          <div
            className={`public-smooth-card rounded-3xl p-8 sm:p-12 border relative overflow-hidden ${
              isLight
                ? "bg-white border-stone-200 shadow-sm"
                : "bg-gradient-to-br from-[#14070a] via-[#09080c] to-[#050507] border-red-900/35 hover:border-red-600/55"
            }`}
          >
            <div className="h-1 w-14 bg-gradient-to-r from-red-500 to-red-800 mb-6 rounded-full" />
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-red-500 mb-3">
              <Target className="h-4 w-4" /> Our Mission
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-4">
              Unifying Leadership, Field Execution &amp; Financial Control
            </h2>
            <p className={`text-sm leading-relaxed ${isLight ? "text-stone-600" : "text-stone-300"}`}>
              We deliver customizable, multi-tenant software suites that connect executive chairmen, project directors, finance teams, site engineers, vendors, and clients inside one cohesive, sovereign platform.
            </p>
          </div>
        </div>

        {/* THREE LUXURY PILLARS */}
        <div className="public-fade-up-1">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-red-500 mb-2">
              The Zenelait Standard
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Crafted for High-Trust Enterprises
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Building2 className="h-5 w-5 text-white" />,
                title: "Sovereign Multi-Tenant Architecture",
                desc: "Every organization operates in an isolated, branded environment with custom roles and tailored executive dashboards.",
              },
              {
                icon: <Layers className="h-5 w-5 text-white" />,
                title: "End-to-End Lifecycle Continuity",
                desc: "Seamless continuity from land acquisition and 3D design visualization to procurement, site execution, and client handover.",
              },
              {
                icon: <ShieldCheck className="h-5 w-5 text-white" />,
                title: "Institutional Governance & Audit",
                desc: "Boardroom-grade approval trails, financial variance controls, and real-time portfolio oversight built for scale.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className={`public-smooth-card rounded-2xl p-8 border ${
                  isLight
                    ? "bg-white border-stone-200 shadow-sm hover:border-red-500/40"
                    : "bg-[#09090d] border-white/10 hover:border-red-600/45"
                }`}
              >
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-red-600 to-black flex items-center justify-center shadow-lg shadow-red-900/30 mb-6">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold tracking-tight mb-2.5">{item.title}</h3>
                <p className={`text-xs leading-relaxed ${isLight ? "text-stone-600" : "text-stone-400"}`}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* PRIVATE EXECUTIVE BRIEFING FOOTER BAND */}
        <div
          className={`rounded-3xl border p-8 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 ${
            isLight
              ? "bg-white border-stone-200 shadow-lg"
              : "bg-gradient-to-r from-[#16070a] via-[#09090d] to-black border-red-900/40"
          }`}
        >
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-red-500">
              <Award className="h-3.5 w-3.5" /> Zenelait InfoTech Advisory
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
              Ready to Transform Your Organization?
            </h2>
            <p className={`text-xs sm:text-sm leading-relaxed ${isLight ? "text-stone-600" : "text-stone-300"}`}>
              Connect with our executive team for a private demonstration tailored to your projects, portfolio size, and custom role structure.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-gradient-to-r from-red-600 via-red-700 to-black hover:brightness-110 !text-white text-xs font-bold uppercase tracking-widest shadow-xl shadow-red-900/35 transition-all duration-300"
          >
            Request Executive Briefing <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
