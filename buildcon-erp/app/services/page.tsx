"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import PublicNavbar from "@/components/PublicNavbar";

interface PropertyService {
  num: string;
  title: string;
  category: "Residential" | "Commercial & Land" | "Lifecycle & Resale";
  desc: string;
  image: string;
}

const PROPERTY_SERVICES: PropertyService[] = [
  {
    num: "01",
    title: "Residential Flat Sales",
    category: "Residential",
    desc: "Modern 1, 2 & 3 BHK residential flats with RERA-verified milestones, transparent cost sheets, and live site photo updates.",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80",
  },
  {
    num: "02",
    title: "Luxury Apartment Sales",
    category: "Residential",
    desc: "Premium sky-residences and penthouses featuring clubhouses, landscaped decks, and digital snag-free handover.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
  },
  {
    num: "03",
    title: "Independent House Sales",
    category: "Residential",
    desc: "Turnkey individual homes engineered with certified structural concrete cube logs and custom architectural finishes.",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80",
  },
  {
    num: "04",
    title: "Villa and Bungalow Sales",
    category: "Residential",
    desc: "Gated-community villas and bespoke bungalows with private gardens, solar rooftops, and full BoQ transparency.",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80",
  },
  {
    num: "05",
    title: "Duplex House Sales",
    category: "Residential",
    desc: "Double-height contemporary duplex homes with mezzanine living, modular interiors, and QA/QC-certified execution.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
  },
  {
    num: "06",
    title: "Commercial Building Sales",
    category: "Commercial & Land",
    desc: "Multi-storey commercial towers and business complexes delivered with full CapEx governance and fire-safety compliance.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
  },
  {
    num: "07",
    title: "Office Space Sales",
    category: "Commercial & Land",
    desc: "Grade-A corporate office floors and smart workspaces engineered with HVAC, MEP precision, and flexible layouts.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
  },
  {
    num: "08",
    title: "Shop and Showroom Sales",
    category: "Commercial & Land",
    desc: "High-visibility retail shops and glass-frontage showrooms located on prime commercial corridors.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80",
  },
  {
    num: "09",
    title: "Plot and Land Sales",
    category: "Commercial & Land",
    desc: "Clear-title residential, commercial, and industrial plots with digital boundary surveys and layout approvals.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
  },
  {
    num: "10",
    title: "Pre-Launch Property Sales",
    category: "Lifecycle & Resale",
    desc: "Priority unit reservations, early-bird pricing, and AI 3D architectural walkthroughs before groundbreak.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80",
  },
  {
    num: "11",
    title: "Ready-to-Move Property Sales",
    category: "Lifecycle & Resale",
    desc: "OC-received, finished homes and commercial suites ready for immediate occupation and key handover.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
  },
  {
    num: "12",
    title: "Under-Construction Property Sales",
    category: "Lifecycle & Resale",
    desc: "Construction-linked payment schedules synced directly with live Daily Site Reports (DSR) and milestone photos.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80",
  },
  {
    num: "13",
    title: "Resale Property Services",
    category: "Lifecycle & Resale",
    desc: "End-to-end structural audit, fair market valuation, documentation verification, and smooth resale closing.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80",
  },
];

export default function ServicesPage() {
  const [theme, setTheme] = useState("dark");
  const [category, setCategory] = useState<"All" | PropertyService["category"]>("All");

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
  const visible = category === "All" ? PROPERTY_SERVICES : PROPERTY_SERVICES.filter((s) => s.category === category);

  return (
    <main className={`min-h-screen font-sans transition-colors duration-300 ${isLight ? "light-theme bg-slate-50 text-black" : "bg-[#070b13] text-white"}`}>
      <PublicNavbar theme={theme} onToggleTheme={toggleTheme} />

      <section className="max-w-7xl mx-auto px-6 pt-14 pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-400 mb-2">
              Real Estate &amp; Construction Services
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-3">
              Property &amp; Development Services
            </h1>
            <p className={`text-sm sm:text-base max-w-2xl ${isLight ? "text-slate-700" : "text-slate-300"}`}>
              Explore our complete portfolio of residential, luxury, commercial, land, pre-launch, ready-to-move, under-construction, and resale property services.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["All", "Residential", "Commercial & Land", "Lifecycle & Resale"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                  category === cat
                    ? "bg-[#FF2E93] border-[#FF2E93] text-white shadow-md shadow-pink-500/20"
                    : isLight
                    ? "bg-white border-slate-300 text-slate-700 hover:bg-slate-100"
                    : "bg-[#0d1424] border-white/10 text-slate-300 hover:border-white/25"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((s) => (
            <div
              key={s.num}
              className={`group rounded-2xl border overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#FF2E93]/45 ${
                isLight ? "bg-white border-slate-200 shadow-sm" : "bg-[#0d1424] border-white/10"
              }`}
            >
              <div>
                <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold text-emerald-300">
                    {s.num} • {s.category}
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 text-white">
                    <Building2 className="h-4 w-4 text-[#FF2E93] shrink-0" />
                    <h2 className="text-base font-bold leading-snug">{s.title}</h2>
                  </div>
                </div>
                <div className="p-5">
                  <p className={`text-xs leading-relaxed ${isLight ? "text-slate-600" : "text-slate-400"}`}>{s.desc}</p>
                </div>
              </div>

              <div className="px-5 pb-5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF2E93] hover:underline"
                >
                  Enquire Now <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
