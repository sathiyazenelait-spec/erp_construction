"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Building2, Crown, Users, Wrench, ShieldCheck,
  ArrowRight, Landmark, Info, KeyRound, Timer, AlertCircle, Sparkles,
  Sun, Moon, User, Lock, Eye, EyeOff, GraduationCap, TrendingUp, UserCheck, Bus, ExternalLink, Menu, X
} from "lucide-react";
import DemoModal from "@/components/DemoModal";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ZenelaitHoverLogo from "@/components/ZenelaitHoverLogo";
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
  customRoles?: string[];
}

export default function Home() {
  const { unlockOrganization, resetLanguageOnOrgLogout } = useLanguage();
  const [bgImage, setBgImage] = useState("");
  const [theme, setTheme] = useState("dark");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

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
    { id: 1, name: "Zenelait InfoTech", subscriptionTier: "Enterprise" },
    { id: 2, name: "Zenelait ERP", subscriptionTier: "Premium" },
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
  const [showOrgPassword, setShowOrgPassword] = useState(false);
  const [authError, setAuthError] = useState("");

  // Set random background image on mount
  useEffect(() => {
    const randomImg = HERO_BG_IMAGES[Math.floor(Math.random() * HERO_BG_IMAGES.length)];
    setBgImage(randomImg);

    // Fetch organizations from the backend (no-store so tier & customRoles are always live)
    fetch("http://localhost:8081/api/organizations", { cache: "no-store" })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setOrganizations(data);
        }
      })
      .catch(err => console.log("Backend not reachable, using fallback organizations.", err));
  }, []);

  // Get current matched organization
  const getSelectedOrgObj = () =>
    organizations.find(o => o.name.toLowerCase() === selectedOrg.trim().toLowerCase());

  // Get current tier of selected organization
  const getSelectedOrgTier = () => {
    const org = getSelectedOrgObj();
    if (org && org.subscriptionTier) return org.subscriptionTier;
    if (typeof window !== "undefined") {
      const savedTier = localStorage.getItem("selected_login_tier");
      if (savedTier) return savedTier;
    }
    return "Enterprise";
  };

  // Get current ID of selected organization
  const getSelectedOrgId = () => {
    const org = organizations.find(o => o.name.toLowerCase() === selectedOrg.trim().toLowerCase());
    return org ? org.id.toString() : "";
  };

  // Automatically sync selected organization and tier to localStorage once loaded
  useEffect(() => {
    if (typeof window !== "undefined" && organizations.length > 0 && selectedOrg) {
      const matchedId = getSelectedOrgId();
      localStorage.setItem("selected_login_org", selectedOrg);
      localStorage.setItem("selected_login_tier", getSelectedOrgTier());
      if (matchedId) {
        localStorage.setItem("selected_login_org_id", matchedId);
      }
    }
  }, [selectedOrg, organizations]);

  // Helper to determine role lists based on portal type and organization tier
  const getRolesForPortal = (portalType: 'chairman' | 'director' | 'manager') => {
    const tier = getSelectedOrgTier().toLowerCase();
    const orgObj = getSelectedOrgObj();

    if (tier.includes("custom") && Array.isArray(orgObj?.customRoles)) {
      const activeSet = new Set(orgObj.customRoles.map((r) => r.trim().toLowerCase()));
      if (portalType === 'chairman') {
        return activeSet.has("chairman") ? ["Chairman"] : [];
      }
      if (portalType === 'director') {
        return ["Managing Director", "Project Director", "Business Development Director", "Finance Director"]
          .filter((r) => activeSet.has(r.toLowerCase()));
      }
      if (portalType === 'manager') {
        const managerRoles = [
          "Project Manager", "Construction Manager", "Quantity Surveyor", "Procurement Manager", "Store Manager",
          "QA/QC Engineer", "Finance & Accounts", "HR Manager", "Site Management", "Senior Site Engineer",
          "Subcontractor", "Workforce Manager", "Digital Marketing TL", "Digital Marketing Executive",
          "Sales Executive", "Marketing Manager", "Vendor Portal", "Client Portal"
        ];
        return managerRoles.filter((r) => activeSet.has(r.toLowerCase()));
      }
      return [];
    }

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
        setSelectedOrg(orgData.name);
        setOrganizations((prev) => {
          const idx = prev.findIndex((o) => o.id === orgData.id);
          if (idx >= 0) {
            const next = [...prev];
            next[idx] = orgData;
            return next;
          }
          return [...prev, orgData];
        });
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
            <div className="group/brand flex items-center gap-3">
              <ZenelaitHoverLogo
                sizeClass="h-11 w-14"
                hoverSizeClass="group-hover/brand:w-[240px] group-hover/brand:h-[54px] hover:w-[240px] hover:h-[54px]"
                className="bg-gradient-to-br from-red-600 to-[#0A2540] shadow-lg shadow-red-600/20"
                alt="logo"
              />
              <div className="group-hover/brand:hidden">
                <div
                  className={`font-extrabold tracking-wide text-lg text-transparent bg-clip-text bg-gradient-to-r ${
                    theme === "light"
                      ? "from-red-600 via-red-700 to-black"
                      : "from-white via-slate-200 to-red-700"
                  }`}
                >
                  Zenelait InfoTech
                </div>
                <div className="text-[9px] text-red-500 tracking-widest uppercase font-mono font-bold">
                  Enterprise Software & ERP
                </div>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-5">
              <Link href="/" className="text-red-500 text-xs font-semibold tracking-wider uppercase transition">
                Home
              </Link>
              <Link href="/products" className="text-slate-300 hover:text-white text-xs font-semibold tracking-wider uppercase transition">
                Our Products
              </Link>
              <Link href="/industries" className="text-slate-300 hover:text-white text-xs font-semibold tracking-wider uppercase transition">
                Industries
              </Link>
              <Link href="/services" className="text-slate-300 hover:text-white text-xs font-semibold tracking-wider uppercase transition">
                Services
              </Link>
              <Link href="/about" className="text-slate-300 hover:text-white text-xs font-semibold tracking-wider uppercase transition">
                About
              </Link>
              <Link href="/contact" className="text-slate-300 hover:text-white text-xs font-semibold tracking-wider uppercase transition">
                Contact
              </Link>
              
              {/* Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition duration-300 flex items-center justify-center shadow-md shadow-black/10 active:scale-95"
                title={theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme"}
              >
                {theme === "dark" ? (
                  <Sun className="h-3.5 w-3.5 text-yellow-400" />
                ) : (
                  <Moon className="h-3.5 w-3.5 text-red-500" />
                )}
              </button>

              {!isUnlocked ? (
                <button
                  onClick={() => setShowOtpModal(true)}
                  className="relative group overflow-hidden px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 bg-gradient-to-r from-red-600 via-red-700 to-black shadow-lg shadow-red-600/30 hover:shadow-[#dc2626]/50 hover:scale-[1.03] active:scale-[0.98]"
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

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white transition"
                aria-label="Toggle Theme"
              >
                {theme === "dark" ? <Sun className="h-4 w-4 text-yellow-400" /> : <Moon className="h-4 w-4 text-red-500" />}
              </button>
              <button
                onClick={() => setMobileNavOpen((v) => !v)}
                className="p-2 rounded-xl border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10 transition"
                aria-label="Toggle Mobile Menu"
              >
                {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {mobileNavOpen && (
            <div className={`md:hidden border-t px-6 py-4 space-y-3 ${theme === "light" ? "border-slate-200 bg-white text-black" : "border-white/10 bg-[#070b13] text-white"}`}>
              <Link href="/" onClick={() => setMobileNavOpen(false)} className="block py-1.5 text-xs font-semibold tracking-wider uppercase text-red-500">
                Home
              </Link>
              <Link href="/products" onClick={() => setMobileNavOpen(false)} className="block py-1.5 text-xs font-semibold tracking-wider uppercase">
                Our Products
              </Link>
              <Link href="/industries" onClick={() => setMobileNavOpen(false)} className="block py-1.5 text-xs font-semibold tracking-wider uppercase">
                Industries
              </Link>
              <Link href="/services" onClick={() => setMobileNavOpen(false)} className="block py-1.5 text-xs font-semibold tracking-wider uppercase">
                Services
              </Link>
              <Link href="/about" onClick={() => setMobileNavOpen(false)} className="block py-1.5 text-xs font-semibold tracking-wider uppercase">
                About
              </Link>
              <Link href="/contact" onClick={() => setMobileNavOpen(false)} className="block py-1.5 text-xs font-semibold tracking-wider uppercase">
                Contact
              </Link>
              {!isUnlocked ? (
                <button
                  onClick={() => {
                    setMobileNavOpen(false);
                    setShowOtpModal(true);
                  }}
                  className="w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-red-600 via-red-700 to-black flex items-center justify-center gap-2"
                >
                  Get Into <ArrowRight className="h-3 w-3" />
                </button>
              ) : (
                <button
                  onClick={() => {
                    setMobileNavOpen(false);
                    setIsUnlocked(false);
                    resetLanguageOnOrgLogout();
                  }}
                  className="w-full py-2 border border-red-500/30 text-red-400 rounded-xl text-xs font-bold uppercase"
                >
                  Lock Portals
                </button>
              )}
            </div>
          )}
        </nav>
      )}

      {/* HERO SECTION — ARCHITECTURAL COMMAND SPLIT */}
      {!isUnlocked && (
        <section
          id="home"
          className="relative min-h-[82vh] flex items-center justify-center bg-cover bg-center overflow-hidden py-16 px-6 scroll-mt-20"
          style={{
            backgroundImage: bgImage
              ? theme === "light"
                ? `linear-gradient(to bottom, rgba(248, 250, 252, 0.90), rgba(248, 250, 252, 0.97)), url(${bgImage})`
                : `linear-gradient(to bottom, rgba(7, 11, 19, 0.86), rgba(7, 11, 19, 0.96)), url(${bgImage})`
              : "none",
          }}
        >
          {/* Subtle CAD Blueprint Grid Overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-40"
            style={{
              backgroundImage:
                theme === "light"
                  ? "linear-gradient(to right, rgba(15,23,42,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.06) 1px, transparent 1px)"
                  : "linear-gradient(to right, rgba(56,189,248,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.07) 1px, transparent 1px)",
              backgroundSize: "38px 38px",
            }}
          />
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            {/* Left Copy */}
            <div className="lg:col-span-7 text-center lg:text-left public-fade-up">
              <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold text-red-500 mb-5 tracking-wider uppercase ${theme === "light" ? "bg-white border border-slate-200 shadow-sm" : "bg-white/5 border border-white/10"}`}>
                <Sparkles className="h-3.5 w-3.5" /> Zenelait Construction ERP • 24 Role Portals
              </div>
              <h1 className={`text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight mb-5 leading-[1.1] ${theme === "light" ? "text-black" : "text-white"}`}>
                Engineering Control From{" "}
                <span
                  className={`typing-fade-text text-transparent bg-clip-text bg-gradient-to-r drop-shadow-md ${
                    theme === "light"
                      ? "from-red-600 via-red-700 to-black"
                      : "from-red-600 via-red-200 to-cyan-300"
                  }`}
                >
                  Groundbreak to Handover
                </span>
              </h1>
              <p className={`text-sm sm:text-base mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed ${theme === "light" ? "!text-slate-700 font-medium" : "text-slate-300"}`}>
                Unify project budgets, daily site progress reports, material quality checks, supplier billing approvals,
                contractor progress claims, and 3D architectural previews in one connected construction platform.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start items-center">
                <button
                  onClick={() => setShowOtpModal(true)}
                  className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-red-600 via-red-700 to-black rounded-xl text-xs sm:text-sm font-bold tracking-widest uppercase text-white transition-all duration-300 hover:scale-[1.03] shadow-xl shadow-red-600/30 hover:shadow-red-600/50 active:scale-[0.98] border border-red-500/40"
                >
                  Get Into Portal
                </button>
                <button
                  onClick={() => setShowDemoModal(true)}
                  className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl text-xs sm:text-sm font-bold tracking-widest uppercase text-white transition-all duration-300 hover:scale-[1.03] shadow-xl shadow-blue-500/20 active:scale-[0.98] border border-blue-400/30"
                >
                  Start Demo
                </button>
                <Link
                  href="/products"
                  className={`w-full sm:w-auto px-6 py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase border transition text-center ${
                    theme === "light"
                      ? "border-slate-300 bg-white text-slate-900 hover:bg-slate-100"
                      : "border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
                  }`}
                >
                  Explore Modules
                </Link>
              </div>
            </div>

            {/* Right Architectural Construction Hero Image */}
            <div className="lg:col-span-5">
              <div className={`relative rounded-3xl border overflow-hidden shadow-2xl ${
                theme === "light"
                  ? "bg-white border-slate-200 shadow-slate-300/60"
                  : "bg-[#0c1322] border-cyan-500/20 shadow-black/60"
              }`}>
                <img
                  src="/hero-construction.jpg"
                  alt="Zenelait Construction ERP architectural engineering and 3D blueprint"
                  className="w-full h-[360px] sm:h-[420px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* STATS COUNT BAR */}
      {!isUnlocked && (
        <section className="border-y border-white/5 bg-slate-950/40 py-10">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-extrabold text-red-500 mb-1">24+</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Dedicated Role Portals</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-blue-400 mb-1">120+</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Active Sites Tracked</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-red-500 mb-1">15,000+</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Muster &amp; Crew Logs</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-[#00E5FF] mb-1">100%</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Live MySQL Multi-Tenancy</div>
            </div>
          </div>
        </section>
      )}

      {/* REAL CONSTRUCTION EXECUTION PIPELINE */}
      {!isUnlocked && (
        <section className="py-16 border-b border-white/5 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-[10px] font-bold text-cyan-400 uppercase tracking-widest mb-3">
                Site-to-Boardroom Execution Flow
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">How Real Construction Projects Run on Zenelait ERP</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {[
                { step: "01", title: "Tenders, BoQ & Estimation", detail: "BD & QS teams prepare tender bids, rate analysis, and AI pre-project cost estimates." },
                { step: "02", title: "Procurement & GRN Stores", detail: "Site indents convert to RFQs, Vendor POs, Goods Receipt Notes, and inter-site stock transfers." },
                { step: "03", title: "Field DSR & QA/QC Tests", detail: "Senior Site Engineers log Daily Site Reports, PPE safety checklists, and 7/14/28-day concrete cubes." },
                { step: "04", title: "QS Claims & 3-Way Billing", detail: "Subcontractor progress claims are measured by QS and settled by Finance with GST/TDS compliance." },
                { step: "05", title: "Executive & Client Portal", detail: "Chairman approves CapEx & 3D blueprints while clients view live site photos and payment schedules." },
              ].map((item) => (
                <div
                  key={item.step}
                  className={`rounded-2xl p-5 border transition-all duration-300 ${
                    theme === "light"
                      ? "bg-white border-slate-200 shadow-sm"
                      : "bg-[#0d1424]/75 border-white/10 hover:border-cyan-500/40"
                  }`}
                >
                  <div className="text-xs font-mono font-extrabold text-cyan-400 mb-2">STAGE {item.step}</div>
                  <h3 className={`text-sm font-bold mb-2 ${theme === "light" ? "text-black" : "text-white"}`}>{item.title}</h3>
                  <p className={`text-xs leading-relaxed ${theme === "light" ? "text-slate-600" : "text-slate-400"}`}>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ABOUT SECTION */}
      {!isUnlocked && (
        <section id="about" className="py-24 max-w-5xl mx-auto px-6 scroll-mt-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 tracking-tight">About Zenelait InfoTech</h2>
            <p className="text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
              A leader in designing premium, enterprise-grade cloud software specialized in complex construction site execution, tracking raw material workflows, planning budgets, and managing multi-tenant operations.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition">
              <ShieldCheck className="h-8 w-8 text-red-500 mb-4" />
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
                ? "bg-white border-slate-200 hover:border-red-600/60 shadow-slate-200/70"
                : "bg-gradient-to-r from-red-600/10 via-slate-900/80 to-[#00E5FF]/10 border-white/10 hover:border-red-600/50 shadow-black/20"
            }`}
          >
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-red-500">
                  <Building2 className="h-4 w-4" /> Zenelait InfoTech
                </div>
                <h3 className={`text-xl font-bold ${theme === "light" ? "!text-black" : "text-white"}`}>
                  Enterprise Cloud & AI Software Engineering — Chennai, India
                </h3>
                <p className={`text-xs max-w-2xl leading-relaxed ${theme === "light" ? "!text-slate-800" : "text-slate-300"}`}>
                  Zenelait InfoTech builds full-stack enterprise SaaS platforms including Construction ERP, AI CRM, HRMS, LMS, and Smart Transit portals tailored for high-growth organizations.
                </p>
              </div>
              <span className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-red-600 via-red-700 to-black !text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-red-600/25 group-hover:scale-[1.03] transition-transform">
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
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-red-600 via-red-700 to-black border border-red-600/30 text-xs font-semibold !text-white mb-3 tracking-wide shadow-sm">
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
                className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-red-600/50 hover:bg-white/10 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 shadow-lg shadow-black/20"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-red-600 via-red-700 to-black flex items-center justify-center shadow-lg shadow-red-600/25">
                      <GraduationCap className="h-6 w-6 text-white" />
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-red-500 transition" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1.5">LMS</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Learning Management System for courses, assessments, and training workflows.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-red-500 group-hover:translate-x-1 transition-transform">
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

      {/* INDUSTRIES SECTION */}
      {!isUnlocked && (
        <section id="industries" className="py-20 border-t border-white/5 px-6 scroll-mt-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-red-600 via-red-700 to-black border border-red-600/30 text-[10px] font-bold !text-white uppercase tracking-widest mb-3 shadow-sm">
                Industries We Serve
              </div>
              <h2 className="text-3xl font-bold tracking-tight">Built for Every Construction Vertical</h2>
              <p className={`text-xs mt-2 max-w-2xl mx-auto ${theme === "light" ? "!text-slate-600" : "text-slate-400"}`}>
                Purpose-built workflows, role permissions, and real-time MySQL telemetry tailored for modern engineering and infrastructure enterprises.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { title: "Real Estate & High-Rise Developers", desc: "End-to-end RERA milestones, unit sales CRM, client portals, and snagging workflows.", icon: <Building2 className="h-5 w-5 text-red-400" /> },
                { title: "Infrastructure & Civil EPC", desc: "Multi-site Gantt tracking, predictive delay alerts, BoQ reconciliation, and CapEx control.", icon: <Landmark className="h-5 w-5 text-blue-400" /> },
                { title: "Commercial & Industrial Contractors", desc: "Daily Site Reports (DSR), concrete cube QA/QC logs, and equipment fleet monitoring.", icon: <Wrench className="h-5 w-5 text-emerald-400" /> },
                { title: "MEP & Trade Subcontractors", desc: "Dedicated subcontractor portal for crew headcount, scope progress, and certified claims.", icon: <Users className="h-5 w-5 text-amber-400" /> },
                { title: "Architectural & PMC Studios", desc: "AI 3D blueprint generation, drawing revision control, and Chairman board approvals.", icon: <Sparkles className="h-5 w-5 text-purple-400" /> },
                { title: "Material Suppliers & Ready-Mix", desc: "Vendor RFQ bidding, Purchase Order fulfillment, GRN store ledgers, and settlement tracking.", icon: <ShieldCheck className="h-5 w-5 text-cyan-400" /> },
              ].map((ind) => (
                <div
                  key={ind.title}
                  className={`rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 ${
                    theme === "light"
                      ? "bg-white border-slate-200 shadow-sm hover:border-red-600/40"
                      : "bg-[#0d1424]/80 border-white/10 hover:border-red-600/40"
                  }`}
                >
                  <div className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 grid place-items-center mb-4">
                    {ind.icon}
                  </div>
                  <h3 className={`text-sm font-bold mb-2 ${theme === "light" ? "text-black" : "text-white"}`}>{ind.title}</h3>
                  <p className={`text-xs leading-relaxed ${theme === "light" ? "text-slate-600" : "text-slate-400"}`}>{ind.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SERVICES SECTION */}
      {!isUnlocked && (
        <section id="services" className="py-20 border-t border-white/5 bg-slate-950/40 px-6 scroll-mt-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-3">
                Enterprise Services
              </div>
              <h2 className="text-3xl font-bold tracking-tight">Implementation, AI &amp; Cloud Services</h2>
              <p className={`text-xs mt-2 max-w-2xl mx-auto ${theme === "light" ? "!text-slate-600" : "text-slate-400"}`}>
                From custom role-based ERP onboarding to AI-assisted estimation and 24/7 cloud operations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { title: "Multi-Tenant ERP Setup", desc: "Dedicated tenant isolation, custom branding, and live MySQL migration for your organization." },
                { title: "Custom Roles & Workflows", desc: "Tailor-made Customizable Packages enabling exact roles and per-role features on demand." },
                { title: "AI Estimation & 3D CAD", desc: "Automated pre-project cost estimation, predictive delay modeling, and 3D blueprint studio." },
                { title: "24/7 Support & Training", desc: "Role-specific onboarding for Chairman, Directors, PMs, QS, Site Engineers, and Vendors." },
              ].map((srv, idx) => (
                <div
                  key={srv.title}
                  className={`rounded-2xl p-5 border transition-all duration-300 ${
                    theme === "light"
                      ? "bg-white border-slate-200 shadow-sm hover:border-emerald-500/40"
                      : "bg-[#0d1424]/80 border-white/10 hover:border-emerald-500/40"
                  }`}
                >
                  <div className="text-[10px] font-mono font-extrabold text-emerald-400 mb-2">0{idx + 1} • SERVICE</div>
                  <h3 className={`text-sm font-bold mb-2 ${theme === "light" ? "text-black" : "text-white"}`}>{srv.title}</h3>
                  <p className={`text-xs leading-relaxed ${theme === "light" ? "text-slate-600" : "text-slate-400"}`}>{srv.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* WHY CHOOSE ZENELAIT ERP + TECHNOLOGIES WE USE (TECH4LYF-INSPIRED EDITORIAL BAND) */}
      {!isUnlocked && (
        <section className="py-20 border-t border-white/5 px-6">
          <div className="max-w-7xl mx-auto space-y-16">
            {/* Why Choose Zenelait ERP */}
            <div className={`rounded-3xl border p-8 md:p-10 ${
              theme === "light"
                ? "bg-white border-slate-200 shadow-lg shadow-slate-200/60"
                : "bg-gradient-to-br from-[#0c1324] via-[#0a101d] to-[#11192e] border-white/10"
            }`}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 space-y-3">
                  <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-red-500">
                    WHY CHOOSE ZENELAIT ERP?
                  </div>
                  <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${theme === "light" ? "text-black" : "text-white"}`}>
                    Built in Chennai, Delivered Across India &amp; Worldwide
                  </h2>
                  <p className={`text-xs sm:text-sm leading-relaxed ${theme === "light" ? "text-slate-600" : "text-slate-400"}`}>
                    Trusted by high-rise builders, infrastructure EPCs, and PMC teams to eliminate manual spreadsheets,
                    prevent cost overruns, and synchronize site execution with boardroom decisions.
                  </p>
                </div>
                <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { metric: "99%", label: "BoQ & Billing Accuracy", color: "text-emerald-400" },
                    { metric: "98%", label: "On-Time Site Reporting", color: "text-cyan-400" },
                    { metric: "24+", label: "Dedicated Role Portals", color: "text-red-500" },
                    { metric: "4.98★", label: "Enterprise Client Rating", color: "text-amber-400" },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className={`rounded-2xl p-4 border text-center ${
                        theme === "light"
                          ? "bg-slate-50 border-slate-200"
                          : "bg-[#070b13]/80 border-white/10"
                      }`}
                    >
                      <div className={`text-2xl sm:text-3xl font-extrabold ${m.color}`}>{m.metric}</div>
                      <div className={`text-[11px] mt-1 font-medium ${theme === "light" ? "text-slate-600" : "text-slate-400"}`}>{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Technologies We Use & Trusted Leaders */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              <div className={`rounded-2xl border p-7 ${
                theme === "light" ? "bg-white border-slate-200" : "bg-[#0d1424]/75 border-white/10"
              }`}>
                <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400 mb-2">
                  ENTERPRISE ARCHITECTURE
                </div>
                <h3 className={`text-xl font-bold mb-4 ${theme === "light" ? "text-black" : "text-white"}`}>
                  Technologies We Use
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    "Next.js 15 App Router",
                    "Spring Boot 3.2",
                    "MySQL / TiDB Cloud",
                    "FastAPI AI Engine",
                    "Three.js 3D CAD",
                    "JWT Multi-Tenancy",
                    "Tailwind CSS",
                    "REST & Real-Time Alerts",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                        theme === "light"
                          ? "bg-slate-50 border-slate-200 text-slate-800"
                          : "bg-white/5 border-white/10 text-slate-200"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className={`rounded-2xl border p-7 flex flex-col justify-between ${
                theme === "light" ? "bg-white border-slate-200" : "bg-[#0d1424]/75 border-white/10"
              }`}>
                <div>
                  <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-red-500 mb-2">
                    TRUSTED BY INDUSTRY LEADERS
                  </div>
                  <h3 className={`text-xl font-bold mb-3 ${theme === "light" ? "text-black" : "text-white"}`}>
                    Powering Multi-Tenant Construction Groups
                  </h3>
                  <p className={`text-xs leading-relaxed mb-4 ${theme === "light" ? "text-slate-600" : "text-slate-400"}`}>
                    Every organization operates in an isolated MySQL workspace with custom branding, role governance, and real-time executive telemetry.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => setShowDemoModal(true)}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 via-red-700 to-black text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-red-600/20 hover:brightness-110 transition"
                  >
                    Schedule Live Walkthrough
                  </button>
                  <button
                    onClick={() => setShowOtpModal(true)}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border transition ${
                      theme === "light"
                        ? "border-slate-300 text-slate-800 hover:bg-slate-100"
                        : "border-white/15 text-slate-200 hover:bg-white/10"
                    }`}
                  >
                    Organization Login
                  </button>
                </div>
              </div>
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
                      : "border-white/10 hover:border-red-600/40 bg-white/5 hover:bg-gradient-to-r from-red-600 via-red-700 to-black/15 text-slate-300 hover:text-white shadow-black/10"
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
                : "bg-gradient-to-br from-[#0A2540]/95 via-[#0c1b30]/98 to-[#130E20]/95 border-red-600/70 shadow-[#dc2626]/20 text-white"
            }`}
          >
            {/* Ambient Background Glows */}
            <div className="absolute top-0 right-0 h-40 w-40 bg-gradient-to-r from-red-600 via-red-700 to-black/10 blur-[60px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 h-40 w-40 bg-blue-600/10 blur-[60px] rounded-full pointer-events-none" />

            <div className="flex justify-between items-center mb-5 relative z-10">
              <h3
                className={`text-xl font-extrabold tracking-tight flex items-center gap-2.5 ${
                  theme === "light" ? "!text-red-600" : "text-red-500"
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
                    theme === "light" ? "!text-red-700" : "text-red-500"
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
                        : "bg-[#071321] border-blue-900/40 text-white focus:ring-[#dc2626]"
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
                                : "text-slate-200 hover:bg-gradient-to-r from-red-600 via-red-700 to-black/20 hover:text-white"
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
                        : "bg-[#071321] border-blue-900/40 text-white focus:ring-[#dc2626]"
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
                  <Lock className={`absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 ${theme === "light" ? "text-slate-500" : "text-slate-400"}`} />
                  <input
                    type={showOrgPassword ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    className={`w-full border rounded-xl pl-10 pr-10 py-2.5 text-xs focus:outline-none focus:ring-2 ${
                      theme === "light"
                        ? "bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400 focus:ring-red-500"
                        : "bg-[#071321] border-blue-900/40 text-white focus:ring-[#dc2626]"
                    }`}
                    value={orgPassword}
                    onChange={(e) => {
                      setOrgPassword(e.target.value);
                      setAuthError("");
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowOrgPassword(!showOrgPassword)}
                    aria-label={showOrgPassword ? "Hide password" : "Show password"}
                    className={`absolute right-3 top-1/2 -translate-y-1/2 transition-colors ${theme === "light" ? "text-slate-500 hover:text-slate-900" : "text-slate-400 hover:text-white"}`}
                  >
                    {showOrgPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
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
                    : "bg-gradient-to-r from-red-600 via-red-700 to-black shadow-red-600/25"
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
                  theme === "light" ? "!text-red-600" : "text-red-500"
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
                <span className={theme === "light" ? "!text-red-600 font-semibold" : "text-red-400"}>venderstructural&0123</span> /{" "}
                <span className={theme === "light" ? "!text-red-600 font-semibold" : "text-red-400"}>vender@123</span>
              </div>
            </div>

          </div>
        </div>
      )}

      <DemoModal isOpen={showDemoModal} onClose={() => setShowDemoModal(false)} theme={theme} />

      {/* FOOTER & CONTACT */}
      {!isUnlocked && (
        <footer id="contact" className="border-t border-white/10 bg-[#040810]/95 backdrop-blur-md pt-16 pb-0 text-slate-400 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
              {/* Column 1: Logo & Brand Description */}
              <div className="flex flex-col gap-4">
                <div className="group/brand flex items-center gap-3">
                  <ZenelaitHoverLogo
                    sizeClass="h-11 w-14"
                    hoverSizeClass="group-hover/brand:w-[240px] group-hover/brand:h-[54px] hover:w-[240px] hover:h-[54px]"
                    className="bg-gradient-to-br from-red-600 to-[#0A2540] shadow-lg shadow-red-600/20"
                    alt="logo"
                  />
                  <div className="group-hover/brand:hidden">
                    <div className={`font-extrabold tracking-wide text-base ${theme === "light" ? "!text-black" : "text-white"}`}>
                      Zenelait InfoTech
                    </div>
                    <div className="text-[8px] text-red-500 tracking-widest uppercase font-mono font-bold">
                      Enterprise Software & ERP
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
                    <a href="mailto:info@zenelaitinfotech.com" className="hover:text-red-500 transition">
                      info@zenelaitinfotech.com
                    </a>
                  </li>
                  <li>
                    <span className="text-slate-400 font-semibold">Website:</span>{" "}
                    <a
                      href="https://zenelaitinfotech.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-red-500 hover:underline font-semibold inline-flex items-center gap-1"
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
                  className="group/brand font-bold hover:text-red-500 transition inline-flex items-center gap-2"
                >
                  <ZenelaitHoverLogo
                    sizeClass="h-6 w-8"
                    hoverSizeClass="group-hover/brand:w-[220px] group-hover/brand:h-[38px] hover:w-[220px] hover:h-[38px]"
                    className="border border-white/10 shadow-sm"
                    alt="Zenelait InfoTech logo"
                  />
                  <span style={{ color: theme === "light" ? "#ffffff" : "#000000" }} className="group-hover/brand:hidden">Zenelait InfoTech</span>
                  <ExternalLink className="h-3 w-3 group-hover/brand:hidden" />
                </a>
              </div>
              <div className="text-center md:text-right">
                <p className={theme === "light" ? "!text-slate-200" : "!text-slate-900 font-medium"}>
                  © 2026 Zenelait InfoTech. All rights reserved.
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
