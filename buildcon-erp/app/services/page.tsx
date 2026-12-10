"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight, Building2, CheckCircle2, Layers, Mail, Rocket, ShieldCheck,
  TrendingUp, MapPin, Users, Landmark, HeartPulse, GraduationCap, Receipt, Briefcase, X
} from "lucide-react";
import PublicNavbar from "@/components/PublicNavbar";

interface IndustrySoftware {
  num: string;
  title: string;
  tagline: string;
  category: "Construction & Real Estate" | "Partners & Consultants" | "Enterprise Verticals";
  softwareProvided: string;
  desc: string;
  modules: string[];
  image: string;
  accent: "blue" | "emerald" | "purple" | "red" | "amber" | "cyan";
  icon: React.ReactNode;
}

const ACCENT_STYLES: Record<
  IndustrySoftware["accent"],
  { border: string; iconBg: string; link: string; glow: string }
> = {
  blue: {
    border: "border-blue-500/40 hover:border-blue-400/80",
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-500 shadow-blue-500/30",
    link: "text-cyan-300",
    glow: "hover:shadow-blue-500/20",
  },
  emerald: {
    border: "border-emerald-500/40 hover:border-emerald-400/80",
    iconBg: "bg-gradient-to-br from-emerald-500 to-teal-400 shadow-emerald-500/30",
    link: "text-emerald-300",
    glow: "hover:shadow-emerald-500/20",
  },
  purple: {
    border: "border-violet-500/40 hover:border-violet-400/80",
    iconBg: "bg-gradient-to-br from-violet-500 to-red-700 shadow-violet-500/30",
    link: "text-violet-300",
    glow: "hover:shadow-violet-500/20",
  },
  red: {
    border: "border-red-500/40 hover:border-red-400/80",
    iconBg: "bg-gradient-to-br from-red-600 to-black shadow-red-600/30",
    link: "text-red-300",
    glow: "hover:shadow-red-600/20",
  },
  amber: {
    border: "border-amber-500/40 hover:border-amber-400/80",
    iconBg: "bg-gradient-to-br from-amber-500 to-orange-500 shadow-amber-500/30",
    link: "text-amber-300",
    glow: "hover:shadow-amber-500/20",
  },
  cyan: {
    border: "border-cyan-500/40 hover:border-cyan-400/80",
    iconBg: "bg-gradient-to-br from-cyan-500 to-sky-500 shadow-cyan-500/30",
    link: "text-cyan-300",
    glow: "hover:shadow-cyan-500/20",
  },
};

const forceWhite = (el: HTMLElement | null) => {
  if (!el) return;
  el.style.setProperty("color", "#ffffff", "important");
  el.style.setProperty("-webkit-text-fill-color", "#ffffff", "important");
};

