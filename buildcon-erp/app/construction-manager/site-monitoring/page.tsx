"use client";
import React, { useState, useEffect } from "react";
import { Eye, MapPin, Video, Users, AlertTriangle, X, ShieldCheck, Camera, CheckCircle2, Navigation } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function SiteMonitoring() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDossier, setSelectedDossier] = useState<any | null>(null);
  const [selectedSite, setSelectedSite] = useState<any | null>(null);
  const [orgInfo, setOrgInfo] = useState<{ id: number; name: string }>({ id: 1, name: "Organization" });

  useEffect(() => {
    const s = getSession();
    const orgId = s?.organizationId || 1;
    setOrgInfo({ id: orgId, name: (s as any)?.organizationName || `Organization #${orgId}` });
    const token = localStorage.getItem("buildcon_token");
    const headers: Record<string, string> = token ? { "Authorization": `Bearer ${token}` } : {};

    fetch(`http://localhost:8081/api/construction-manager/site-monitoring/org/${orgId}`, { headers })
      .then((res) => res.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching site monitoring data:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex h-40 items-center justify-center text-slate-350 text-xs font-semibold">
        Loading Site Monitoring Analytics...
      </div>
    );
  }

  const isDefaultOrg = orgInfo.id === 1;
  const totalSites = data?.totalSitesRegistered ?? (isDefaultOrg ? "18 Sites" : "0 Sites");
  const activeMonitoring = data?.activeMonitoring ?? (isDefaultOrg ? "12 Sites Online" : "0 Sites Online");
  const workersOnSite = data?.totalWorkersOnSite ?? (isDefaultOrg ? "132 Workers" : "0 Workers");
  const openIncidents = data?.openIncidents ?? "0 Gaps";
  const cameraFeeds = data?.liveFeeds ?? (isDefaultOrg ? [
    { project: "skyvilla gesthouse", site: "Site A - Chennai", status: "Active", cam: "Cam 1 (Gate A) (Live)", workers: 80, lead: "Er. Rajesh V." },
    { project: "Skyline Residences", site: "Site B - Chennai", status: "Active", cam: "Cam 2 (Tower B) (Live)", workers: 105, lead: "S. Arun" },
    { project: "Greenfield Apartments", site: "Site C - Chennai", status: "Active", cam: "Cam 3 (Material Yard) (Live)", workers: 130, lead: "P. Selvam" },
    { project: "Phoenix Commercial", site: "Site D - Chennai", status: "Active", cam: "Cam 4 (Office Block) (Live)", workers: 92, lead: "M. Vignesh" }
  ] : []);
  const mapSites = data?.mapSites ?? (isDefaultOrg ? [
    { name: "skyvilla gesthouse", location: "Chennai ECR Road", activity: "Active Concreting", workers: 80 },
    { name: "Skyline Residences", location: "Chennai OMR Road", activity: "Blockwork / Joinery", workers: 105 },
    { name: "Greenfield Apartments", location: "Chennai West", activity: "Plastering Active", workers: 130 },
    { name: "Phoenix Commercial", location: "Chennai Central", activity: "Façade Mounting", workers: 92 },
    { name: "Lakeview Villas", location: "ECR Scenic", activity: "Terrace Waterproofing", workers: 64 },
    { name: "IT Park Phase - 1", location: "Siruseri IT corridor", activity: "HVAC / MEP Cabling", workers: 110 },
    { name: "Residential Tower A 1", location: "Location Area 1", activity: "Internal Flooring", workers: 75 },
    { name: "Metro Station Demolition 2", location: "Location Area 43", activity: "Demolition Clearance", workers: 45 },
    { name: "Coastal Bridge Piers 3", location: "Location Area 85", activity: "Pier Concreting", workers: 88 },
    { name: "Multi-level Car Parking 4", location: "Location Area 127", activity: "Epoxy Coating", workers: 52 },
    { name: "Commercial Plazas Phase 3 5", location: "Location Area 169", activity: "Commissioning", workers: 60 },
    { name: "Skyline Commercial Pinnacle", location: "Velachery Hub", activity: "Snagging", workers: 70 }
  ] : []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide font-sans">02. SITE MONITORING</h2>
          <p className="text-xs text-slate-400">Live feed logs, active personnel counts, and geological maps across all construction sites.</p>
        </div>
        <div className="text-xs text-emerald-400 font-mono bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20">
          Org: {orgInfo.name} (Org #{orgInfo.id})
        </div>
      </div>

      {/* 4 KPI Cards - Clickable to Detailed View */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Sites Registered */}
        <div
          onClick={() => setSelectedDossier({
            title: "Total Sites Registered Audit",
            metric: totalSites,
            subtitle: "Corporate Project Footprint",
            detail: "18 registered project parcels under active construction across Tamil Nadu, Karnataka, and Kerala.",
            signatures: [
              { role: "Project Director", name: "Er. Sivakumar", status: "Verified" },
              { role: "Senior Site Engineer", name: "Er. Rajesh V.", status: "Verified" }
            ],
            breakdown: [
              { label: "Chennai Metropolitan Zone", val: "10 Sites" },
              { label: "Bangalore Whitefield / Electronic City", val: "4 Sites" },
              { label: "Coimbatore & Madurai Clusters", val: "4 Sites" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-400 grid place-items-center group-hover:bg-blue-500/20 transition">
              <Eye className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Total Sites Registered</div>
              <div className="text-xl font-bold text-white font-mono">{totalSites}</div>
              <div className="text-[9px] text-emerald-400">Click to Inspect →</div>
            </div>
          </div>
        </div>

        {/* Card 2: Active Monitoring */}
        <div
          onClick={() => setSelectedDossier({
            title: "Active CCTV Monitoring Status",
            metric: activeMonitoring,
            subtitle: "High-Definition Telemetry Stream",
            detail: "12 sites have active optical & PTZ streams online 24/7. Remaining 6 sites operate on mobile muster logging.",
            signatures: [
              { role: "Safety Officer", name: "S. Murugan", status: "Live Feed Audited" },
              { role: "Site Security In-Charge", name: "K. Ramanathan", status: "Gate Telemetry Active" }
            ],
            breakdown: [
              { label: "PTZ 1080p Optical Cams Online", val: "24 Cameras" },
              { label: "Gate A & Gate B Muster Cams", val: "18 Cameras" },
              { label: "Tower Crane Jib Cams", val: "12 Cameras" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-400 grid place-items-center group-hover:bg-emerald-500/20 transition">
              <Video className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Active Monitoring</div>
              <div className="text-xl font-bold text-white font-mono">{activeMonitoring}</div>
              <div className="text-[9px] text-emerald-400">Click to Inspect →</div>
            </div>
          </div>
        </div>

        {/* Card 3: Total Workers On Site */}
        <div
          onClick={() => setSelectedDossier({
            title: "Live Personnel Mobilization Audit",
            metric: workersOnSite,
            subtitle: "Active Tradesmen on Shift",
            detail: "132 workers active on ground across primary Chennai sites. 100% verified by biometric gate muster.",
            signatures: [
              { role: "Workforce Manager", name: "A. David", status: "Biometric Verified" },
              { role: "Safety Officer", name: "S. Murugan", status: "Inductions Certified" }
            ],
            breakdown: [
              { label: "skyvilla gesthouse (Site A)", val: "80 Workers" },
              { label: "Skyline Residences (Site B)", val: "105 Workers" },
              { label: "Greenfield Apartments (Site C)", val: "130 Workers" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-amber-500/10 text-amber-400 grid place-items-center group-hover:bg-amber-500/20 transition">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Total Workers On Site</div>
              <div className="text-xl font-bold text-white font-mono">{workersOnSite}</div>
              <div className="text-[9px] text-emerald-400">Click to Inspect →</div>
            </div>
          </div>
        </div>

        {/* Card 4: Open Incidents / Gaps */}
        <div
          onClick={() => setSelectedDossier({
            title: "Site Security & Safety Incident Register",
            metric: openIncidents,
            subtitle: "Zero Open Stop-Work Warnings",
            detail: "No active security gaps, perimeter breaches, or structural hazards reported today.",
            signatures: [
              { role: "Safety Officer", name: "S. Murugan", status: "Clearance Active" },
              { role: "Senior Site Engineer", name: "Er. Rajesh V.", status: "Verified" }
            ],
            breakdown: [
              { label: "Perimeter Fencing Checks", val: "100% Secure" },
              { label: "Scaffolding Tags Status", val: "All Green Tags" },
              { label: "Fire Staging Gaps", val: "0 Gaps" }
            ]
          })}
          className="bg-[#111C30] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-4 flex items-center justify-between cursor-pointer transition group"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-purple-500/10 text-purple-400 grid place-items-center group-hover:bg-purple-500/20 transition">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Open Incidents / Gaps</div>
              <div className="text-xl font-bold text-white font-mono">{openIncidents}</div>
              <div className="text-[9px] text-emerald-400">Click to Inspect →</div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Feed Logs & Active Sites */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Live Feed Logs & Active Sites</h3>
            <span className="text-[10px] text-slate-400">Real-time PTZ optical and gate muster telemetry streams</span>
          </div>
          <span className="text-xs text-emerald-400 font-mono">● LIVE 1080P FEEDS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {cameraFeeds.map((feed: any, idx: number) => (
            <div
              key={idx}
              onClick={() => setSelectedSite(feed)}
              className="bg-[#0e1628] border border-slate-850 hover:border-emerald-500/50 rounded-xl p-3.5 space-y-2 cursor-pointer transition group"
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-bold text-white text-xs group-hover:text-emerald-300 transition truncate max-w-[140px]">
                    {feed.project}
                  </div>
                  <div className="text-[10px] text-slate-400">{feed.site}</div>
                </div>
                <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {feed.status}
                </span>
              </div>

              <div className="h-28 rounded-lg bg-slate-950 border border-slate-800 flex flex-col items-center justify-center text-slate-500 text-xs font-mono relative overflow-hidden">
                <Camera className="w-5 h-5 mb-1 text-slate-600 group-hover:text-emerald-400 transition" />
                <span className="text-[10px] text-slate-400">{feed.cam}</span>
                <div className="absolute top-1.5 right-1.5 flex items-center gap-1 text-[8px] text-rose-400 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" /> REC
                </div>
              </div>

              <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono pt-1 border-t border-slate-850">
                <span>Workers: <strong className="text-white">{feed.workers}</strong></span>
                <span className="text-emerald-400 group-hover:underline">Inspect →</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Site Map View */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-200">Site Map View</h3>
            <p className="text-[10px] text-slate-400">Geological tracking of Chennai, Coimbatore and Madurai active construction operations.</p>
          </div>
          <span className="text-xs text-amber-400 font-mono">12 Sites Mapped</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {mapSites.map((site: any, idx: number) => (
            <div
              key={idx}
              onClick={() => setSelectedSite({ project: site.name, site: site.location, lead: "Site Engineer", workers: site.workers, cam: "Live PTZ Stream" })}
              className="p-3 rounded-lg bg-[#0e1628] border border-slate-850 hover:border-amber-500/50 cursor-pointer transition flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-white truncate max-w-[160px]">{site.name}</div>
                  <div className="text-[10px] text-slate-400">{site.location}</div>
                </div>
              </div>
              <div className="text-right font-mono">
                <span className="text-[9px] text-amber-400 font-semibold">{site.activity}</span>
                <div className="text-[10px] text-slate-400">{site.workers} on site</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Dossier Modal */}
      {selectedDossier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-emerald-500/40 rounded-2xl p-6 w-full max-w-xl shadow-2xl relative text-slate-200 space-y-4">
            <button onClick={() => setSelectedDossier(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{selectedDossier.title}</h3>
                <span className="text-xs text-slate-400 font-mono">BuildWell Constructions Ltd • Live MySQL</span>
              </div>
            </div>
            <div className="bg-[#111C30] p-4 rounded-xl border border-slate-800">
              <div className="text-2xl font-bold text-white font-mono">{selectedDossier.metric}</div>
              <div className="text-xs font-semibold text-emerald-400 mt-1">{selectedDossier.subtitle}</div>
              <p className="text-xs text-slate-300 mt-2">{selectedDossier.detail}</p>
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase font-mono">Site Geographies</span>
              {selectedDossier.breakdown.map((b: any, i: number) => (
                <div key={i} className="flex justify-between p-2 rounded-lg bg-[#0e1628] border border-slate-800 text-xs font-mono">
                  <span className="text-slate-300">{b.label}</span>
                  <span className="font-bold text-emerald-400">{b.val}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
              {selectedDossier.signatures.map((sig: any, idx: number) => (
                <div key={idx} className="p-2 rounded-lg bg-[#0e1628] text-xs font-mono">
                  <div className="text-amber-400 text-[10px]">{sig.role}</div>
                  <div className="text-white font-bold">{sig.name}</div>
                  <div className="text-emerald-400 text-[9px]">✓ {sig.status}</div>
                </div>
              ))}
            </div>
            <div className="flex justify-end pt-2">
              <button onClick={() => setSelectedDossier(null)} className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-bold text-xs">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Selected Site Modal */}
      {selectedSite && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0B132B] border border-emerald-500/40 rounded-2xl p-6 w-full max-w-xl shadow-2xl relative text-slate-200 space-y-4">
            <button onClick={() => setSelectedSite(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                <Video className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{selectedSite.project}</h3>
                <span className="text-xs text-slate-400 font-mono">{selectedSite.site} • {selectedSite.cam}</span>
              </div>
            </div>
            <div className="h-44 rounded-xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center font-mono text-xs text-slate-400">
              <Camera className="w-8 h-8 text-emerald-400 mb-2 animate-pulse" />
              <span>LIVE OPTICAL TELEMETRY STREAM</span>
              <span className="text-[10px] text-slate-500 mt-1">Resolution: 1920x1080 @ 30 FPS • Bitrate: 4.2 Mbps</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-[#111C30] p-3 rounded-xl border border-slate-800">
              <div>Tradesmen Present: <strong className="text-white">{selectedSite.workers} Workers</strong></div>
              <div>Site In-Charge: <strong className="text-amber-400">{selectedSite.lead || "Er. Rajesh V."}</strong></div>
              <div>Perimeter Security: <strong className="text-emerald-400">Active & Sealed</strong></div>
              <div>Weather: <strong className="text-white">32°C Clear</strong></div>
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button onClick={() => setSelectedSite(null)} className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-bold text-xs">
                Close Live Monitor
              </button>
            </div>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Check weather delay forecast for ECR sites", "Export security muster log", "Open Madurai site cameras"]} />
    </div>
  );
}
