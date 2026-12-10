"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import PublicNavbar from "@/components/PublicNavbar";

export default function AboutPage() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("buildcon_theme") || "dark";
      setTheme(saved);
      document.documentElement.classList.toggle("light-theme", saved === "light");
      document.body.classList.toggle("light-theme", saved === "light");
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

  // Palette matching uploaded luxury editorial templates (Dark & Light)
  const bgPage = isLight ? "#F1E9D8" : "#12141A";
  const fgPage = isLight ? "#14161C" : "#F1E9D8";
  const mutedFg = isLight ? "#4B4A46" : "#B8B09E";
  const goldBorder = "#B39A5B";
  const goldAccent = isLight ? "#6B1420" : "#C9B070";
  const romanAccent = isLight ? "#8F7632" : "#C9B070";

  return (
    <main
      style={{ backgroundColor: bgPage, color: fgPage, fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}
      className="min-h-screen transition-colors duration-300"
    >
      <style dangerouslySetInnerHTML={{
        __html: `
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&family=Inter:wght@400;500;600&display=swap');
          #about-luxury .font-luxury-serif { font-family: 'Playfair Display', Georgia, serif !important; }
          #about-luxury .keep-band-light, #about-luxury .keep-band-light * { color: #14161C !important; }
          #about-luxury .keep-band-light .vision-label { color: #6B1420 !important; }
          #about-luxury .keep-band-light .vision-body { color: #4A4A52 !important; }
          #about-luxury .keep-band-dark, #about-luxury .keep-band-dark * { color: #F1E9D8 !important; }
          #about-luxury .keep-band-dark .gold-num { color: #D9C080 !important; }
          #about-luxury .keep-band-dark .gold-num-light { color: #C9B070 !important; }
          #about-luxury .keep-band-dark .cta-btn-light { color: #14161C !important; }
        `
      }} />

      <PublicNavbar theme={theme} onToggleTheme={toggleTheme} />

      <div
        id="about-luxury"
        className="max-w-[1280px] mx-auto px-6 sm:px-12 lg:px-[72px] pt-12 pb-20 flex flex-col gap-16 sm:gap-[72px]"
      >
        {/* Top Editorial Hairline Header */}
        <div
          style={{ borderBottom: `1px solid ${goldBorder}` }}
          className="flex flex-wrap justify-between items-center gap-3 pb-6 text-xs tracking-[0.32em] uppercase public-fade-up"
        >
          <span className="font-semibold">Zenelait InfoTech</span>
          <span style={{ color: mutedFg }}>  Est. Global Standard</span>
        </div>

        {/* Hero Statement */}
        <div className="flex flex-col gap-7 max-w-[1000px] public-fade-up">
          <div
            style={{ color: goldAccent }}
            className="flex items-center gap-4 text-xs tracking-[0.3em] uppercase font-semibold"
          >
            <span style={{ width: 48, height: 1, backgroundColor: goldBorder, display: "inline-block" }} />
            About Us
          </div>

          <h1 className="font-luxury-serif font-semibold text-5xl sm:text-7xl lg:text-[88px] leading-[1.03] tracking-[-0.02em] m-0">
            The private command behind{" "}
            <span style={{ color: goldAccent, fontStyle: "italic" }}>iconic</span>{" "}
            skylines.
          </h1>

          <p
            style={{ color: mutedFg }}
            className="text-base sm:text-[18px] leading-[1.7] max-w-[620px] m-0"
          >
            Bespoke enterprise platforms and institutional capital governance for premier developers, EPC conglomerates and global service leaders.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/contact"
              style={{
                padding: "17px 36px",
                backgroundColor: "#6B1420",
                border: `1px solid ${goldBorder}`,
                color: "#F1E9D8",
              }}
              className="text-xs font-semibold tracking-[0.2em] uppercase no-underline transition-all duration-300 hover:brightness-110"
            >
              Private Briefing
            </Link>
            <Link
              href="/products"
              style={{
                padding: "17px 36px",
                border: `1px solid ${fgPage}`,
                color: fgPage,
              }}
              className="text-xs font-semibold tracking-[0.2em] uppercase no-underline transition-all duration-300 hover:opacity-80"
            >
              Explore Suites
            </Link>
          </div>
        </div>

        {/* 4-Column Metric Strip */}
        <div
          style={{
            backgroundColor: isLight ? "#14161C" : "#6B1420",
            borderTop: `3px solid ${goldBorder}`,
          }}
          className={`keep-band-dark rounded-2xl overflow-hidden flex flex-wrap gap-4 sm:gap-6 px-6 sm:px-10 py-6 public-smooth-card ${isLight ? "justify-center text-center" : ""
            }`}
        >
          {[
            { num: "24+", label: "Executive Portals" },
            { num: "99.9%", label: "Availability" },
            { num: "8", label: "Flagship Suites" },
            { num: "360°", label: "Governance View" },
          ].map((m) => (
            <div
              key={m.label}
              style={{ border: "1px solid rgba(179, 154, 91, 0.28)" }}
              className={`flex-1 min-w-[180px] rounded-xl px-5 py-6 bg-white/[0.04] ${isLight ? "flex flex-col items-center text-center" : ""
                }`}
            >
              <div
                className={`font-luxury-serif text-5xl sm:text-[64px] leading-none ${isLight ? "gold-num-light" : "gold-num"
                  }`}
              >
                {m.num}
              </div>
              <div className="text-xs tracking-[0.18em] uppercase mt-2.5">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Vision & Mission Editorial Band */}
        <div
          style={{
            backgroundColor: isLight ? "#6B1420" : "#F1E9D8",
          }}
          className={`${isLight ? "keep-band-dark text-center" : "keep-band-light"
            } rounded-2xl overflow-hidden p-6 sm:p-12 flex flex-wrap gap-6 sm:gap-10 public-smooth-card`}
        >
          <div
            style={{ border: "1px solid rgba(179, 154, 91, 0.35)" }}
            className={`flex-1 min-w-[280px] rounded-xl p-6 sm:p-8 ${isLight ? "bg-black/15 flex flex-col items-center text-center" : "bg-white/40"
              }`}
          >
            <div
              style={{ color: isLight ? "#D9C080" : "#6B1420" }}
              className="vision-label text-xs tracking-[0.3em] uppercase font-semibold mb-4"
            >
              Our Vision
            </div>
            <h2 className="font-luxury-serif font-medium text-3xl sm:text-[44px] leading-[1.08] mb-4 mt-0">
              The global benchmark for infrastructure intelligence.
            </h2>
            <p
              style={{ color: isLight ? "#E6DCC4" : "#4A4A52" }}
              className={`vision-body text-[15px] leading-[1.7] m-0 ${isLight ? "max-w-[480px] mx-auto" : ""}`}
            >
              Transforming complex capital projects into predictable, transparent and highly profitable digital operations.
            </p>
          </div>

          <div
            style={{ border: "1px solid rgba(179, 154, 91, 0.35)" }}
            className={`flex-1 min-w-[280px] rounded-xl p-6 sm:p-8 ${isLight ? "bg-black/15 flex flex-col items-center text-center" : "bg-white/40"
              }`}
          >
            <div
              style={{ color: isLight ? "#D9C080" : "#6B1420" }}
              className="vision-label text-xs tracking-[0.3em] uppercase font-semibold mb-4"
            >
              Our Mission
            </div>
            <h2 className="font-luxury-serif font-medium text-3xl sm:text-[44px] leading-[1.08] mb-4 mt-0">
              Leadership, field and finance, unified.
            </h2>
            <p
              style={{ color: isLight ? "#E6DCC4" : "#4A4A52" }}
              className={`vision-body text-[15px] leading-[1.7] m-0 ${isLight ? "max-w-[480px] mx-auto" : ""}`}
            >
              One sovereign platform connecting chairmen, directors, engineers, vendors and clients.
            </p>
          </div>
        </div>

        {/* Three Roman Numeral Architectural Pillars */}
        <div
          style={{ borderTop: `1px solid ${goldBorder}` }}
          className="flex flex-wrap gap-6"
        >
          {[
            {
              roman: "I",
              title: "Sovereign Tenancy",
              desc: "Isolated, branded environments with custom roles and executive dashboards.",
            },
            {
              roman: "II",
              title: "Lifecycle Continuity",
              desc: "From land and 3D design to procurement, site execution and handover.",
            },
            {
              roman: "III",
              title: "Institutional Audit",
              desc: "Boardroom-grade approval trails and real-time portfolio oversight.",
            },
          ].map((p) => (
            <div key={p.roman} className="flex-1 min-w-[260px] pt-9 pr-4">
              <div style={{ color: romanAccent }} className="font-luxury-serif text-[32px]">
                {p.roman}
              </div>
              <div className="font-luxury-serif text-[28px] my-2">{p.title}</div>
              <div style={{ color: mutedFg }} className="text-sm leading-[1.7]">
                {p.desc}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Executive Briefing Band */}
        <div
          style={{
            backgroundColor: isLight ? "#14161C" : "#6B1420",
            borderTop: `3px solid ${goldBorder}`,
          }}
          className="keep-band-dark p-8 sm:p-14 flex flex-wrap gap-8 items-center justify-between public-smooth-card"
        >
          <div className="max-w-[620px]">
            <div className="font-luxury-serif text-4xl sm:text-[48px] leading-[1.05]">
              Ready to transform your organization?
            </div>
            <div className="text-[15px] leading-[1.7] mt-3 opacity-90">
              A private demonstration tailored to your portfolio and role structure.
            </div>
          </div>

          <Link
            href="/contact"
            style={{
              padding: "17px 36px",
              backgroundColor: isLight ? "#6B1420" : "#F1E9D8",
              border: `1px solid ${goldBorder}`,
              color: isLight ? "#F1E9D8" : "#14161C",
            }}
            className={`${isLight ? "" : "cta-btn-light"
              } text-xs font-semibold tracking-[0.2em] uppercase no-underline transition-all duration-300 hover:brightness-105`}
          >
            Request Briefing
          </Link>
        </div>
      </div>
    </main>
  );
}
