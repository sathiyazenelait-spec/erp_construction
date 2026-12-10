"use client";
import React, { useState, useRef, useEffect } from "react";
import { Globe, Check, ChevronDown } from "lucide-react";
import { useLanguage, AppLanguage } from "@/lib/i18n";

interface Props {
  variant?: "floating" | "inline" | "compact";
  forceShow?: boolean;
  tone?: "dark" | "light";
}

export default function LanguageSwitcher({ variant = "inline", forceShow = false, tone = "dark" }: Props) {
  const { language, setLanguage, canSwitchLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!canSwitchLanguage && !forceShow) return null;

  const selectLang = (lang: AppLanguage) => {
    setLanguage(lang);
    setOpen(false);
  };

  if (variant === "floating") {
    return (
      <div ref={menuRef} className="relative lang-switcher-root" data-no-translate="true">
        {open && (
          <div className="absolute bottom-14 right-0 w-48 rounded-xl bg-slate-900 border border-white/15 shadow-2xl shadow-black/60 p-1.5 z-50 backdrop-blur-md">
            <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-white/10 mb-1">
              Settings · Language
            </div>
            <button
              type="button"
              onClick={() => selectLang("en")}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition ${
                language === "en"
                  ? "bg-blue-600/20 text-blue-300 border border-blue-500/30"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span>English (Default)</span>
              {language === "en" && <Check className="h-3.5 w-3.5 text-blue-400" />}
            </button>
            <button
              type="button"
              onClick={() => selectLang("ta")}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition mt-1 ${
                language === "ta"
                  ? "bg-emerald-600/20 text-emerald-300 border border-emerald-500/30"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span>தமிழ் (Tamil)</span>
              {language === "ta" && <Check className="h-3.5 w-3.5 text-emerald-400" />}
            </button>
          </div>
        )}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="h-[52px] px-3.5 rounded-full bg-slate-900 border border-white/15 text-slate-200 hover:text-white hover:bg-slate-800 shadow-xl shadow-black/40 flex items-center gap-2 transition-all duration-300 hover:scale-105 active:scale-95"
          title="Language Settings (English / தமிழ்)"
        >
          <Globe className="h-4 w-4 text-emerald-400" />
          <span className="text-xs font-bold uppercase">{language === "ta" ? "தமிழ்" : "EN"}</span>
          <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
        </button>
      </div>
    );
  }

  return (
    <div ref={menuRef} className="relative inline-block lang-switcher-root" data-no-translate="true">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-2 rounded-xl border transition ${
          tone === "light"
            ? "border-slate-300 bg-white hover:bg-slate-100 text-black font-semibold"
            : "border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white"
        } ${
          variant === "compact" ? "px-2.5 py-1.5 text-[11px]" : "px-3.5 py-2 text-xs font-semibold"
        }`}
        title="Language Settings"
      >
        <Globe className={`h-3.5 w-3.5 ${tone === "light" ? "text-emerald-600" : "text-emerald-400"}`} />
        <span className={tone === "light" ? "text-black" : ""}>{language === "ta" ? "தமிழ் (Tamil)" : "English"}</span>
        <ChevronDown className={`h-3 w-3 ${tone === "light" ? "text-black" : "text-slate-400"}`} />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 rounded-xl bg-slate-900 border border-white/15 shadow-2xl shadow-black/60 p-1.5 z-50 backdrop-blur-md">
          <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-white/10 mb-1">
            Language Setting
          </div>
          <button
            type="button"
            onClick={() => selectLang("en")}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition ${
              language === "en"
                ? "bg-blue-600/20 text-blue-300 border border-blue-500/30"
                : "text-slate-300 hover:bg-white/5 hover:text-white"
            }`}
          >
            <span>English (Default)</span>
            {language === "en" && <Check className="h-3.5 w-3.5 text-blue-400" />}
          </button>
          <button
            type="button"
            onClick={() => selectLang("ta")}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition mt-1 ${
              language === "ta"
                ? "bg-emerald-600/20 text-emerald-300 border border-emerald-500/30"
                : "text-slate-300 hover:bg-white/5 hover:text-white"
            }`}
          >
            <span>தமிழ் (Tamil)</span>
            {language === "ta" && <Check className="h-3.5 w-3.5 text-emerald-400" />}
          </button>
        </div>
      )}
    </div>
  );
}