const INDUSTRY_SOFTWARE_LIST: IndustrySoftware[] = [
  {
    num: "01",
    title: "Flat & Apartment Developers",
    tagline: "Build better. Live greater.",
    category: "Construction & Real Estate",
    softwareProvided: "Zenelait Construction ERP + AI CRM",
    desc: "Residential, high-rise and apartment construction ERP with floor-wise BoQ, buyer billing & Client Portal.",
    modules: ["Floor-Wise BoQ", "Buyer Milestone Billing", "Client Portal & Snags"],
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80",
    accent: "blue",
    icon: <Building2 className="h-5 w-5 text-white" />,
  },
  {
    num: "02",
    title: "Plot & Layout Developers",
    tagline: "Plan. Develop. Prosper.",
    category: "Construction & Real Estate",
    softwareProvided: "Zenelait ERP + Sales Ledger",
    desc: "Premium plotted developments & gated layouts with DTCP/CMDA inventory, CapEx & installment ledgers.",
    modules: ["Plot Inventory Ledger", "Infra CapEx Tracking", "Booking & Installments"],
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
    accent: "emerald",
    icon: <MapPin className="h-5 w-5 text-white" />,
  },
  {
    num: "03",
    title: "Construction Building Groups & EPC",
    tagline: "Together We Build.",
    category: "Construction & Real Estate",
    softwareProvided: "Zenelait 24-Role Construction ERP",
    desc: "Turnkey projects, EPC governance, Chairman & MD command, DSR, concrete cube tests & store GRN.",
    modules: ["Chairman & MD Command", "Daily Site Reports", "3-Way PO-GRN Matching"],
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80",
    accent: "purple",
    icon: <Users className="h-5 w-5 text-white" />,
  },
  {
    num: "04",
    title: "Land Sales & Real Estate Promoters",
    tagline: "Maximize Every Acre.",
    category: "Construction & Real Estate",
    softwareProvided: "AI CRM + Investment Tracker",
    desc: "Land bank ROI analytics, broker commission payouts, AI lead scoring, and site-visit pipelines.",
    modules: ["AI Lead Scoring", "Land Bank ROI Tracker", "Broker Payouts"],
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80",
    accent: "red",
    icon: <Landmark className="h-5 w-5 text-white" />,
  },
  {
    num: "05",
    title: "Commercial & IT Park Developers",
    tagline: "Engineered For Scale.",
    category: "Construction & Real Estate",
    softwareProvided: "Zenelait Enterprise ERP",
    desc: "Office towers, malls & warehouses with MEP/HVAC tender bidding, safety audits & CapEx alerts.",
    modules: ["MEP & Tender Bidding", "Safety & NCR Audits", "Cashflow Forecasting"],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
    accent: "cyan",
    icon: <Building2 className="h-5 w-5 text-white" />,
  },
  {
    num: "06",
    title: "Villa, Bungalow & Township Builders",
    tagline: "Crafted Smart Living.",
    category: "Construction & Real Estate",
    softwareProvided: "Construction ERP + AI 3D CAD",
    desc: "AI 3D architectural blueprint previews, custom finish tracking, indents & homeowner portals.",
    modules: ["AI 3D Blueprint Studio", "Custom Finish Tracking", "Homeowner Portal"],
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80",
    accent: "amber",
    icon: <Building2 className="h-5 w-5 text-white" />,
  },
  {
    num: "07",
    title: "Subcontractors, Vendors & Suppliers",
    tagline: "Seamless Site Supply.",
    category: "Partners & Consultants",
    softwareProvided: "Vendor & Subcontractor Portals",
    desc: "RFQ bidding, labour attendance logs, material indents, and transparent progress claim payouts.",
    modules: ["Vendor Bid Portal", "Subcontractor Claims", "GRN & Invoice Sync"],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80",
    accent: "emerald",
    icon: <Layers className="h-5 w-5 text-white" />,
  },
  {
    num: "08",
    title: "Architects, QS & PMC Consultants",
    tagline: "Precision In Every Line.",
    category: "Partners & Consultants",
    softwareProvided: "QS Valuation & QA/QC Suite",
    desc: "Drawing revision control, BoQ rate analysis, contractor bill certification & QA/QC cube logs.",
    modules: ["Drawing Revision Control", "QS BoQ Valuation", "QA/QC Certification"],
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80",
    accent: "blue",
    icon: <ShieldCheck className="h-5 w-5 text-white" />,
  },
  {
    num: "09",
    title: "Hospitals & Healthcare Groups",
    tagline: "Care Workforce Synced.",
    category: "Enterprise Verticals",
    softwareProvided: "Hospital HMS",
    desc: "OPD/IPD admissions, patient medical records, doctor & nursing rosters, pharmacy & automated billing.",
    modules: ["OPD & IPD Records", "Doctor & Nurse Rosters", "Hospital Billing"],
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80",
    accent: "red",
    icon: <HeartPulse className="h-5 w-5 text-white" />,
  },
  {
    num: "10",
    title: "Schools, Colleges & EdTech Institutes",
    tagline: "Smart Learning & Transit.",
    category: "Enterprise Verticals",
    softwareProvided: "LMS + School Cab Telemetry",
    desc: "Online courses, safety assessments, live GPS school bus tracking, and parent safety alerts.",
    modules: ["LMS Assessments", "Live GPS Bus Tracking", "Parent Safety Alerts"],
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80",
    accent: "amber",
    icon: <GraduationCap className="h-5 w-5 text-white" />,
  },
  {
    num: "11",
    title: "Retail, Wholesale & B2B Traders",
    tagline: "Fast GST & Tax Ledgers.",
    category: "Enterprise Verticals",
    softwareProvided: "Billing Software",
    desc: "High-speed GST invoicing, automated tax ledgers, multi-branch POS, and payment reminders.",
    modules: ["GST Invoicing", "Multi-Branch POS", "Tax & Ledger Reports"],
    image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=900&q=80",
    accent: "cyan",
    icon: <Receipt className="h-5 w-5 text-white" />,
  },
  {
    num: "12",
    title: "Corporate HR & Field Mobility Teams",
    tagline: "Empower Every Team.",
    category: "Enterprise Verticals",
    softwareProvided: "HRMS + Rideuu",
    desc: "Enterprise people operations, appraisal workflows, biometric HRMS, and field trip telemetry.",
    modules: ["Biometric HRMS", "Appraisal Workflows", "Field Trip Telemetry"],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
    accent: "purple",
    icon: <Briefcase className="h-5 w-5 text-white" />,
  },
];

