"use client";
import React, { useState, useEffect } from "react";
import {
  Sliders, X, Save, ChevronRight, CheckCircle2, Power, ShieldCheck, Layers
} from "lucide-react";
import {
  ERP_ROLE_FEATURES_MAP,
  ERP_ROLES_CATALOG,
  buildAllRoleFeatureKeys,
} from "@/lib/erpCatalog";

export interface CustomizableOrg {
  id: number;
  name: string;
  subscriptionTier: string;
  customRoles?: string[];
  customFeatures?: string[];
}

interface OrgRoleFeatureModalProps {
  org: CustomizableOrg | null;
  onClose: () => void;
  onSaved: () => void;
}

export default function OrgRoleFeatureModal({ org, onClose, onSaved }: OrgRoleFeatureModalProps) {
  const [tier, setTier] = useState("Customizable");
  const [activeRoles, setActiveRoles] = useState<string[]>([]);
  const [activeRoleFeatures, setActiveRoleFeatures] = useState<string[]>([]);
  const [selectedRole, setSelectedRole] = useState<string>(ERP_ROLES_CATALOG[0]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!org) return;
    setTier(org.subscriptionTier || "Customizable");

    const initialRoles =
      org.customRoles && org.customRoles.length > 0
        ? [...org.customRoles]
        : [...ERP_ROLES_CATALOG];
    setActiveRoles(initialRoles);

    // Support both "Role::Feature" keys and legacy plain feature strings
    const rawFeatures = org.customFeatures || [];
    const hasScoped = rawFeatures.some((f) => f.includes("::"));
    if (hasScoped) {
      setActiveRoleFeatures([...rawFeatures]);
    } else {
      setActiveRoleFeatures(buildAllRoleFeatureKeys());
    }
    setSelectedRole(initialRoles[0] || ERP_ROLES_CATALOG[0]);
  }, [org]);

  if (!org) return null;

  const toggleRoleActive = (role: string) => {
    const isCurrentlyActive = activeRoles.includes(role);
    if (isCurrentlyActive) {
      setActiveRoles((prev) => prev.filter((r) => r !== role));
    } else {
      setActiveRoles((prev) => [...prev, role]);
      // Ensure role's features are enabled if none were enabled yet
      const rolePrefix = `${role}::`;
      const hasAny = activeRoleFeatures.some((k) => k.startsWith(rolePrefix));
      if (!hasAny) {
        const defaults = (ERP_ROLE_FEATURES_MAP[role] || []).map((f) => `${role}::${f}`);
        setActiveRoleFeatures((prev) => [...prev, ...defaults]);
      }
    }
  };

  const toggleFeatureForRole = (role: string, feature: string) => {
    const key = `${role}::${feature}`;
    setActiveRoleFeatures((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const setAllFeaturesForRole = (role: string, enable: boolean) => {
    const prefix = `${role}::`;
    const filtered = activeRoleFeatures.filter((k) => !k.startsWith(prefix));
    if (enable) {
      const allForRole = (ERP_ROLE_FEATURES_MAP[role] || []).map((f) => `${role}::${f}`);
      setActiveRoleFeatures([...filtered, ...allForRole]);
    } else {
      setActiveRoleFeatures(filtered);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
      const res = await fetch(`http://localhost:8081/api/organizations/${org.id}/customization`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          subscriptionTier: tier,
          customRoles: activeRoles,
          customFeatures: activeRoleFeatures,
        }),
      });
      if (!res.ok) throw new Error("Failed to save organization role & feature configuration.");
      onSaved();
      onClose();
    } catch (err: any) {
      alert(err.message || "Error saving customization.");
    } finally {
      setSaving(false);
    }
  };

  const selectedRoleFeatures = ERP_ROLE_FEATURES_MAP[selectedRole] || [];
  const selectedRoleIsActive = activeRoles.includes(selectedRole);
  const selectedRoleActiveCount = selectedRoleFeatures.filter((f) =>
    activeRoleFeatures.includes(`${selectedRole}::${f}`)
  ).length;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[80] flex items-center justify-center p-4">
      <div className="bg-[#0e1628] border border-slate-700/80 rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#0c1220]">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sliders className="h-4 w-4 text-amber-400" />
              Customize Roles &amp; Per-Role Features — {org.name}
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Engage or remove roles (Active / Inactive), then click any role to activate or deactivate individual features inside it.
            </p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Package Tier Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#080d18] border border-slate-800 rounded-xl p-3">
            <div className="flex items-center gap-3">
              <label className="text-[11px] uppercase font-bold text-slate-400">Package Tier:</label>
              <select
                value={tier}
                onChange={(e) => setTier(e.target.value)}
                className="bg-[#0e1628] border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white font-semibold outline-none focus:border-amber-500"
              >
                <option value="Customizable">Customizable (Roles &amp; Features)</option>
                <option value="Enterprise">Enterprise</option>
                <option value="Premium">Premium</option>
                <option value="Growth">Growth</option>
              </select>
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="text-emerald-400 font-semibold">
                {activeRoles.length} / {ERP_ROLES_CATALOG.length} Roles Active
              </span>
              <button
                type="button"
                onClick={() => {
                  setActiveRoles([...ERP_ROLES_CATALOG]);
                  setActiveRoleFeatures(buildAllRoleFeatureKeys());
                }}
                className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 font-semibold"
              >
                Activate All
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveRoles([]);
                  setActiveRoleFeatures([]);
                }}
                className="px-2.5 py-1 rounded bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 font-semibold"
              >
                Deactivate All
              </button>
            </div>
          </div>

          {/* Two-Pane Master-Detail: Roles (Left) -> Features Under Selected Role (Right) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Left: Roles List */}
            <div className="md:col-span-5 bg-[#080d18] border border-slate-800 rounded-xl overflow-hidden flex flex-col">
              <div className="px-3.5 py-2.5 border-b border-slate-800 bg-[#0c1220] flex items-center justify-between">
                <span className="text-[11px] uppercase font-bold text-slate-300 flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-amber-400" /> ERP Roles (Click to Edit Features)
                </span>
              </div>
              <div className="divide-y divide-slate-800/60 max-h-[360px] overflow-y-auto">
                {ERP_ROLES_CATALOG.map((role) => {
                  const isActive = activeRoles.includes(role);
                  const isSelected = selectedRole === role;
                  const totalFeats = (ERP_ROLE_FEATURES_MAP[role] || []).length;
                  const enabledFeats = (ERP_ROLE_FEATURES_MAP[role] || []).filter((f) =>
                    activeRoleFeatures.includes(`${role}::${f}`)
                  ).length;

                  return (
                    <div
                      key={role}
                      onClick={() => setSelectedRole(role)}
                      className={`px-3 py-2.5 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-amber-500/10 border-l-2 border-l-amber-400"
                          : "hover:bg-slate-800/30"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className={`text-xs font-semibold truncate ${isActive ? "text-white" : "text-slate-500 line-through"}`}>
                          {role}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {isActive ? `${enabledFeats}/${totalFeats} features active` : "Role Inactive"}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleRoleActive(role);
                            setSelectedRole(role);
                          }}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold border transition flex items-center gap-1 ${
                            isActive
                              ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 hover:bg-red-500/15 hover:text-red-400 hover:border-red-500/30"
                              : "bg-slate-800 text-slate-400 border-slate-700 hover:bg-emerald-500/15 hover:text-emerald-400"
                          }`}
                          title={isActive ? "Click to Deactivate Role" : "Click to Activate Role"}
                        >
                          <Power className="h-2.5 w-2.5" />
                          {isActive ? "Active" : "Inactive"}
                        </button>
                        <ChevronRight className={`h-3.5 w-3.5 ${isSelected ? "text-amber-400" : "text-slate-600"}`} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Features Under Selected Role */}
            <div className="md:col-span-7 bg-[#080d18] border border-slate-800 rounded-xl overflow-hidden flex flex-col">
              <div className="px-4 py-2.5 border-b border-slate-800 bg-[#0c1220] flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 text-emerald-400" />
                    Features under: <span className="text-amber-300">{selectedRole}</span>
                  </div>
                  <div className="text-[10px] text-slate-400">
                    {selectedRoleIsActive
                      ? `${selectedRoleActiveCount} of ${selectedRoleFeatures.length} features active`
                      : "This role is currently Inactive — activate it to engage its features"}
                  </div>
                </div>
                <div className="flex gap-2 text-[10px]">
                  <button
                    type="button"
                    disabled={!selectedRoleIsActive}
                    onClick={() => setAllFeaturesForRole(selectedRole, true)}
                    className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 disabled:opacity-40 font-semibold"
                  >
                    All Active
                  </button>
                  <button
                    type="button"
                    disabled={!selectedRoleIsActive}
                    onClick={() => setAllFeaturesForRole(selectedRole, false)}
                    className="px-2 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700 disabled:opacity-40 font-semibold"
                  >
                    All Inactive
                  </button>
                </div>
              </div>

              <div className="p-3 space-y-2 max-h-[360px] overflow-y-auto">
                {selectedRoleFeatures.map((feat) => {
                  const key = `${selectedRole}::${feat}`;
                  const featActive = selectedRoleIsActive && activeRoleFeatures.includes(key);
                  return (
                    <div
                      key={feat}
                      onClick={() => {
                        if (selectedRoleIsActive) toggleFeatureForRole(selectedRole, feat);
                      }}
                      className={`p-2.5 rounded-lg border flex items-center justify-between gap-3 transition ${
                        !selectedRoleIsActive
                          ? "bg-slate-900/40 border-slate-800/50 opacity-50 cursor-not-allowed"
                          : featActive
                          ? "bg-[#111c30] border-emerald-500/30 cursor-pointer hover:border-emerald-400/50"
                          : "bg-slate-900/60 border-slate-800 cursor-pointer hover:border-slate-700"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 ${
                            featActive ? "text-emerald-400" : "text-slate-600"
                          }`}
                        />
                        <span className={`text-xs ${featActive ? "text-white font-medium" : "text-slate-400"}`}>
                          {feat}
                        </span>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 border ${
                          featActive
                            ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                            : "bg-red-500/10 text-red-400 border-red-500/20"
                        }`}
                      >
                        {featActive ? "Active" : "Inactive"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="bg-slate-800 text-slate-300 hover:text-white rounded-lg px-4 py-2 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-gradient-to-r from-amber-600 to-orange-500 hover:brightness-110 text-white rounded-lg px-5 py-2 text-xs font-bold flex items-center gap-1.5 disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {saving ? "Saving..." : "Save Role & Feature Rules"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
