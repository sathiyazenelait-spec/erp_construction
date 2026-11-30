"use client";
import React, { useState, useEffect } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from "recharts";
import { Megaphone, DollarSign, Target, Percent, RefreshCw } from "lucide-react";
import AIAssistantBar from "@/components/AIAssistantBar";
import { getSession } from "@/lib/auth";

export default function MarketingAnalytics() {
  const [spendBySource, setSpendBySource] = useState<any[]>([
    { name: "Google Ads", value: 45, color: "#10B981" },
    { name: "Website SEO", value: 25, color: "#3B82F6" },
    { name: "Social Media", value: 20, color: "#F59E0B" },
    { name: "Referrals", value: 10, color: "#8B5CF6" },
  ]);

  const [campaignsData, setCampaignsData] = useState<any[]>([
    { name: "Search Ads", channel: "Google Ads", spend: "₹9,00,000", leads: 420, cpl: "₹185", conv: "9.2%", roi: "310%" },
    { name: "Display Ads", channel: "Google Ads", spend: "₹3,50,000", leads: 120, cpl: "₹210", conv: "7.0%", roi: "210%" },
    { name: "Facebook Ads", channel: "Social Media", spend: "₹4,20,000", leads: 180, cpl: "₹220", conv: "6.5%", roi: "250%" },
    { name: "Instagram Ads", channel: "Social Media", spend: "₹3,80,000", leads: 150, cpl: "₹230", conv: "6.1%", roi: "240%" },
    { name: "Email Campaigns", channel: "Email", spend: "₹1,50,000", leads: 95, cpl: "₹150", conv: "10.2%", roi: "380%" },
  ]);

  const [kpi, setKpi] = useState({
    totalSpend: "₹ 24.5 L",
    totalLeads: "1,250",
    cpl: "₹ 196",
    convRate: "8.1%"
  });

  const [loading, setLoading] = useState(false);
  const session = getSession();
  const orgId = session?.organizationId || 1;

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8081/api/business-director/marketing/org/${orgId}`);
      if (res.ok) {
        const data = await res.json();
        if (data.spendBySource) setSpendBySource(data.spendBySource);
        if (data.campaigns) setCampaignsData(data.campaigns);
        if (data.kpi) setKpi(data.kpi);
      }
    } catch (err) {
      console.warn("Backend marketing fetch failed, using fallback:", err);
    } finally {
      setLoading(false);
    }
  };

  const [selectedCampaign, setSelectedCampaign] = useState<any | null>(null);
  const [activeKpiAudit, setActiveKpiAudit] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, [orgId]);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide">06. MARKETING ANALYTICS</h2>
          <p className="text-xs text-slate-400">Live campaign performance metrics, cost per lead, and channel conversion ROI</p>
        </div>
        <button
          onClick={fetchData}
          disabled={loading}
          className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 text-xs font-semibold hover:bg-slate-700 hover:text-white transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* KPI Cards — Clickable to open Audit */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div 
          onClick={() => setActiveKpiAudit("Total Spend (YTD)")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/40 rounded-xl p-4 cursor-pointer transition group shadow-md"
        >
          <div className="flex justify-between items-center text-xs text-slate-400 group-hover:text-blue-300">
            <span>Total Spend (YTD)</span>
            <span className="text-[10px] text-blue-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-2xl font-bold text-white mt-1">{kpi.totalSpend}</div>
          <p className="text-[10px] text-slate-500 mt-1">Multi-channel allocation</p>
        </div>

        <div 
          onClick={() => setActiveKpiAudit("Total Leads")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-blue-500/40 rounded-xl p-4 cursor-pointer transition group shadow-md"
        >
          <div className="flex justify-between items-center text-xs text-slate-400 group-hover:text-blue-300">
            <span>Total Leads</span>
            <span className="text-[10px] text-blue-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-2xl font-bold text-blue-400 mt-1">{kpi.totalLeads}</div>
          <p className="text-[10px] text-slate-500 mt-1">Direct inquiries generated</p>
        </div>

        <div 
          onClick={() => setActiveKpiAudit("Cost Per Lead")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-emerald-500/40 rounded-xl p-4 cursor-pointer transition group shadow-md"
        >
          <div className="flex justify-between items-center text-xs text-slate-400 group-hover:text-emerald-300">
            <span>Cost Per Lead (Avg)</span>
            <span className="text-[10px] text-emerald-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-2xl font-bold text-emerald-400 mt-1">{kpi.cpl}</div>
          <p className="text-[10px] text-slate-500 mt-1">Optimal blended CAC</p>
        </div>

        <div 
          onClick={() => setActiveKpiAudit("Conversion Rate")}
          className="bg-[#111C30] hover:bg-[#14233e] border border-slate-800 hover:border-violet-500/40 rounded-xl p-4 cursor-pointer transition group shadow-md"
        >
          <div className="flex justify-between items-center text-xs text-slate-400 group-hover:text-violet-300">
            <span>Conversion Rate</span>
            <span className="text-[10px] text-violet-400 opacity-0 group-hover:opacity-100 transition">Audit →</span>
          </div>
          <div className="text-2xl font-bold text-violet-400 mt-1">{kpi.convRate}</div>
          <p className="text-[10px] text-slate-500 mt-1">Lead to proposal conversion</p>
        </div>
      </div>

      {/* Channel Spend Allocation Pie */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg">
        <h3 className="text-sm font-semibold text-slate-200 mb-4">Spend by Channel Allocation</h3>
        <div className="flex items-center justify-around h-48">
          <div className="h-32 w-32">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={spendBySource} dataKey="value" innerRadius={28} outerRadius={46} paddingAngle={2}>
                  {spendBySource.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 text-[10px]">
            {spendBySource.map((s, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                <span className="text-slate-300 font-medium">{s.name} ({s.value}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Campaign Details Table — Clickable rows */}
      <div className="bg-[#111C30] border border-slate-800 rounded-xl p-5 shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-semibold text-slate-200">Active Campaigns Registry ({campaignsData.length})</h3>
          <span className="text-[11px] text-slate-500 font-mono">Click campaign row to inspect complete ROI dossier</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-slate-350">
            <thead className="bg-[#0E1726]/85 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3 font-semibold rounded-l-lg">Campaign Name</th>
                <th className="p-3 font-semibold">Channel</th>
                <th className="p-3 font-semibold text-right">Spend</th>
                <th className="p-3 font-semibold text-center">Leads</th>
                <th className="p-3 font-semibold text-center">CPL</th>
                <th className="p-3 font-semibold text-center">Conv %</th>
                <th className="p-3 font-semibold text-right">ROI</th>
                <th className="p-3 font-semibold rounded-r-lg text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {campaignsData.map((c, idx) => (
                <tr 
                  key={idx} 
                  onClick={() => setSelectedCampaign(c)}
                  className="hover:bg-slate-850/60 cursor-pointer transition"
                >
                  <td className="p-3 font-bold text-white hover:text-cyan-300 transition-colors">{c.name}</td>
                  <td className="p-3 text-slate-400">{c.channel}</td>
                  <td className="p-3 text-right font-mono text-white font-bold">{c.spend}</td>
                  <td className="p-3 text-center text-blue-400 font-bold">{c.leads}</td>
                  <td className="p-3 text-center text-slate-300 font-mono">{c.cpl}</td>
                  <td className="p-3 text-center text-emerald-400 font-bold">{c.conv}</td>
                  <td className="p-3 text-right font-bold text-violet-400">{c.roi}</td>
                  <td className="p-3 text-center">
                    <span className="text-[10px] text-blue-400 hover:underline font-bold">Dossier →</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CAMPAIGN DOSSIER MODAL */}
      {selectedCampaign && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedCampaign(null)}
        >
          <div 
            className="bg-[#0B132B] border border-cyan-500/30 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <Megaphone className="w-5 h-5 text-cyan-400" />
                <div>
                  <h3 className="text-base font-bold text-white">{selectedCampaign.name}</h3>
                  <span className="text-xs text-cyan-400 font-mono">{selectedCampaign.channel} Channel</span>
                </div>
              </div>
              <button onClick={() => setSelectedCampaign(null)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white">
                <RefreshCw className="w-4 h-4 hidden" />
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Spend</span>
                <span className="text-white font-mono font-bold text-sm">{selectedCampaign.spend}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Leads</span>
                <span className="text-blue-400 font-mono font-bold text-sm">{selectedCampaign.leads} Inquiries</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">CPL</span>
                <span className="text-emerald-400 font-mono font-bold text-sm">{selectedCampaign.cpl}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Conversion</span>
                <span className="text-yellow-400 font-mono font-bold text-sm">{selectedCampaign.conv}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">ROI</span>
                <span className="text-violet-400 font-mono font-bold text-sm">{selectedCampaign.roi}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Status</span>
                <span className="text-emerald-400 font-bold">Active</span>
              </div>
            </div>

            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs space-y-1">
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Audience & Targeting Dossier</span>
              <p className="text-slate-300">
                Turnkey commercial developments, high-rise residential projects, and corporate industrial park inquiries across Chennai, Bangalore, and Coimbatore.
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setSelectedCampaign(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* KPI AUDIT MODAL */}
      {activeKpiAudit && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setActiveKpiAudit(null)}
        >
          <div 
            className="bg-[#0B132B] border border-blue-500/30 rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <Target className="w-5 h-5 text-blue-400" />
                <h3 className="text-base font-bold text-white">{activeKpiAudit} Audit Telemetry</h3>
              </div>
              <button onClick={() => setActiveKpiAudit(null)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">YTD Budget</span>
                <span className="text-white font-mono font-bold text-sm">{kpi.totalSpend}</span>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Conversion Rate</span>
                <span className="text-emerald-400 font-mono font-bold text-sm">{kpi.convRate}</span>
              </div>
            </div>

            <div className="space-y-2 max-h-56 overflow-y-auto">
              {campaignsData.map((c, i) => (
                <div key={i} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-white">{c.name}</span>
                    <span className="text-slate-500 ml-2 font-mono">({c.channel})</span>
                  </div>
                  <div className="font-mono text-emerald-400 font-bold">{c.roi} ROI</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <AIAssistantBar suggestions={["Optimizing Google Ads CPA", "Lead conversion rate tips", "Review campaigns ROI"]} />
    </div>
  );
}
