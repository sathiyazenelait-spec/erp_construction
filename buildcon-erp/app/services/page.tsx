"use client";
import React, { useEffect, useState } from "react";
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
  accent: "blue" | "emerald" | "purple" | "pink" | "amber" | "cyan";
  icon: React.ReactNode;
}

const ACCENT_STYLES: Record<
  IndustrySoftware["accent"],
  { border: string; iconBg: string; link: string; glow: string }
> = {
  blue: {
    border: "border-blue-500/35 hover:border-blue-400/70",
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-500 shadow-blue-500/30",
    link: "text-cyan-400",
    glow: "hover:shadow-blue-500/15",
  },
  emerald: {
    border: "border-emerald-500/35 hover:border-emerald-400/70",
    iconBg: "bg-gradient-to-br from-emerald-500 to-teal-400 shadow-emerald-500/30",
    link: "text-emerald-400",
    glow: "hover:shadow-emerald-500/15",
  },
  purple: {
    border: "border-violet-500/35 hover:border-violet-400/70",
    iconBg: "bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-violet-500/30",
    link: "text-violet-400",
    glow: "hover:shadow-violet-500/15",
  },
  pink: {
    border: "border-pink-500/35 hover:border-pink-400/70",
    iconBg: "bg-gradient-to-br from-[#FF2E93] to-rose-500 shadow-pink-500/30",
    link: "text-[#FF2E93]",
    glow: "hover:shadow-pink-500/15",
  },
  amber: {
    border: "border-amber-500/35 hover:border-amber-400/70",
    iconBg: "bg-gradient-to-br from-amber-500 to-orange-500 shadow-amber-500/30",
    link: "text-amber-400",
    glow: "hover:shadow-amber-500/15",
  },
  cyan: {
    border: "border-cyan-500/35 hover:border-cyan-400/70",
    iconBg: "bg-gradient-to-br from-cyan-500 to-sky-500 shadow-cyan-500/30",
    link: "text-cyan-400",
    glow: "hover:shadow-cyan-500/15",
  },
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
    accent: "pink",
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
    softwareProvided: "Hospital HRMS",
    desc: "Doctor & nursing shift rosters, biometric attendance, leave approvals, and hospital payroll.",
    modules: ["Doctor & Nurse Rosters", "Shift & Leave Engine", "Hospital Payroll"],
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80",
    accent: "pink",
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
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80",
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
    softwareProvided: "HRMS + Ridu App",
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
  const visible =
    category === "All"
      ? INDUSTRY_SOFTWARE_LIST
      : INDUSTRY_SOFTWARE_LIST.filter((s) => s.category === category);

  return (
    <main
      className={`min-h-screen font-sans transition-colors duration-300 ${isLight ? "light-theme bg-slate-50 text-black" : "bg-[#050914] text-white"
        }`}
    >
      <PublicNavbar theme={theme} onToggleTheme={toggleTheme} />

      {/* HERO BANNER — ARCHITECTURAL SPLIT WITH SEAMLESS GRADIENT BLEND */}
      <section className="relative overflow-hidden border-b border-white/10">
        {/* Right-side Architectural Image with Smooth Left-to-Right Blend */}
        <div
          className="absolute inset-0 bg-cover bg-right bg-no-repeat"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=85)",
          }}
        />
        <div
          className={`absolute inset-0 ${isLight
            ? "bg-gradient-to-r from-slate-50 via-slate-50/95 to-slate-50/30"
            : "bg-gradient-to-r from-[#050914] via-[#060c1d]/92 to-[#050914]/25"
            }`}
        />
        <div
          className={`absolute inset-0 ${isLight
            ? "bg-gradient-to-t from-slate-50 via-transparent to-slate-50/40"
            : "bg-gradient-to-t from-[#050914] via-transparent to-[#050914]/50"
            }`}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-14 pb-16">
          <div className="max-w-2xl public-fade-up">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[11px] font-semibold mb-6 ${isLight
                ? "bg-white/90 border-slate-300 text-slate-700 shadow-sm"
                : "bg-white/[0.06] border-white/15 text-slate-200 backdrop-blur-md"
                }`}
            >
              <Building2 className="h-3.5 w-3.5 text-cyan-400" />
              Your Trusted Construction Tech Partner
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] mb-5">
              Software Tailored for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500">
                Every
              </span>{" "}
              Industry
            </h1>

            <p className={`text-sm sm:text-base leading-relaxed max-w-xl mb-6 ${isLight ? "text-slate-700" : "text-slate-300"}`}>
              From flat &amp; plot developers, building groups, and land promoters to healthcare, education, and enterprise mobility — discover the Zenelait suite built for your business.
            </p>

            {/* 3 Inline Highlights */}
            <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold mb-8 ${isLight ? "text-slate-700" : "text-slate-200"}`}>
              <span className="inline-flex items-center gap-1.5">
                <Rocket className="h-3.5 w-3.5 text-cyan-400" /> Build Faster
              </span>
              <span className="opacity-30">|</span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> Operate Smarter
              </span>
              <span className="opacity-30">|</span>
              <span className="inline-flex items-center gap-1.5">
                <TrendingUp className="h-3.5 w-3.5 text-violet-400" /> Grow Bigger
              </span>
            </div>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#industry-grid"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 text-white text-xs font-bold shadow-lg shadow-blue-600/30 transition-all duration-300"
              >
                Explore Our Services <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full border text-xs font-bold transition-all duration-300 ${isLight
                  ? "bg-white border-slate-300 text-slate-800 hover:bg-slate-100"
                  : "bg-white/[0.04] border-white/20 text-white hover:bg-white/10 backdrop-blur-md"
                  }`}
              >
                Contact Us <Mail className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* FEATURED 3 HERO CARDS (MATCHING REFERENCE GLASS-SPLIT DESIGN) */}

        </div>
      </section>

      {/* ALL INDUSTRIES & VERTICALS DIRECTORY */}
      <section id="industry-grid" className="max-w-7xl mx-auto px-6 py-16 scroll-mt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9 public-fade-up">
          <div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-cyan-400 mb-1.5">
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
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-blue-500/25"
                  : isLight
                    ? "bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-black"
                    : "bg-white/[0.04] border border-white/10 text-slate-300 hover:bg-white/[0.08] hover:text-white"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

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
                className={`group cursor-pointer public-smooth-card relative rounded-2xl border overflow-hidden min-h-[210px] flex items-stretch shadow-lg ${st.border} ${st.glow} ${isLight ? "bg-white" : "bg-[#0a1122]"
                  }`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <div
                  className={`absolute inset-0 ${isLight
                    ? "bg-gradient-to-r from-white via-white/94 to-white/25"
                    : "bg-gradient-to-r from-[#081022] via-[#091228]/93 to-[#091228]/30"
                    }`}
                />

                <div className="relative z-10 p-5 flex flex-col justify-between w-[80%]">
                  <div>
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className={`h-9 w-9 rounded-xl flex items-center justify-center shadow-md shrink-0 ${st.iconBg}`}>
                        {item.icon}
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                        {item.softwareProvided}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold tracking-tight leading-snug">
                      {item.title}
                    </h3>
                    <div className={`text-[11px] font-semibold mt-0.5 mb-1.5 ${isLight ? "text-slate-700" : "text-slate-200"}`}>
                      {item.tagline}
                    </div>
                    <p className={`text-[11px] leading-relaxed line-clamp-2 ${isLight ? "text-slate-600" : "text-slate-300"}`}>
                      {item.desc}
                    </p>
                  </div>
                  <span className={`mt-3 inline-flex items-center gap-1 text-xs font-bold ${st.link}`}>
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
            className={`w-full max-w-lg rounded-3xl border overflow-hidden shadow-2xl ${isLight ? "bg-white border-slate-200 text-black" : "bg-[#0d1424] border-white/15 text-white"
              }`}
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
                <div className="text-[10px] uppercase tracking-widest text-cyan-300 font-semibold mb-1">
                  {selectedIndustry.category}
                </div>
                <h3 className="text-xl font-bold">{selectedIndustry.title}</h3>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs font-semibold text-cyan-400">
                <Layers className="h-4 w-4" /> {selectedIndustry.softwareProvided}
              </div>
              <p className={`text-sm leading-relaxed ${isLight ? "text-slate-600" : "text-slate-300"}`}>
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
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border ${isLight ? "bg-slate-50 border-slate-200 text-slate-700" : "bg-white/5 border-white/10 text-slate-200"
                        }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> {m}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3 border-t border-white/10">
                <button
                  onClick={() => setSelectedIndustry(null)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold ${isLight ? "text-slate-600 hover:bg-slate-100" : "text-slate-300 hover:bg-white/5"
                    }`}
                >
                  Close
                </button>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-semibold transition hover:brightness-110"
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
