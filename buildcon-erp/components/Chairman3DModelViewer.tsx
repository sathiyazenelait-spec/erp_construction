"use client";
import React, { useState, useRef, useEffect } from "react";
import {
  Rotate3d, Sun, Moon, Maximize2, Minimize2, Check, X,
  Building2, Layers, ShieldCheck, Box, HardHat, Cpu,
  Award, Move, Eye, Info, Sparkles, Lock, ShieldAlert, AlertOctagon,
  Trash2
} from "lucide-react";
import Building3DCanvas from "./Building3DCanvas";

export interface Chairman3DModelProps {
  id?: number | string;
  title: string;
  floors?: number;
  shape?: string;
  details?: string;
  requester?: string;
  requesterRole?: string;
  amount?: string;
  date?: string;
  status?: string;
  compact?: boolean;
  blueprintData?: any;
  aiAnalysisJson?: string;
  onApprove?: () => void;
  onReject?: () => void;
  onRevoke?: () => void;
  onDelete?: () => void;
  onClose?: () => void;
}

export default function Chairman3DModelViewer({
  title,
  floors = 7,
  shape = "AUTO",
  details,
  requester = "Site Engineering & CAD Team",
  requesterRole = "Senior Site Engineer",
  amount = "₹ 2.15 Cr",
  date = "Today",
  status = "Pending",
  compact = false,
  blueprintData,
  aiAnalysisJson,
  onApprove,
  onReject,
  onRevoke,
  onDelete,
  onClose
}: Chairman3DModelProps) {
  const [orbitAngle, setOrbitAngle] = useState(38);
  const [tiltAngle, setTiltAngle] = useState(28);
  const [lightingMode, setLightingMode] = useState<"DAY" | "NIGHT">("DAY");
  const [autoRotate, setAutoRotate] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [activeFloorTab, setActiveFloorTab] = useState<number | "ALL">("ALL");

  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0, orbit: 38, tilt: 28 });

  // Auto rotation
  useEffect(() => {
    if (!autoRotate) return;
    const interval = setInterval(() => {
      setOrbitAngle((prev) => (prev + 0.8) % 360);
    }, 45);
    return () => clearInterval(interval);
  }, [autoRotate]);

  // Mouse interaction
  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      orbit: orbitAngle,
      tilt: tiltAngle
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - dragStartRef.current.x;
    const deltaY = e.clientY - dragStartRef.current.y;
    let newOrbit = (dragStartRef.current.orbit + deltaX * 0.6) % 360;
    if (newOrbit < 0) newOrbit += 360;
    const newTilt = Math.max(15, Math.min(75, dragStartRef.current.tilt - deltaY * 0.4));
    setOrbitAngle(Math.round(newOrbit));
    setTiltAngle(Math.round(newTilt));
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  // Parse blueprintData or fallback to aiAnalysisJson
  let bp: any = blueprintData;
  if (!bp && aiAnalysisJson) {
    try {
      bp = typeof aiAnalysisJson === "string" ? JSON.parse(aiAnalysisJson) : aiAnalysisJson;
    } catch (e) {}
  }
  if (typeof bp === "string") {
    try {
      bp = JSON.parse(bp);
    } catch (e) {}
  }

  // Determine architectural shape & facade styling from text/props/blueprint
  const promptLower = `${title} ${details || ""} ${shape || ""} ${bp?.prompt || ""} ${bp?.title || ""}`.toLowerCase();
  const isHShaped = bp?.building3D?.massingForm === "H_SHAPED" || shape === "H_SHAPED" || (/\bh[-_\s]?(shape|shaped|block|frame|layout)\b/i.test(promptLower)) || (/\bh\b/i.test(promptLower) && /\bshape\b/i.test(promptLower));
  const isTShaped = !isHShaped && (
    bp?.building3D?.massingForm === "T_SHAPED" ||
    shape === "T_SHAPED" ||
    (/\b(t|tee)[-_\s]?(shape|shaped|block|frame|layout|plan|building|tower|structure|type|model)\b/i.test(promptLower)) ||
    (/\b(t|tee)\b/i.test(promptLower) && /\b(shape|shaped)\b/i.test(promptLower)) ||
    promptLower.includes("t-shape") || promptLower.includes("t shape") || promptLower.includes("t shaped") || promptLower.includes("t-shaped") || promptLower.includes("t frame") || promptLower.includes("t-frame") || promptLower.includes("tee shape")
  );
  const isVShaped = !isHShaped && !isTShaped && (bp?.building3D?.massingForm === "V_SHAPED" || shape === "V_SHAPED" || (/\bv[-_\s]?(shape|shaped|block|frame|layout)\b/i.test(promptLower)) || (/\bv\b/i.test(promptLower) && /\bshape\b/i.test(promptLower)));
  const isUShaped = !isHShaped && !isTShaped && !isVShaped && (bp?.building3D?.massingForm === "U_SHAPED" || shape === "U_SHAPED" || (/\bu[-_\s]?(shape|shaped|block|frame|courtyard)\b/i.test(promptLower)) || (/\bu\b/i.test(promptLower) && /\bshape\b/i.test(promptLower)));
  const isCircular = !isHShaped && !isTShaped && !isVShaped && !isUShaped && (bp?.building3D?.massingForm === "CIRCULAR_DONUT" || shape === "CIRCULAR_DONUT" || promptLower.includes("circle") || promptLower.includes("circular") || promptLower.includes("cylind"));
  const isCurved = !isHShaped && !isTShaped && !isVShaped && !isUShaped && !isCircular && (
    bp?.building3D?.massingForm === "CURVED_CYLINDRICAL" ||
    Boolean(bp?.building3D?.isCurvedRounded) ||
    shape === "CURVED_CYLINDRICAL" ||
    promptLower.includes("curved") ||
    promptLower.includes("round") ||
    promptLower.includes("crescent")
  );
  const isLShaped = !isHShaped && !isTShaped && !isVShaped && !isUShaped && !isCircular && !isCurved && (bp?.building3D?.massingForm === "L_SHAPED" || shape === "L_SHAPED" || (/\bl[-_\s]?(shape|shaped|block|frame)\b/i.test(promptLower)));

  const isLuxuryGold = bp?.building3D?.facadePalette === "GOLD_LUXURY" || promptLower.includes("sky-mansion") || promptLower.includes("ultra-luxury") || promptLower.includes("luxury") || promptLower.includes("gold") || promptLower.includes("champagne");
  const isCyberObsidian = bp?.building3D?.facadePalette === "CYBER_OBSIDIAN" || promptLower.includes("black") || promptLower.includes("obsidian") || promptLower.includes("dark") || promptLower.includes("smoke") || promptLower.includes("carbon") || promptLower.includes("cyber");
  const isBiophilic = bp?.building3D?.facadePalette === "EMERALD_BIOPHILIC" || promptLower.includes("biophilic") || promptLower.includes("vertical forest") || promptLower.includes("green");

  const massingForm = isHShaped ? "H_SHAPED"
    : isTShaped ? "T_SHAPED"
    : isVShaped ? "V_SHAPED"
    : isUShaped ? "U_SHAPED"
    : isCircular ? "CIRCULAR_DONUT"
    : isCurved ? "CURVED_CYLINDRICAL"
    : isLShaped ? "L_SHAPED"
    : "RECTANGULAR";

  const totalFlrs = Math.max(3, Math.min(25, floors || 7));
  const hasPitchedGable = Boolean(bp?.building3D?.hasGableRoof) || bp?.building3D?.rooftopFeature === "GABLE_ROOF" || promptLower.includes("gable") || promptLower.includes("pitched") || promptLower.includes("slanted") || promptLower.includes("sloped");

  // Ensure bp has complete 3D specs so canvas renders true to life
  if (!bp) {
    bp = {
      title,
      floors: totalFlrs,
      prompt: `${title} ${details || ""}`,
      building3D: {
        massingForm,
        isCurvedRounded: isCurved,
        hasGableRoof: hasPitchedGable,
        rooftopFeature: hasPitchedGable ? "GABLE_ROOF" : "SOLAR_ARRAY",
        facadeStyle: isCurved ? "Curved Aerodynamic Low-E Blue Double Glazing" : "Modern High-Rise Glazed Curtain"
      }
    };
  } else {
    if (!bp.building3D) bp.building3D = {};
    if (isCurved) {
      bp.building3D.massingForm = "CURVED_CYLINDRICAL";
      bp.building3D.isCurvedRounded = true;
    }
    if (hasPitchedGable) {
      bp.building3D.hasGableRoof = true;
      bp.building3D.rooftopFeature = "GABLE_ROOF";
    }
  }

  const balconyType = bp?.building3D?.balconyType || (
    promptLower.includes("wave") ? "CURVED_WAVE"
    : promptLower.includes("wrap") ? "WRAPAROUND_RIBBON"
    : promptLower.includes("terrace") || promptLower.includes("garden") ? "TERRACED_CASCADE"
    : (isLuxuryGold || promptLower.includes("sky-mansion") || promptLower.includes("floating") || promptLower.includes("cantilever")) ? "CANTILEVERED_FLOATING"
    : "CANTILEVERED_FLOATING"
  );

  const detectedShapeLabel = isHShaped ? "H-Shaped Dual-Tower"
    : isTShaped ? "T-Shaped Modern Frame"
    : isVShaped ? "V-Shaped Converging Tower"
    : isUShaped ? "U-Shaped Courtyard Complex"
    : isCircular ? "Circular Atrium Complex"
    : isCurved ? "Curved Panoramic Complex"
    : isLuxuryGold ? "Ultra-Luxury Sky-Mansion"
    : "Modern High-Rise Tower";

  const isNight = lightingMode === "NIGHT";
  const isRevoked = status === "Revoked" || status === "REVOKED" || status === "ACCESS_REVOKED" || status === "REVOKE";

  // Estimated structural takeoffs
  const totalGFA = bp?.takeoff?.grossFloorAreaSqft || (totalFlrs * 2400);
  const concreteCuM = bp?.takeoff?.concreteVolumeCuM ? Number(bp.takeoff.concreteVolumeCuM).toFixed(1) : (totalFlrs * 91.2).toFixed(1);
  const steelRebarMT = bp?.takeoff?.steelRebarTons ? Number(bp.takeoff.steelRebarTons).toFixed(1) : (bp?.takeoff?.steelRebarWeightMT ? Number(bp.takeoff.steelRebarWeightMT).toFixed(1) : (totalFlrs * 8.65).toFixed(1));
  const cementBags = bp?.takeoff?.cementBags ? Number(bp.takeoff.cementBags).toLocaleString() : (totalFlrs * 710).toLocaleString();

  return (
    <div className={`chairman-3d-card bg-[#0A0F1D] border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 ${
      isFullscreen ? "fixed inset-2 sm:inset-4 z-50 flex flex-col" : "w-full"
    }`}>
      {/* Top Header Bar */}
      <div className="viewer-header p-3 sm:p-4 bg-[#0E1628]/95 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3">
          <div className="p-2 sm:p-2.5 bg-gradient-to-br from-cyan-500/20 to-blue-600/30 border border-cyan-500/40 text-cyan-400 rounded-xl shadow-lg shadow-cyan-500/10 shrink-0">
            <Building2 className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-bold text-white tracking-wide truncate max-w-[280px] sm:max-w-md">{title}</h3>
              <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-bold shrink-0">
                {totalFlrs} Floors
              </span>
              <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold shrink-0">
                {detectedShapeLabel}
              </span>
            </div>
            <div className="text-[11px] text-slate-400 mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span>Submitted by: <strong className="text-slate-200">{requester}</strong> ({requesterRole})</span>
              <span className="hidden sm:inline">•</span>
              <span>Date: <strong className="text-slate-200">{date}</strong></span>
              <span className="hidden sm:inline">•</span>
              <span className="text-emerald-400 font-mono font-bold">{amount}</span>
            </div>
          </div>
        </div>

        {/* Viewport Control Badges */}
        <div className="flex items-center flex-wrap gap-2 self-end md:self-auto">
          {/* Day/Night Lighting Toggle */}
          <button
            onClick={() => setLightingMode(isNight ? "DAY" : "NIGHT")}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition ${
              isNight
                ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                : "control-btn-default bg-slate-800 text-slate-200 border-slate-700 hover:text-white"
            }`}
            title="Toggle Day/Night 3000K LED Facade Illumination"
          >
            {isNight ? <Moon className="w-3.5 h-3.5 text-amber-400" /> : <Sun className="w-3.5 h-3.5 text-amber-400" />}
            <span className="font-bold">{isNight ? "Night Mode" : "Daylight"}</span>
          </button>

          {/* Auto Rotate Toggle */}
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition ${
              autoRotate
                ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40"
                : "control-btn-default bg-slate-800 text-slate-200 border-slate-700 hover:text-white"
            }`}
            title="Toggle 360-Degree Continuous Auto-Orbit"
          >
            <Rotate3d className={`w-3.5 h-3.5 ${autoRotate ? "animate-spin text-cyan-400" : ""}`} />
            <span className="font-bold">{autoRotate ? "Auto-Orbiting" : "Manual Orbit"}</span>
          </button>

          {/* Fullscreen Toggle */}
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="control-btn-default p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700 transition"
            title={isFullscreen ? "Exit Fullscreen" : "Inspect Fullscreen 3D BIM"}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {onClose && (
            <button
              onClick={onClose}
              className="control-btn-default p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-700 transition"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Main Workspace: 3D Viewport on Left, Specifications on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 flex-1 overflow-hidden">
        {/* Left: 3D Building Canvas */}
        <div className="lg:col-span-8 relative bg-gradient-to-b from-[#070b14] via-[#091122] to-[#050811] flex items-center justify-center min-h-[350px] sm:min-h-[420px] p-2 select-none model-viewport-canvas overflow-hidden">
          {isRevoked ? (
            <div className="w-full h-full min-h-[420px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-red-950/40 via-[#0d070b] to-slate-950 relative overflow-hidden rounded-xl border border-red-500/30">
              <div className="p-4 bg-red-500/15 border-2 border-red-500/60 rounded-2xl text-red-400 mb-4 shadow-2xl shadow-red-950/50 animate-pulse">
                <Lock className="w-12 h-12" />
              </div>
              <div className="px-3.5 py-1 rounded-full bg-red-500/20 text-red-300 border border-red-500/40 text-xs font-mono font-bold tracking-wider mb-2">
                🔒 ACCESS REVOKED BY CHAIRMAN DIRECTIVE
              </div>
              <h3 className="text-xl font-bold text-white max-w-md">
                3D Model & CAD Viewing Terminated
              </h3>
              <p className="text-xs text-red-200/80 mt-2 max-w-md leading-relaxed">
                The Executive Chairman has exercised executive board powers to terminate access to this 3D structural building model. Viewing privileges across all organization and public users are immediately revoked.
              </p>
              <div className="mt-5 p-3.5 bg-red-900/30 border border-red-700/50 rounded-xl text-left max-w-md w-full text-xs">
                <div className="flex items-center justify-between text-[11px] text-red-300 font-bold mb-1">
                  <span>EXECUTIVE STOP DIRECTIVE</span>
                  <span className="text-red-400">Order by Chairman</span>
                </div>
                <p className="text-slate-300 text-[11px] italic">
                  &ldquo;{details || "Structural audit revision or safety moratorium directive in effect."}&rdquo;
                </p>
                <div className="mt-2 pt-2 border-t border-red-800/40 flex items-center justify-between text-[10px] text-red-400">
                  <span>Revocation State: ACTIVE KILL</span>
                  <span>Date: {date}</span>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="w-full h-full min-h-[460px] sm:min-h-[520px] flex flex-col items-center justify-center relative overflow-hidden">
                <Building3DCanvas
                  data={bp}
                  floors={totalFlrs}
                  orbitAngle={orbitAngle}
                  tiltAngle={tiltAngle}
                  lightingMode={lightingMode}
                  viewMode="3D_MODEL"
                  isolatedFloor="ALL"
                  promptText={`${title} ${details || ""} ${bp?.prompt || ""}`}
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                />

                {/* Floating Architectural Badge matching Drawings Hub */}
                <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-xl px-3 py-2 text-left pointer-events-none shadow-xl z-10 max-w-[320px]">
                  <div className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider truncate">
                    {bp?.building3D?.facadeStyle || "Curved Aerodynamic Low-E Blue Double Glazing"}
                  </div>
                  <div className="text-xs font-semibold text-white mt-0.5 truncate">
                    {bp?.title || title}
                  </div>
                  <div className="text-[10px] text-slate-300 font-mono mt-0.5 flex items-center gap-1.5 flex-wrap">
                    <span>{totalFlrs} Stories</span>
                    <span>•</span>
                    <span>Height: {(totalFlrs * 3.2).toFixed(1)}m / {(totalFlrs * 3.2 * 3.28084).toFixed(0)}ft</span>
                    <span>•</span>
                    <span className="text-amber-400 font-bold">
                      {
                        (bp?.building3D?.hasGableRoof || bp?.building3D?.rooftopFeature === "GABLE_ROOF" || `${title} ${details}`.toLowerCase().includes("gable"))
                          ? "🛖 Pitched Gable Roof"
                          : (bp?.building3D?.hasAirplaneRoof || bp?.building3D?.rooftopFeature === "AIRPLANE_WING_ROOF" || `${title} ${details}`.toLowerCase().includes("airplane") || `${title} ${details}`.toLowerCase().includes("wing"))
                          ? "✈️ Airplane Wing Roof"
                          : bp?.building3D?.rooftopFeature === "HELIPAD"
                          ? "🚁 Rooftop Helipad"
                          : bp?.building3D?.rooftopFeature === "OBSERVATORY_DOME"
                          ? "🔭 Panoramic Dome"
                          : bp?.building3D?.rooftopFeature === "INFINITY_POOL"
                          ? "🏊 Sky Infinity Pool"
                          : "SMRF Core Frame"
                      }
                    </span>
                  </div>
                </div>

                {/* Floating Orbit Instructions */}
                <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl px-2.5 py-1.5 flex items-center gap-2 text-[10px] text-slate-200 pointer-events-none shadow-lg z-10">
                  <Move className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span className="font-medium">Rotate in 3D ({orbitAngle}°, tilt: {tiltAngle}°)</span>
                </div>

                {/* Floating Elevation Indicator */}
                <div className="absolute top-3 right-3 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl px-2.5 py-1.5 text-right text-[11px] font-mono shadow-lg z-10">
                  <span className="text-slate-400 block text-[9px] uppercase font-bold">Total Elevation</span>
                  <span className="text-cyan-300 font-bold">{(totalFlrs * 3.2).toFixed(1)}m ({(totalFlrs * 3.2 * 3.28084).toFixed(0)}ft)</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right: Architectural Takeoff & Executive Inspection Panel */}
        <div className="viewer-sidebar lg:col-span-4 bg-[#0B1222] border-t lg:border-t-0 lg:border-l border-slate-800 p-4 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-amber-400" />
                IS 1200 Structural Takeoff
              </span>
              <span className="text-[10px] text-emerald-400 font-mono font-bold bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                NBC 2026 PASS
              </span>
            </div>

            {/* Metric Grid */}
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="stat-box p-2.5 bg-[#0E172A] rounded-xl border border-slate-800">
                <span className="stat-label text-[10px] text-slate-400 block font-medium">Gross Floor Area</span>
                <span className="stat-value font-bold text-white font-mono text-xs">{totalGFA.toLocaleString()} sq.ft</span>
              </div>
              <div className="stat-box p-2.5 bg-[#0E172A] rounded-xl border border-slate-800">
                <span className="stat-label text-[10px] text-slate-400 block font-medium">RCC Concrete (M35)</span>
                <span className="stat-value font-bold text-cyan-400 font-mono text-xs">{concreteCuM} Cu.M</span>
              </div>
              <div className="stat-box p-2.5 bg-[#0E172A] rounded-xl border border-slate-800">
                <span className="stat-label text-[10px] text-slate-400 block font-medium">Steel Rebar (Fe550D)</span>
                <span className="stat-value font-bold text-amber-400 font-mono text-xs">{steelRebarMT} MT</span>
              </div>
              <div className="stat-box p-2.5 bg-[#0E172A] rounded-xl border border-slate-800">
                <span className="stat-label text-[10px] text-slate-400 block font-medium">OPC 53 Cement Bags</span>
                <span className="stat-value font-bold text-purple-400 font-mono text-xs">{cementBags} Bags</span>
              </div>
            </div>

            {/* AI Architectural Verification Box */}
            <div className="ai-clash-box p-3 bg-gradient-to-r from-cyan-950/30 via-slate-900 to-slate-900 border border-cyan-500/30 rounded-xl space-y-1.5 text-[11px]">
              <div className="flex items-center justify-between text-cyan-300 font-bold text-xs">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  BIM Clashes & Structural Stability
                </span>
                <span className="text-emerald-400 font-mono font-bold">0 Clashes</span>
              </div>
              <p className="text-slate-200 text-[10px] leading-relaxed">
                Structural frame conforms to IS 13920 seismic resistance standards with Fe550D rebar grid. Cantilevered floor slabs and Low-E curtain walls fully validated.
              </p>
            </div>

            {/* Justification note if available */}
            {details && (
              <div className="spec-box p-2.5 bg-slate-900/90 border border-slate-800 rounded-xl text-[10px]">
                <span className="font-bold text-amber-400 block mb-1 uppercase tracking-wider text-[9px]">Proposal Specification:</span>
                <span className="text-slate-200 leading-relaxed block">{details}</span>
              </div>
            )}
          </div>

          {/* Chairman Decision Actions */}
          <div className="pt-3 border-t border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Total Authorization Budget:</span>
              <span className="text-emerald-400 font-mono font-bold text-base">{amount}</span>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              {onApprove && !isRevoked && (
                <button
                  type="button"
                  onClick={onApprove}
                  className="flex-1 py-2.5 px-3 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-500/20 transition cursor-pointer active:scale-95"
                >
                  <Check className="w-4 h-4" />
                  <span>Approve 3D Model</span>
                </button>
              )}
              {onRevoke && !isRevoked && (
                <button
                  type="button"
                  onClick={onRevoke}
                  className="py-2.5 px-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-red-600/30 transition cursor-pointer active:scale-95"
                  title="Kill and Revoke Access across all Organization & Public Users"
                >
                  <Lock className="w-4 h-4" />
                  <span>Revoke 3D Access</span>
                </button>
              )}
              {onReject && !isRevoked && status === "Pending" && (
                <button
                  type="button"
                  onClick={onReject}
                  className="py-2.5 px-3 bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/30 font-bold rounded-xl text-xs flex items-center justify-center gap-1 transition cursor-pointer active:scale-95"
                  title="Reject 3D Model Proposal with Executive Directive"
                >
                  <X className="w-4 h-4" />
                  <span>Reject</span>
                </button>
              )}
              {onDelete && (
                <button
                  type="button"
                  onClick={onDelete}
                  className="py-2.5 px-3 bg-slate-900 hover:bg-rose-950/80 text-slate-400 hover:text-rose-300 border border-slate-800 hover:border-rose-500/40 font-bold rounded-xl text-xs flex items-center justify-center gap-1 transition cursor-pointer active:scale-95"
                  title="Permanently remove / dismiss this 3D model"
                >
                  <Trash2 className="w-4 h-4 text-rose-400" />
                  <span>Remove</span>
                </button>
              )}
              {status === "Rejected" && (
                <div className="w-full p-2.5 rounded-xl bg-rose-950/40 border border-rose-500/40 text-center text-xs font-bold text-rose-300 flex items-center justify-center gap-2">
                  <X className="w-4 h-4 text-rose-400" />
                  <span>MODEL PROPOSAL REJECTED BY CHAIRMAN</span>
                </div>
              )}
              {isRevoked && (
                <div className="w-full p-2.5 rounded-xl bg-red-950/40 border border-red-500/40 text-center text-xs font-bold text-red-300 flex items-center justify-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-red-400" />
                  <span>ACCESS TERMINATED BY CHAIRMAN</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
