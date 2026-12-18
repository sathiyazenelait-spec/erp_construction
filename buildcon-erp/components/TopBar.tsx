"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Calendar, Plus, X } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { HeaderFilterButton, HeaderNotificationBell } from "@/components/HeaderControls";

export default function TopBar({ greeting, subtitle }: { greeting: string; subtitle: string }) {
  const [dateLabel, setDateLabel] = useState("Today");
  const [showQuick, setShowQuick] = useState(false);

  useEffect(() => {
    setDateLabel(
      new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    );
  }, []);

  return (
    <header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3 sm:py-4 flex flex-wrap items-center gap-2 sm:gap-4">
      <div className="flex-1 min-w-[200px]">
        <h1 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">{greeting} <span>👋</span></h1>
        <p className="text-xs sm:text-sm text-slate-500">{subtitle}</p>
      </div>
      <LanguageSwitcher variant="compact" />
      <div className="btn-ghost flex items-center text-xs font-semibold">
        <Calendar className="h-4 w-4 mr-1" /> {dateLabel}
      </div>
      <HeaderFilterButton />
      <HeaderNotificationBell />
      <div className="relative">
        <button
          type="button"
          onClick={() => setShowQuick((v) => !v)}
          className="btn-primary flex items-center"
        >
          <Plus className="h-4 w-4 mr-1" /> Quick Action
        </button>
        {showQuick && (
          <div className="fixed inset-x-3 top-16 sm:inset-x-auto sm:absolute sm:right-0 sm:top-11 sm:w-56 bg-[#0E1726] border border-slate-700/80 rounded-2xl shadow-2xl p-2 z-[90] text-xs text-slate-200">
            <div className="flex items-center justify-between px-2 py-1.5 border-b border-slate-800 mb-1">
              <span className="font-bold text-slate-300">Quick Links</span>
              <button type="button" onClick={() => setShowQuick(false)} className="text-slate-400 hover:text-white">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <Link href="/drawings" onClick={() => setShowQuick(false)} className="block px-3 py-2 rounded-lg hover:bg-slate-800">
              Drawings & Blueprints
            </Link>
            <Link href="/meetings" onClick={() => setShowQuick(false)} className="block px-3 py-2 rounded-lg hover:bg-slate-800">
              Meetings & Action Items
            </Link>
            <Link href="/notifications" onClick={() => setShowQuick(false)} className="block px-3 py-2 rounded-lg hover:bg-slate-800">
              Notifications Center
            </Link>
            <Link href="/compliance" onClick={() => setShowQuick(false)} className="block px-3 py-2 rounded-lg hover:bg-slate-800">
              Compliance & Permits
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
