"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Building2, Crown, Users, Wrench, ShieldCheck,
  ArrowRight, Landmark, Info, KeyRound, Timer, AlertCircle, Sparkles,
  Sun, Moon, User, Lock, GraduationCap, TrendingUp, UserCheck, Bus, ExternalLink
} from "lucide-react";
import DemoModal from "@/components/DemoModal";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/lib/i18n";

// Curated high-resolution construction & modern enterprise backgrounds
const HERO_BG_IMAGES = [
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600", // Skyscraper
  "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1600", // Construction site
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1600", // Modern crane
  "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?q=80&w=1600", // Modern architecture
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600"  // Design structural view
];

interface Organization {
  id: number;
  name: string;
  subscriptionTier?: string;
}

export default function Home() {
  const { unlockOrganization, resetLanguageOnOrgLogout } = useLanguage();
  const [bgImage, setBgImage] = useState("");
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("buildcon_theme") || "dark";
      setTheme(savedTheme);
      document.documentElement.classList.toggle("light-theme", savedTheme === "light");
      document.body.classList.toggle("light-theme", savedTheme === "light");
      if (localStorage.getItem("buildcon_org_unlocked") === "true") {
        setIsUnlocked(true);
        const savedOrg = localStorage.getItem("selected_login_org") || "";
        if (savedOrg) setSelectedOrg(savedOrg);
      }
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    if (typeof window !== "undefined") {
      localStorage.setItem("buildcon_theme", nextTheme);
      document.documentElement.classList.toggle("light-theme", nextTheme === "light");
      document.body.classList.toggle("light-theme", nextTheme === "light");
    }
  };
  const [organizations, setOrganizations] = useState<Organization[]>([
    { id: 1, name: "Zenelait Infotech", subscriptionTier: "Enterprise" },
    { id: 2, name: "BuildCon Constructions", subscriptionTier: "Premium" },
    { id: 3, name: "Global Builders Ltd", subscriptionTier: "Growth" },
    { id: 4, name: "Vender Structural", subscriptionTier: "Enterprise" }
  ]);
  const [selectedOrg, setSelectedOrg] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [showOrgSuggestions, setShowOrgSuggestions] = useState(false);
  
  // Organization Login Credentials States
  const [orgUsername, setOrgUsername] = useState("");
  const [orgPassword, setOrgPassword] = useState("");
  const [authError, setAuthError] = useState("");

  // Set random background image on mount
  useEffect(() => {
    const randomImg = HERO_BG_IMAGES[Math.floor(Math.random() * HERO_BG_IMAGES.length)];
    setBgImage(randomImg);

    // Fetch organizations from the backend
    fetch("http://localhost:8081/api/organizations")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setOrganizations(data);
        }
      })
      .catch(err => console.log("Backend not reachable, using fallback organizations.", err));
  }, []);

  // Get current tier of selected organization
  const getSelectedOrgTier = () => {
    const org = organizations.find(o => o.name.toLowerCase() === selectedOrg.trim().toLowerCase());
    return org && org.subscriptionTier ? org.subscriptionTier : "Enterprise";
  };

  // Get current ID of selected organization
  const getSelectedOrgId = () => {
    const org = organizations.find(o => o.name.toLowerCase() === selectedOrg.trim().toLowerCase());
    return org ? org.id.toString() : "";
  };

  // Automatically sync selected organization and tier to localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("selected_login_org", selectedOrg);
      localStorage.setItem("selected_login_tier", getSelectedOrgTier());
      localStorage.setItem("selected_login_org_id", getSelectedOrgId());
    }
  }, [selectedOrg, organizations]);

  // Helper to determine role lists based on portal type and organization tier
  const getRolesForPortal = (portalType: 'chairman' | 'director' | 'manager') => {
    const tier = getSelectedOrgTier().toLowerCase();

    if (portalType === 'chairman') {
      return ["Chairman"];
    }

    if (portalType === 'director') {
      if (tier === 'growth') {
        return []; // hidden entirely
      }
      if (tier === 'premium') {
        return ["Managing Director", "Project Director"];
      }
      // Enterprise or default
      return ["Managing Director", "Project Director", "Business Development Director", "Finance Director"];
    }

    if (portalType === 'manager') {
      if (tier === 'growth') {
        return [
          "Project Manager", "Senior Site Engineer", "Site Engineer",
          "Contractor", "Subcontractor", "Workforce Supervisor", "Labour"
        ];
      }
      if (tier === 'premium') {
        return [
          "Project Manager", "Construction Manager", "Quantity Surveyor",
          "Procurement Manager", "Finance Manager", "HR Manager",
          "Business Development Manager", "Site Engineer", "Contractor", "Labour"
        ];
      }
      // Enterprise or default
      return [
        "Project Manager", "Construction Manager", "Quantity Surveyor", "Procurement Manager", "Store Manager",
        "QA/QC Engineer", "Finance Manager", "HR Manager", "Business Development Manager", "Site Engineer",
        "Contractor", "Subcontractor", "Workforce Supervisor", "Labour",
        "Digital Marketing TL", "Digital Marketing Executive", "Sales Executive", "Marketing Manager",
        "Vendor / Supplier Portal", "Client / Customer Portal"
      ];
    }
    return [];
  };

  const handleOrgLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrg) return;

    try {
      const res = await fetch("http://localhost:8081/api/organizations/authenticate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: selectedOrg,
          username: orgUsername.trim(),
          password: orgPassword.trim()
        })
      });

      if (res.ok) {
        const orgData = await res.json();
        setIsUnlocked(true);
        setShowOtpModal(false);
        setAuthError("");
        if (typeof window !== "undefined") {
          localStorage.setItem("selected_login_org", orgData.name);
          localStorage.setItem("selected_login_tier", orgData.subscriptionTier || "Enterprise");
          localStorage.setItem("selected_login_org_id", orgData.id.toString());
        }
        unlockOrganization();
      } else {
        const errData = await res.json().catch(() => ({}));
        setAuthError(errData.message || "Invalid organization credentials. Check the credentials guide below.");
      }
    } catch (err) {
      setAuthError("Error connecting to organization authentication server.");
    }
  };

  return (
    <main className={`min-h-screen overflow-x-hidden relative font-sans transition-colors duration-300 ${theme === "light" ? "light-theme bg-slate-50 text-black" : "bg-[#070b13] text-white"}`}>
      {/* NAVBAR */}
      {!isUnlocked && (
        <nav className={`border-b backdrop-blur-md sticky top-0 z-40 transition-all duration-300 ${theme === "light" ? "border-slate-200 bg-white/90 text-black" : "border-white/10 bg-[#070b13]/80 text-white"}`}>
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl overflow-hidden bg-gradient-to-br from-[#FF2E93] to-[#0A2540] flex items-center justify-center shadow-lg shadow-pink-500/20">
                <img 
                  src="/logo.jpeg" 
                  alt="logo" 
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-110" 
                />
              </div>
              <div>
                <div
                  className={`font-extrabold tracking-wide text-lg text-transparent bg-clip-text bg-gradient-to-r ${
                    theme === "light"
                      ? "from-red-600 via-red-700 to-black"
                      : "from-white via-slate-200 to-[#FF2E93]"
                  }`}
                >
                  Zenelait Infotech
                </div>
                <div className="text-[9px] text-[#FF2E93] tracking-widest uppercase font-mono font-bold">
                  Private Limited Corporations
                </div>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <a href="#about" className="text-slate-300 hover:text-white text-xs font-semibold tracking-wider uppercase transition">
                About
              </a>
              <a href="#products" className="text-slate-300 hover:text-white text-xs font-semibold tracking-wider uppercase transition">
                Our Products
              </a>
              
              {/* Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition duration-300 flex items-center justify-center shadow-md shadow-black/10 active:scale-95"
                title={theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme"}
              >
                {theme === "dark" ? (
                  <Sun className="h-3.5 w-3.5 text-yellow-400" />
                ) : (
                  <Moon className="h-3.5 w-3.5 text-[#FF2E93]" />
                )}
              </button>

              {!isUnlocked ? (
                <button
                  onClick={() => setShowOtpModal(true)}
                  className="relative group overflow-hidden px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 bg-gradient-to-r from-[#FF2E93] to-[#FF4E6B] shadow-lg shadow-pink-500/30 hover:shadow-[#FF2E93]/50 hover:scale-[1.03] active:scale-[0.98]"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Get Into <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    setIsUnlocked(false);
                    resetLanguageOnOrgLogout();
                  }}
                  className="px-4 py-2 border border-red-500/30 text-red-400 hover:bg-red-500/10 rounded-xl text-xs font-bold uppercase transition"
                >
                  Lock Portals
                </button>
              )}
            </div>
          </div>
        </nav>
      )}

      {/* HERO SECTION */}
      {!isUnlocked && (
        <section
          className="relative min-h-[75vh] flex items-center justify-center bg-cover bg-center overflow-hidden py-20 px-6"
          style={{
            backgroundImage: bgImage
              ? theme === "light"
                ? `linear-gradient(to bottom, rgba(248, 250, 252, 0.88), rgba(248, 250, 252, 0.96)), url(${bgImage})`
                : `linear-gradient(to bottom, rgba(7, 11, 19, 0.85), rgba(7, 11, 19, 0.95)), url(${bgImage})`
              : "none",
          }}
        >
          <div className={`absolute inset-0 pointer-events-none ${theme === "light" ? "bg-gradient-to-r from-slate-50/90 via-transparent to-slate-50/90" : "bg-gradient-to-r from-[#070b13]/90 via-transparent to-[#070b13]/90"}`} />
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-[#FF2E93] mb-6 tracking-wide ${theme === "light" ? "bg-white border border-slate-200 shadow-sm" : "bg-white/5 border border-white/10"}`}>
              <Sparkles className="h-3.5 w-3.5" /> Next-Generation Construction ERP
            </div>
            <h1 className={`text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight ${theme === "light" ? "text-black" : "text-white"}`}>
              Zenelait Infotech <br />
              <span
                className={`text-transparent bg-clip-text bg-gradient-to-r drop-shadow-md ${
                  theme === "light"
                    ? "from-red-600 via-red-700 to-black"
                    : "from-[#FF2E93] via-pink-200 to-white"
                }`}
              >
                Private Limited Corporations
              </span>
            </h1>
            <p className={`text-base md:text-lg mb-10 max-w-2xl mx-auto leading-relaxed ${theme === "light" ? "!text-black font-medium" : "text-slate-300"}`}>
              Revolutionizing project controls, real-time site engineering data, subcontractor billing, progress claims, concrete compression tests, and generative AI execution tools on a unified workspace.
            </p>

            {!isUnlocked ? (
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button
                  onClick={() => setShowOtpModal(true)}
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#FF2E93] to-[#FF4E6B] rounded-xl text-sm font-bold tracking-widest uppercase transition-all duration-300 hover:scale-[1.05] shadow-xl shadow-[#FF2E93]/20 hover:shadow-[#FF2E93]/40 active:scale-[0.98]"
                >
                  Get Into Portal
                </button>
                <button
                  onClick={() => setShowDemoModal(true)}
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-650 rounded-xl text-sm font-bold tracking-widest uppercase transition-all duration-300 hover:scale-[1.05] shadow-xl shadow-blue-500/20 hover:shadow-blue-500/40 active:scale-[0.98] border border-blue-500/30"
                >
                  Start Demo
                </button>
              </div>
            ) : (
              <a
                href="#portals"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-650 rounded-xl text-sm font-bold tracking-widest uppercase transition-all duration-300 hover:scale-[1.05] shadow-xl shadow-blue-500/20 active:scale-[0.98] inline-flex items-center gap-2"
              >
                Enter Portals <ArrowRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </section>
      )}

      {/* STATS COUNT BAR */}
      {!isUnlocked && (
        <section className="border-y border-white/5 bg-slate-950/40 py-10">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-extrabold text-[#FF2E93] mb-1">50+</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Enterprise Clients</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-blue-400 mb-1">120+</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Active Projects</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-[#FF2E93] mb-1">15,000+</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Workforce Tracked</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-[#00E5FF] mb-1">99.9%</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Platform Uptime</div>
            </div>
          </div>
        </section>
      )}

      {/* ABOUT SECTION */}
      {!isUnlocked && (
        <section id="about" className="py-24 max-w-5xl mx-auto px-6 scroll-mt-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 tracking-tight">About Zenelait Infotech</h2>
            <p className="text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
              A leader in designing premium, enterprise-grade cloud software specialized in complex construction site execution, tracking raw material workflows, planning budgets, and managing multi-tenant operations.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition">
              <ShieldCheck className="h-8 w-8 text-[#FF2E93] mb-4" />
              <h3 className="text-lg font-bold mb-2">Premium Security</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Equipped with role-based JWT authentications, enterprise encryption, and dynamic, time-based OTP protection layers.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition">
              <Landmark className="h-8 w-8 text-blue-400 mb-4" />
              <h3 className="text-lg font-bold mb-2">Operational Scalability</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Supporting over 15 unique operational flows tailored specifically for executives, subcontractors, project managers, and boards.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition">
              <Sparkles className="h-8 w-8 text-[#00E5FF] mb-4" />
              <h3 className="text-lg font-bold mb-2">AI Operations</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Integrated with LLM context capabilities to handle site execution logs, clash reports, and supply chains efficiently.
              </p>
            </div>
          </div>

          {/* Clickable Zenelait Company Info Banner */}
          <a
            href="https://zenelaitinfotech.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-10 group block p-6 md:p-8 rounded-2xl border transition-all duration-300 shadow-lg ${
              theme === "light"
                ? "bg-white border-slate-200 hover:border-[#FF2E93]/60 shadow-slate-200/70"
                : "bg-gradient-to-r from-[#FF2E93]/10 via-slate-900/80 to-[#00E5FF]/10 border-white/10 hover:border-[#FF2E93]/50 shadow-black/20"
            }`}
          >
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#FF2E93]">
                  <Building2 className="h-4 w-4" /> Zenelait Infotech Private Limited
                </div>
                <h3 className={`text-xl font-bold ${theme === "light" ? "!text-black" : "text-white"}`}>
                  Enterprise Cloud & AI Software Engineering — Chennai, India
                </h3>
                <p className={`text-xs max-w-2xl leading-relaxed ${theme === "light" ? "!text-slate-800" : "text-slate-300"}`}>
                  Zenelait Infotech builds full-stack enterprise SaaS platforms including Construction ERP, AI CRM, HRMS, LMS, and Smart Transit portals tailored for high-growth organizations.
                </p>
              </div>
              <span className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#FF2E93] to-[#FF4E6B] !text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-pink-500/25 group-hover:scale-[1.03] transition-transform">
                Visit Zenelait Website <ExternalLink className="h-3.5 w-3.5 !text-white" />
              </span>
            </div>
          </a>
        </section>
      )}

      {/* OUR PRODUCTS SECTION */}
      {!isUnlocked && (
        <section id="products" className="py-20 border-t border-white/5 bg-slate-950/50 px-6 scroll-mt-20">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF2E93]/10 border border-[#FF2E93]/20 text-xs font-semibold text-[#FF2E93] mb-3 tracking-wide">
                Zenelait Ecosystem
              </div>
              <h2 className="text-3xl font-bold mb-3 tracking-tight">Our Products</h2>
              <p className="text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
                Explore our suite of specialized cloud platforms designed for education, customer intelligence, workforce management, and safe student transit.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* 1. LMS */}
              <a
                href="https://lms-project-1-oscu.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#FF2E93]/50 hover:bg-white/10 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 shadow-lg shadow-black/20"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#FF2E93] to-[#FF4E6B] flex items-center justify-center shadow-lg shadow-pink-500/25">
                      <GraduationCap className="h-6 w-6 text-white" />
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-[#FF2E93] transition" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1.5">LMS</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Learning Management System for courses, assessments, and training workflows.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FF2E93] group-hover:translate-x-1 transition-transform">
                  Launch LMS <ArrowRight className="h-3 w-3" />
                </span>
              </a>

              {/* 2. CRM */}
              <a
                href="https://ai-crm-zenelait.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#00E5FF]/50 hover:bg-white/10 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 shadow-lg shadow-black/20"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/25">
                      <TrendingUp className="h-6 w-6 text-white" />
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-[#00E5FF] transition" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1.5">CRM</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    AI-powered Customer Relationship Management for leads, pipelines, and deals.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#00E5FF] group-hover:translate-x-1 transition-transform">
                  Launch CRM <ArrowRight className="h-3 w-3" />
                </span>
              </a>

              {/* 3. HRMS */}
              <a
                href="https://hrms-frontend-jmvw.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-400/50 hover:bg-white/10 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 shadow-lg shadow-black/20"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/25">
                      <UserCheck className="h-6 w-6 text-white" />
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-emerald-400 transition" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1.5">HRMS</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Human Resource Management System for payroll, attendance, and employee lifecycle.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-400 group-hover:translate-x-1 transition-transform">
                  Launch HRMS <ArrowRight className="h-3 w-3" />
                </span>
              </a>

              {/* 4. School Cab */}
              <a
                href="https://safepassage-portal.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-amber-400/50 hover:bg-white/10 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 shadow-lg shadow-black/20"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/25">
                      <Bus className="h-6 w-6 text-white" />
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-amber-400 transition" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1.5">School Cab</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    SafePassage smart school transport tracking, route safety, and parent portal.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400 group-hover:translate-x-1 transition-transform">
                  Launch School Cab <ArrowRight className="h-3 w-3" />
                </span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* PORTALS SECTION (UNLOCKED STATE) */}
      {isUnlocked && (
        <section id="portals" className="py-20 bg-slate-950/60 border-t border-white/5 px-6 scroll-mt-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 mb-4 font-bold">
                ✓ Authentication Gate Unlocked
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight">Select Your Sign In Portal</h2>
              <p className={`text-xs mt-2 ${theme === "light" ? "!text-slate-700" : "text-slate-400"}`}>
                Active Organization:{" "}
                <span className={`font-bold ${theme === "light" ? "!text-black" : "text-white"}`}>
                  {selectedOrg}
                </span>{" "}
                ({getSelectedOrgTier()} Tier)
              </p>
              
              {/* Sleek premium back button + Language Settings after organization login */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => {
                    setIsUnlocked(false);
                    resetLanguageOnOrgLogout();
                    setShowOtpModal(true);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 border text-[10px] uppercase font-bold tracking-wider rounded-xl transition duration-300 active:scale-95 shadow-md ${
                    theme === "light"
                      ? "border-slate-300 bg-white hover:bg-slate-100 !text-slate-900 shadow-slate-200/60"
                      : "border-white/10 hover:border-[#FF2E93]/40 bg-white/5 hover:bg-[#FF2E93]/15 text-slate-300 hover:text-white shadow-black/10"
                  }`}
                >
                  ← Back to Organization Login (Logout Org)
                </button>
                <LanguageSwitcher variant="inline" />
              </div>
            </div>

            <div className={`grid gap-6 ${getRolesForPortal('director').length === 0 ? 'md:grid-cols-2 max-w-4xl mx-auto' : 'md:grid-cols-2 lg:grid-cols-3'}`}>

              {/* Chairman Portal */}
              <Link href="/login/chairman" className="group rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 p-8 transition flex flex-col justify-between h-full hover:-translate-y-1 duration-300">
                <div>
                  <Crown className="h-10 w-10 text-yellow-400 mb-4" />
                  <h3 className="text-xl font-bold mb-1">Chairman Portal</h3>
                  <p className="text-slate-400 text-xs leading-relaxed mb-6">
                    Strategic command center — revenue, profit, growth, and board-level approvals.
                  </p>
                  <div className="border-t border-white/5 pt-4">
                    <span className="text-[10px] uppercase tracking-wider text-yellow-400 font-bold block mb-2">Allowed Roles:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {getRolesForPortal('chairman').map(role => (
                        <span key={role} className="text-[10px] bg-yellow-400/10 text-yellow-300 border border-yellow-400/20 px-2 py-0.5 rounded-md">
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <span className="inline-block mt-6 text-yellow-400 text-xs font-bold tracking-wider uppercase group-hover:translate-x-1 transition">Sign in →</span>
              </Link>

              {/* Directors Portal (Hidden for Growth Tier) */}
              {getRolesForPortal('director').length > 0 && (
                <Link href="/login/director" className="group rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 p-8 transition flex flex-col justify-between h-full hover:-translate-y-1 duration-300">
                  <div>
                    <Users className="h-10 w-10 text-blue-400 mb-4" />
                    <h3 className="text-xl font-bold mb-1">Directors Portal</h3>
                    <p className="text-slate-400 text-xs leading-relaxed mb-6">
                      Centralized login for managing director, project directors, business, and finance directors.
                    </p>
                    <div className="border-t border-white/5 pt-4">
                      <span className="text-[10px] uppercase tracking-wider text-blue-400 font-bold block mb-2">Allowed Roles:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {getRolesForPortal('director').map(role => (
                          <span key={role} className="text-[10px] bg-blue-400/10 text-blue-300 border border-blue-400/20 px-2 py-0.5 rounded-md">
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className="inline-block mt-6 text-blue-400 text-xs font-bold tracking-wider uppercase group-hover:translate-x-1 transition">Sign in →</span>
                </Link>
              )}

              {/* Teams & Staff Portal */}
              <Link href="/login/manager" className="group rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 p-8 transition flex flex-col justify-between h-full hover:-translate-y-1 duration-300">
                <div>
                  <Wrench className="h-10 w-10 text-amber-400 mb-4" />
                  <h3 className="text-xl font-bold mb-1">Teams & Staff Portal</h3>
                  <p className="text-slate-400 text-xs leading-relaxed mb-6">
                    Centralized login for construction, engineering, quantity surveyors, subcontractor claims, and site operations.
                  </p>
                  <div className="border-t border-white/5 pt-4">
                    <span className="text-[10px] uppercase tracking-wider text-amber-400 font-bold block mb-2">Allowed Roles:</span>
                    <div className="flex flex-wrap gap-1.5 max-h-[160px] overflow-y-auto pr-1">
                      {getRolesForPortal('manager').map(role => (
                        <span key={role} className="text-[10px] bg-amber-400/10 text-amber-300 border border-amber-400/20 px-2 py-0.5 rounded-md">
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <span className="inline-block mt-6 text-amber-400 text-xs font-bold tracking-wider uppercase group-hover:translate-x-1 transition">Sign in →</span>
              </Link>
            </div>

            <div className="text-center mt-12">
              <Link href="/signup" className="text-xs text-slate-400 hover:text-white transition underline">
                Need to register an account? Create an account here
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ORGANIZATION LOGIN MODAL GATE */}
      {showOtpModal && (
        <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div
            className={`relative w-full max-w-md border-2 rounded-3xl p-8 shadow-2xl overflow-hidden transition-colors ${
              theme === "light"
                ? "bg-white border-red-500/40 shadow-slate-300/60 text-slate-900"
                : "bg-gradient-to-br from-[#0A2540]/95 via-[#0c1b30]/98 to-[#130E20]/95 border-[#FF2E93]/70 shadow-[#FF2E93]/20 text-white"
            }`}
          >
            {/* Ambient Background Glows */}
            <div className="absolute top-0 right-0 h-40 w-40 bg-[#FF2E93]/10 blur-[60px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 h-40 w-40 bg-blue-600/10 blur-[60px] rounded-full pointer-events-none" />

            <div className="flex justify-between items-center mb-5 relative z-10">
              <h3
                className={`text-xl font-extrabold tracking-tight flex items-center gap-2.5 ${
                  theme === "light" ? "!text-red-600" : "text-[#FF2E93]"
                }`}
              >
                <KeyRound className={`h-5 w-5 ${theme === "light" ? "text-red-600" : "text-white"}`} /> Get Into Portal
              </h3>
              <button
                onClick={() => {
                  setShowOtpModal(false);
                  setOrgUsername("");
                  setOrgPassword("");
                  setAuthError("");
                }}
                className={`h-8 w-8 rounded-full flex items-center justify-center transition font-bold ${
                  theme === "light"
                    ? "text-slate-600 hover:bg-slate-100 hover:text-black"
                    : "text-slate-400 hover:bg-white/10 hover:text-white"
                }`}
              >
                ✕
              </button>
            </div>

            <p className={`text-xs mb-6 leading-relaxed relative z-10 ${theme === "light" ? "!text-slate-700" : "text-slate-300"}`}>
              Verify your organizational access. Select your organization and enter your organization credentials to unlock role-based sign in portals.
            </p>

            <form onSubmit={handleOrgLoginSubmit} className="space-y-4 relative z-10">
              <div>
                <label
                  className={`text-[10px] font-bold uppercase tracking-wider block mb-1.5 ${
                    theme === "light" ? "!text-red-700" : "text-[#FF2E93]"
                  }`}
                >
                  Organization Name
                </label>
                <div className="relative">
                  <Building2 className={`absolute left-3.5 top-3 h-4 w-4 ${theme === "light" ? "text-slate-500" : "text-slate-400"}`} />
                  <input
                    type="text"
                    required
                    placeholder="e.g. BuildWell Constructions Ltd"
                    className={`w-full border rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:ring-2 ${
                      theme === "light"
                        ? "bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400 focus:ring-red-500"
                        : "bg-[#071321] border-blue-900/40 text-white focus:ring-[#FF2E93]"
                    }`}
                    value={selectedOrg}
                    onChange={(e) => {
                      setSelectedOrg(e.target.value);
                      setAuthError("");
                    }}
                    onFocus={() => setShowOrgSuggestions(true)}
                    onBlur={() => setShowOrgSuggestions(false)}
                  />
                  {showOrgSuggestions && selectedOrg && (() => {
                    const filtered = organizations.filter(o => o.name.toLowerCase().includes(selectedOrg.toLowerCase()));
                    if (filtered.length === 0) return null;
                    return (
                      <div
                        className={`absolute left-0 right-0 mt-1 border rounded-xl max-h-40 overflow-y-auto z-50 shadow-2xl divide-y ${
                          theme === "light"
                            ? "bg-white border-slate-200 divide-slate-100"
                            : "bg-[#071321] border-blue-900/60 divide-blue-950"
                        }`}
                      >
                        {filtered.map((org) => (
                          <div
                            key={org.id}
                            className={`px-4 py-2.5 text-xs cursor-pointer transition-colors duration-200 text-left ${
                              theme === "light"
                                ? "text-slate-800 hover:bg-red-50 hover:text-red-700"
                                : "text-slate-200 hover:bg-[#FF2E93]/20 hover:text-white"
                            }`}
                            onMouseDown={() => {
                              setSelectedOrg(org.name);
                              setShowOrgSuggestions(false);
                              setAuthError("");
                            }}
                          >
                            {org.name}
                          </div>
                        ))}
                      </div>
                    );
                  })()}
                </div>
              </div>

              <div>
                <label className={`text-[10px] font-bold uppercase tracking-wider block mb-1.5 ${theme === "light" ? "!text-slate-700" : "text-slate-400"}`}>
                  Organization Username
                </label>
                <div className="relative">
                  <User className={`absolute left-3.5 top-3 h-4 w-4 ${theme === "light" ? "text-slate-500" : "text-slate-400"}`} />
                  <input
                    type="text"
                    required
                    placeholder="e.g. venderstructural&0123"
                    className={`w-full border rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:ring-2 ${
                      theme === "light"
                        ? "bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400 focus:ring-red-500"
                        : "bg-[#071321] border-blue-900/40 text-white focus:ring-[#FF2E93]"
                    }`}
                    value={orgUsername}
                    onChange={(e) => {
                      setOrgUsername(e.target.value);
                      setAuthError("");
                    }}
                  />
                </div>
              </div>

              <div>
                <label className={`text-[10px] font-bold uppercase tracking-wider block mb-1.5 ${theme === "light" ? "!text-slate-700" : "text-slate-400"}`}>
                  Organization Password
                </label>
                <div className="relative">
                  <Lock className={`absolute left-3.5 top-3 h-4 w-4 ${theme === "light" ? "text-slate-500" : "text-slate-400"}`} />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    className={`w-full border rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:ring-2 ${
                      theme === "light"
                        ? "bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400 focus:ring-red-500"
                        : "bg-[#071321] border-blue-900/40 text-white focus:ring-[#FF2E93]"
                    }`}
                    value={orgPassword}
                    onChange={(e) => {
                      setOrgPassword(e.target.value);
                      setAuthError("");
                    }}
                  />
                </div>
              </div>

              {authError && (
                <div
                  className={`text-xs border p-3 rounded-xl flex items-start gap-2 ${
                    theme === "light"
                      ? "text-red-700 bg-red-50 border-red-200"
                      : "text-rose-400 bg-rose-950/20 border-rose-900/40"
                  }`}
                >
                  <AlertCircle className="h-4 w-4 shrink-0 text-rose-500 mt-0.5" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                className={`w-full py-3 font-bold text-xs uppercase tracking-widest rounded-xl transition duration-300 hover:brightness-110 active:scale-[0.98] shadow-md text-white ${
                  theme === "light"
                    ? "bg-gradient-to-r from-red-600 to-black shadow-red-600/20"
                    : "bg-gradient-to-r from-[#FF2E93] to-[#FF4E6B] shadow-pink-600/20"
                }`}
              >
                Verify & Enter Portals
              </button>
            </form>

            {/* Premium Credentials Help Box */}
            <div
              className={`mt-5 border rounded-2xl p-4 text-[11px] space-y-1.5 relative z-10 ${
                theme === "light"
                  ? "bg-slate-50 border-slate-200 text-slate-700"
                  : "bg-[#071321]/80 border-blue-900/30 text-slate-400"
              }`}
            >
              <div
                className={`font-bold uppercase tracking-wider text-[10px] flex items-center gap-1.5 ${
                  theme === "light" ? "!text-red-600" : "text-[#FF2E93]"
                }`}
              >
                <Info className="h-3.5 w-3.5" /> Credentials Guide
              </div>
              <p className={`text-[10px] ${theme === "light" ? "!text-slate-600" : "text-slate-400"}`}>
                To login, use the organization credentials pattern:
              </p>
              <div className="grid grid-cols-3 gap-1.5 py-1 font-mono text-[10px] items-center">
                <span className={theme === "light" ? "!text-slate-600 font-semibold" : "text-slate-500"}>Username:</span>
                <span className={`col-span-2 font-semibold ${theme === "light" ? "!text-slate-900" : "text-white"}`}>[org_name_no_spaces]&0123</span>
                <span className={theme === "light" ? "!text-slate-600 font-semibold" : "text-slate-500"}>Password:</span>
                <span className={`col-span-2 font-semibold ${theme === "light" ? "!text-slate-900" : "text-white"}`}>[first_word_lowercase]@123</span>
              </div>
              <div className={`border-t pt-1.5 text-[10px] italic ${theme === "light" ? "border-slate-200 !text-slate-600" : "border-blue-900/20 text-slate-500"}`}>
                Example ("Vender Structural"):{" "}
                <span className={theme === "light" ? "!text-red-600 font-semibold" : "text-pink-400"}>venderstructural&0123</span> /{" "}
                <span className={theme === "light" ? "!text-red-600 font-semibold" : "text-pink-400"}>vender@123</span>
              </div>
            </div>

          </div>
        </div>
      )}

      <DemoModal isOpen={showDemoModal} onClose={() => setShowDemoModal(false)} theme={theme} />

      {/* FOOTER */}
      {!isUnlocked && (
        <footer className="border-t border-white/10 bg-[#040810]/95 backdrop-blur-md pt-16 pb-0 text-slate-400">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
              {/* Column 1: Logo & Brand Description */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl overflow-hidden bg-gradient-to-br from-[#FF2E93] to-[#0A2540] flex items-center justify-center shadow-lg shadow-pink-500/20">
                    <img 
                      src="/logo.jpeg" 
                      alt="logo" 
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-110" 
                    />
                  </div>
                  <div>
                    <div className={`font-extrabold tracking-wide text-base ${theme === "light" ? "!text-black" : "text-white"}`}>
                      Zenelait Infotech
                    </div>
                    <div className="text-[8px] text-[#FF2E93] tracking-widest uppercase font-mono font-bold">
                      Private Limited Corporations
                    </div>
                  </div>
                </div>
                <p className={`text-xs leading-relaxed mt-2 ${theme === "light" ? "!text-slate-800" : "text-slate-500"}`}>
                  Delivering next-generation construction ERP systems. Streamlining real-time site engineering, progress claims, workforce audits, and intelligent AI-driven operation analysis.
                </p>
              </div>

              {/* Column 2: Quick Links */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Quick Links</h4>
                <ul className="flex flex-col gap-2.5 text-xs">
                  <li>
                    <a href="#about" className="hover:text-white transition">About Us</a>
                  </li>
                  <li>
                    <a href="#features" className="hover:text-white transition text-slate-400">Platform Features</a>
                  </li>
                  <li>
                    <a href="#portals" className="hover:text-white transition text-slate-400">Portals Selection</a>
                  </li>
                </ul>
              </div>

              {/* Column 3: Corporate Portals */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Corporate Portals</h4>
                <ul className="flex flex-col gap-2.5 text-xs">
                  <li>
                    <Link href="/login/chairman" className="hover:text-white transition text-slate-400">Chairman Dashboard</Link>
                  </li>
                  <li>
                    <Link href="/login/director" className="hover:text-white transition text-slate-400">Directors Portal</Link>
                  </li>
                  <li>
                    <Link href="/login/manager" className="hover:text-white transition text-slate-400">Teams & Staff Login</Link>
                  </li>
                  <li>
                    <Link href="/drawings" className="hover:text-sky-400 transition text-slate-400 font-medium">CAD / BIM Blueprints & AI Vision</Link>
                  </li>
                  <li>
                    <Link href="/audit-logs" className="hover:text-amber-400 transition text-slate-400">Audit Trail Ledger</Link>
                  </li>
                  <li>
                    <Link href="/compliance" className="hover:text-cyan-400 transition text-slate-400">Statutory Compliance</Link>
                  </li>
                  <li>
                    <Link href="/meetings" className="hover:text-violet-400 transition text-slate-400">Minutes of Meeting (MoM)</Link>
                  </li>
                  <li>
                    <Link href="/notifications" className="hover:text-emerald-400 transition text-slate-400">WhatsApp & SMS Gateway</Link>
                  </li>
                </ul>
              </div>

              {/* Column 4: Contact & Info */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Contact Info</h4>
                <ul className="flex flex-col gap-2.5 text-xs text-slate-500">
                  <li className="leading-relaxed">
                    <span className="text-slate-400 font-semibold">Address:</span> Chennai, Tamil Nadu, India
                  </li>
                  <li>
                    <span className="text-slate-400 font-semibold">Email:</span>{" "}
                    <a href="mailto:info@zenelaitinfotech.com" className="hover:text-[#FF2E93] transition">
                      info@zenelaitinfotech.com
                    </a>
                  </li>
                  <li>
                    <span className="text-slate-400 font-semibold">Website:</span>{" "}
                    <a
                      href="https://zenelaitinfotech.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FF2E93] hover:underline font-semibold inline-flex items-center gap-1"
                    >
                      zenelaitinfotech.com <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Full-Width Flush Bottom Bar (Inverted contrast per theme) */}
          <div
            id="footer-contrast-bar"
            className={`footer-contrast-bar w-full border-t px-6 py-4 transition-colors ${
              theme === "light"
                ? "bg-slate-900 border-slate-800 text-white"
                : "bg-slate-100 border-slate-200 text-slate-900"
            }`}
          >
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-2">
                <span style={{ color: theme === "light" ? "#ffffff" : "#334155" }}>
                  Developed by
                </span>
                <a
                  href="https://zenelaitinfotech.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: theme === "light" ? "#ffffff" : "#000000" }}
                  className="font-bold hover:text-[#FF2E93] transition inline-flex items-center gap-2"
                >
                  <img
                    src="/logo.jpeg"
                    alt="Zenelait Infotech logo"
                    className="h-5 w-5 rounded-md object-cover border border-white/10 shadow-sm"
                  />
                  <span style={{ color: theme === "light" ? "#ffffff" : "#000000" }}>Zenelait Infotech</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <div className="text-center md:text-right">
                <p className={theme === "light" ? "!text-slate-200" : "!text-slate-900 font-medium"}>
                  © 2026 Zenelait Infotech. All rights reserved.
                </p>
                <p className={`text-[10px] mt-1 ${theme === "light" ? "!text-slate-400" : "!text-slate-600"}`}>
                  Secure Enterprise Portal Platform — Integrated ERP & Intelligent AI Systems
                </p>
              </div>
            </div>
          </div>
        </footer>
      )}
    </main>
  );
}