export default function ServicesPage() {
  const [theme, setTheme] = useState("dark");
  const [category, setCategory] = useState<
    "All" | "Construction & Real Estate" | "Partners & Consultants" | "Enterprise Verticals"
  >("All");
  const [selectedIndustry, setSelectedIndustry] = useState<IndustrySoftware | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("buildcon_theme") || "dark";
      setTheme(saved);
      document.documentElement.classList.toggle("light-theme", saved === "light");
      document.body.classList.toggle("light-theme", saved === "light");
    }
  }, []);

  useEffect(() => {
    if (!mainRef.current) return;
    mainRef.current.querySelectorAll(".keep-dark-surface").forEach((card) => {
      card.querySelectorAll("h1, h2, h3, p, div, span, a").forEach((node) => {
        if (!node.classList.contains("bg-clip-text")) {
          (node as HTMLElement).style.setProperty("color", "#ffffff", "important");
        }
      });
    });
  }, [theme, category]);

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
  const visible =
    category === "All"
      ? INDUSTRY_SOFTWARE_LIST
      : INDUSTRY_SOFTWARE_LIST.filter((s) => s.category === category);

  return (
    <main ref={mainRef} id="services-page" className={`min-h-screen font-sans transition-colors duration-300 ${isLight ? "bg-slate-50 text-slate-900" : "bg-[#050914] text-white"}`}>
      <style dangerouslySetInnerHTML={{
        __html: `
        #services-page .keep-dark-surface,
        #services-page .keep-dark-surface h1,
        #services-page .keep-dark-surface h2,
        #services-page .keep-dark-surface h3,
        #services-page .keep-dark-surface p,
        #services-page .keep-dark-surface div,
        #services-page .keep-dark-surface span:not(.bg-clip-text),
        #services-page .keep-dark-surface a,
        #services-page .keep-white-text,
        #services-page .keep-white-text * {
          color: #ffffff !important;
        }
      ` }} />
      <PublicNavbar theme={theme} onToggleTheme={toggleTheme} />

      {/* HERO BANNER — DARK PHOTO OVERLAY IN DARK THEME, CRISP LIGHT CANVAS + RIGHT PHOTO IN LIGHT THEME */}
      <section
        className={`no-light-backdrop relative overflow-hidden border-b transition-colors duration-300 ${isLight
          ? "border-slate-200 bg-slate-50 text-slate-900"
          : "keep-dark-surface border-white/10 bg-[#050914] text-white"
          }`}
      >
        <img
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=85"
          alt="Modern residential architecture"
          className={`absolute inset-y-0 right-0 h-full object-cover object-center ${isLight ? "w-full lg:w-[58%] opacity-95" : "w-full opacity-80"
            }`}
        />
        <div
          className="absolute inset-0"
          style={{
            background: isLight
              ? "linear-gradient(to right, #f8fafc 0%, #f8fafc 42%, rgba(248,250,252,0.82) 58%, rgba(248,250,252,0.08) 100%)"
              : "linear-gradient(to right, #050914 0%, rgba(6,12,29,0.90) 55%, rgba(5,9,20,0.22) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: isLight
              ? "linear-gradient(to top, rgba(248,250,252,0.85) 0%, transparent 38%, rgba(248,250,252,0.35) 100%)"
              : "linear-gradient(to top, #050914 0%, transparent 55%, rgba(5,9,20,0.45) 100%)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-10 pb-12">
          <div className="max-w-2xl public-fade-up">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[11px] font-semibold mb-4 ${isLight
                ? "bg-white/95 border-slate-300 text-slate-800 shadow-sm"
                : "bg-white/[0.08] border-white/20 !text-white backdrop-blur-md"
                }`}
            >
              <Building2 className={`h-3.5 w-3.5 ${isLight ? "text-red-600" : "text-cyan-300"}`} />
              Your Trusted Construction Tech Partner
            </div>

            <h1 className={`text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] mb-4 ${isLight ? "text-slate-900" : "!text-white"}`}>
              Software Tailored for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-red-500 to-cyan-500">
                Every
              </span>{" "}
              Industry
            </h1>

            <p className={`text-sm sm:text-base leading-relaxed max-w-xl mb-5 ${isLight ? "text-slate-700 font-medium" : "!text-slate-200"}`}>
              From flat &amp; plot developers, building groups, and land promoters to healthcare, education, and enterprise mobility — discover the Zenelait suite built for your business.
            </p>

            <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold mb-6 ${isLight ? "text-slate-800" : "!text-slate-100"}`}>
              <span className="inline-flex items-center gap-1.5">
                <Rocket className={`h-3.5 w-3.5 ${isLight ? "text-red-600" : "text-cyan-300"}`} /> Build Faster
              </span>
              <span className="opacity-35">|</span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> Operate Smarter
              </span>
              <span className="opacity-35">|</span>
              <span className="inline-flex items-center gap-1.5">
                <TrendingUp className="h-3.5 w-3.5 text-red-500" /> Grow Bigger
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#industry-grid"
                className="keep-white-text inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-red-600 via-red-700 to-black hover:brightness-110 !text-white text-xs font-bold shadow-lg shadow-red-600/30 border border-red-500/40 transition-all duration-300"
              >
                Explore Our Services <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full border text-xs font-bold transition-all duration-300 ${isLight
                  ? "bg-white border-slate-300 text-slate-900 hover:bg-slate-100 shadow-sm"
                  : "bg-white/[0.08] border-white/25 !text-white hover:bg-white/15 backdrop-blur-md"
                  }`}
              >
                Contact Us <Mail className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* FEATURED 3 HERO CARDS — ALWAYS DARK PHOTO BACKDROP WITH WHITE TEXT */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 public-fade-up-1">
            {INDUSTRY_SOFTWARE_LIST.slice(0, 3).map((item) => {
              const st = ACCENT_STYLES[item.accent];
              return (
                <div
                  key={item.num}
                  onClick={() => setSelectedIndustry(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && setSelectedIndustry(item)}
                  className={`keep-dark-surface group cursor-pointer public-smooth-card relative rounded-2xl border overflow-hidden min-h-[205px] flex items-stretch shadow-xl bg-[#081022] ${st.border} ${st.glow}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover object-right transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to right, rgba(7,13,29,0.97) 0%, rgba(9,18,40,0.90) 56%, rgba(9,18,40,0.28) 100%)",
                    }}
                  />

                  <div className="relative z-10 p-5 flex flex-col justify-between w-[80%]">
                    <div>
                      <div ref={forceWhite} className={`h-10 w-10 rounded-xl flex items-center justify-center shadow-lg mb-3.5 ${st.iconBg}`}>
                        {item.icon}
                      </div>
                      <h2 ref={forceWhite} className="keep-white-text text-base font-extrabold tracking-tight leading-snug">
                        {item.title}
                      </h2>
                      <div ref={forceWhite} className="keep-white-text text-[11px] font-semibold mt-0.5 mb-2">
                        {item.tagline}
                      </div>
                      <p ref={forceWhite} className="keep-white-text text-[11px] leading-relaxed line-clamp-2">
                        {item.desc}
                      </p>
                    </div>
                    <span ref={forceWhite} className="keep-white-text mt-3 inline-flex items-center gap-1 text-xs font-bold">
                      Learn More <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ALL INDUSTRIES & VERTICALS DIRECTORY */}
      <section id="industry-grid" className="max-w-7xl mx-auto px-6 py-16 scroll-mt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9 public-fade-up">
          <div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-red-500 mb-1.5">
              Complete Industry Directory
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              We Provide Software Across 12+ Industries
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                "All",
                "Construction & Real Estate",
                "Partners & Consultants",
                "Enterprise Verticals",
              ] as const
            ).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${category === cat
                  ? "keep-white-text bg-gradient-to-r from-red-600 via-red-700 to-black !text-white shadow-lg shadow-red-600/25"
                  : isLight
                    ? "bg-white border border-slate-300 text-slate-700 hover:border-slate-400 hover:text-black"
                    : "bg-white/[0.04] border border-white/10 text-slate-300 hover:bg-white/[0.08] hover:text-white"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* SERVICE CARDS — ALWAYS DARK PHOTO BACKDROP + WHITE TEXT IN BOTH LIGHT & DARK THEMES */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 public-fade-up-1">
          {visible.map((item) => {
            const st = ACCENT_STYLES[item.accent];
            return (
              <div
                key={item.num}
                onClick={() => setSelectedIndustry(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && setSelectedIndustry(item)}
                className={`keep-dark-surface group cursor-pointer public-smooth-card relative rounded-2xl border overflow-hidden min-h-[215px] flex items-stretch shadow-lg bg-[#081022] ${st.border} ${st.glow}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover object-right transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to right, rgba(7,13,29,0.97) 0%, rgba(9,18,40,0.90) 58%, rgba(9,18,40,0.28) 100%)",
                  }}
                />

                <div className="relative z-10 p-5 flex flex-col justify-between w-[82%]">
                  <div>
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className={`h-9 w-9 rounded-xl flex items-center justify-center shadow-md shrink-0 ${st.iconBg}`}>
                        {item.icon}
                      </div>
                      <span ref={forceWhite} className="keep-white-text text-[10px] font-mono font-bold uppercase tracking-wider">
                        {item.softwareProvided}
                      </span>
                    </div>
                    <h3 ref={forceWhite} className="keep-white-text text-base font-extrabold tracking-tight leading-snug">
                      {item.title}
                    </h3>
                    <div ref={forceWhite} className="keep-white-text text-[11px] font-semibold mt-0.5 mb-1.5">
                      {item.tagline}
                    </div>
                    <p ref={forceWhite} className="keep-white-text text-[11px] leading-relaxed line-clamp-2">
                      {item.desc}
                    </p>
                  </div>
                  <span ref={forceWhite} className="keep-white-text mt-3 inline-flex items-center gap-1 text-xs font-bold">
                    Learn More <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Industry Detail Modal */}
      {selectedIndustry && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedIndustry(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl border overflow-hidden shadow-2xl bg-[#0d1424] border-white/15 text-white"
          >
            <div className="relative h-48 w-full bg-slate-900">
              <img
                src={selectedIndustry.image}
                alt={selectedIndustry.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <button
                onClick={() => setSelectedIndustry(null)}
                aria-label="Close modal"
                className="absolute top-3.5 right-3.5 p-2 rounded-full bg-black/55 text-white hover:bg-black/80 transition"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <div className="text-[10px] uppercase tracking-widest text-red-400 font-semibold mb-1">
                  {selectedIndustry.category}
                </div>
                <h3 className="text-xl text-white font-bold" >{selectedIndustry.title}</h3>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-red-600/10 border border-red-600/25 text-xs font-semibold text-red-500">
                <Layers className="h-4 w-4" /> {selectedIndustry.softwareProvided}
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                {selectedIndustry.desc}
              </p>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Included Capabilities
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedIndustry.modules.map((m) => (
                    <span
                      key={m}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border bg-white/5 border-white/10 text-slate-200"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> {m}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3 border-t border-white/10">
                <button
                  onClick={() => setSelectedIndustry(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-white/5"
                >
                  Close
                </button>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 via-red-700 to-black text-white text-xs font-semibold transition hover:brightness-110"
                >
                  Request Demo <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
