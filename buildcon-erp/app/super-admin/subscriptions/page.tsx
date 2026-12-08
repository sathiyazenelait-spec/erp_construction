"use client";
import React, { useState, useEffect } from "react";
import {
  CreditCard, Search, ArrowUpRight, DollarSign, CheckCircle2,
  AlertCircle, RefreshCcw, Plus, Trash2, Edit2, X, Save, Sparkles, Sliders, Users
} from "lucide-react";
import { ERP_ROLES_CATALOG, ERP_FEATURES_CATALOG } from "@/lib/erpCatalog";
import OrgRoleFeatureModal, { CustomizableOrg } from "@/components/OrgRoleFeatureModal";

interface DbOrganization {
  id: number;
  name: string;
  subscriptionTier: string;
  status: string;
  createdAt?: string;
  customRoles?: string[];
  customFeatures?: string[];
}

interface Package {
  id?: number;
  name: string;
  badge: string;
  price: string;
  description: string;
  themeColor: string;
  isCustomizable?: boolean;
  features: string[];
  allowedRoles?: string[];
}

export default function ManageSubscriptions() {
  const [orgs, setOrgs] = useState<DbOrganization[]>([]);
  const [customizingOrg, setCustomizingOrg] = useState<CustomizableOrg | null>(null);
  const [search, setSearch] = useState("");

  // Package states
  const [packages, setPackages] = useState<Package[]>([]);
  const [loadingPkgs, setLoadingPkgs] = useState(true);
  const [error, setError] = useState("");

  // Modal / Form states
  const [showModal, setShowModal] = useState(false);
  const [editPkg, setEditPkg] = useState<Package | null>(null);
  const [formName, setFormName] = useState("");
  const [formBadge, setFormBadge] = useState("");
  const [formPrice, setFormPrice] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formThemeColor, setFormThemeColor] = useState("blue");
  const [formIsCustomizable, setFormIsCustomizable] = useState(false);
  const [formFeatures, setFormFeatures] = useState<string[]>([]);
  const [formAllowedRoles, setFormAllowedRoles] = useState<string[]>([]);
  const [newFeatureText, setNewFeatureText] = useState("");

  const getHeaders = () => {
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    return {
      "Content-Type": "application/json",
      ...(token ? { "Authorization": `Bearer ${token}` } : {})
    };
  };

  const fetchPackages = async () => {
    try {
      setLoadingPkgs(true);
      const [pkgRes, orgRes] = await Promise.all([
        fetch("http://localhost:8081/api/packages", { headers: getHeaders() }),
        fetch("http://localhost:8081/api/organizations", { headers: getHeaders() }),
      ]);
      if (!pkgRes.ok) throw new Error("Failed to load packages.");
      const pkgData = await pkgRes.json();
      setPackages(pkgData);
      if (orgRes.ok) {
        const orgData = await orgRes.json();
        if (Array.isArray(orgData)) setOrgs(orgData);
      }
    } catch (err: any) {
      setError(err.message || "An error occurred loading packages.");
    } finally {
      setLoadingPkgs(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const openAddModal = () => {
    setEditPkg(null);
    setFormName("");
    setFormBadge("");
    setFormPrice("");
    setFormDescription("");
    setFormThemeColor("blue");
    setFormIsCustomizable(false);
    setFormFeatures([]);
    setFormAllowedRoles([]);
    setNewFeatureText("");
    setShowModal(true);
  };

  const openEditModal = (pkg: Package) => {
    setEditPkg(pkg);
    setFormName(pkg.name);
    setFormBadge(pkg.badge);
    setFormPrice(pkg.price);
    setFormDescription(pkg.description);
    setFormThemeColor(pkg.themeColor);
    setFormIsCustomizable(Boolean(pkg.isCustomizable || pkg.name.toLowerCase().includes("custom")));
    setFormFeatures([...(pkg.features || [])]);
    setFormAllowedRoles([...(pkg.allowedRoles || [])]);
    setNewFeatureText("");
    setShowModal(true);
  };

  const toggleRole = (role: string) => {
    setFormAllowedRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
  };

  const toggleCatalogFeature = (feat: string) => {
    setFormFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };

  const addFeature = () => {
    if (newFeatureText.trim() && !formFeatures.includes(newFeatureText.trim())) {
      setFormFeatures([...formFeatures, newFeatureText.trim()]);
      setNewFeatureText("");
    }
  };

  const removeFeature = (index: number) => {
    setFormFeatures(formFeatures.filter((_, i) => i !== index));
  };

  const handleSavePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: Package = {
      name: formName,
      badge: formBadge,
      price: formPrice,
      description: formDescription,
      themeColor: formThemeColor,
      isCustomizable: formIsCustomizable,
      features: formFeatures,
      allowedRoles: formAllowedRoles
    };

    try {
      let url = "http://localhost:8081/api/packages";
      let method = "POST";

      if (editPkg && editPkg.id) {
        url = `http://localhost:8081/api/packages/${editPkg.id}`;
        method = "PUT";
      }

      const res = await fetch(url, {
        method: method,
        headers: getHeaders(),
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error("Failed to save package.");
      await fetchPackages();
      setShowModal(false);
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleDeletePackage = async (id: number) => {
    if (!confirm("Are you sure you want to delete this package?")) return;
    try {
      const res = await fetch(`http://localhost:8081/api/packages/${id}`, {
        method: "DELETE",
        headers: getHeaders()
      });
      if (!res.ok) throw new Error("Failed to delete package.");
      await fetchPackages();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const toggleOrgStatus = async (orgId: number, currentStatus: string) => {
    const nextStatus = currentStatus === "Active" ? "Inactive" : "Active";
    try {
      const res = await fetch(`http://localhost:8081/api/organizations/${orgId}/status?status=${nextStatus}`, {
        method: "PUT",
        headers: getHeaders(),
      });
      if (!res.ok) throw new Error("Failed to update organization billing status.");
      await fetchPackages();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const getPackagePrice = (tierName: string) => {
    const matched = packages.find((p) => p.name.toLowerCase() === (tierName || "").toLowerCase());
    return matched?.price || "Custom Quote";
  };

  const getNextRenewal = (createdAt?: string) => {
    const d = createdAt ? new Date(createdAt) : new Date();
    if (Number.isNaN(d.getTime())) return "Monthly";
    d.setMonth(d.getMonth() + 1);
    return d.toISOString().slice(0, 10);
  };

  const filteredOrgs = orgs.filter(
    (o) =>
      o.name.toLowerCase().includes(search.toLowerCase()) ||
      (o.subscriptionTier || "").toLowerCase().includes(search.toLowerCase())
  );

  // Helper to resolve card color themes dynamically
  const getThemeClasses = (color: string) => {
    switch (color) {
      case "emerald":
        return {
          border: "border-emerald-500/20 hover:border-emerald-500/40",
          text: "text-emerald-400",
          badge: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
        };
      case "purple":
        return {
          border: "border-purple-500/20 hover:border-purple-500/40",
          text: "text-purple-400",
          badge: "bg-purple-500/10 text-purple-400 border border-purple-500/20"
        };
      case "rose":
        return {
          border: "border-rose-500/20 hover:border-rose-500/40",
          text: "text-rose-400",
          badge: "bg-rose-500/10 text-rose-400 border border-rose-500/20"
        };
      case "amber":
        return {
          border: "border-amber-500/20 hover:border-amber-500/40",
          text: "text-amber-400",
          badge: "bg-amber-500/10 text-amber-400 border border-amber-500/20"
        };
      case "blue":
      default:
        return {
          border: "border-blue-500/20 hover:border-blue-500/40",
          text: "text-blue-400",
          badge: "bg-blue-500/10 text-blue-400 border border-blue-500/20"
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide">SUBSCRIPTION PLANS & BILLING</h2>
          <p className="text-xs text-slate-400">Monitor billing lifecycles, active invoices, renewal calendars, and plan tiers</p>
        </div>
        <button
          onClick={openAddModal}
          className="bg-gradient-to-r from-emerald-600 to-teal-500 hover:brightness-110 text-white font-bold py-2 px-4 rounded-lg text-xs transition flex items-center gap-2 shadow-md shadow-emerald-500/10"
        >
          <Plus className="h-4 w-4" /> Create Subscription Package
        </button>
      </div>

      {/* Plans Grid */}
      {loadingPkgs ? (
        <div className="flex justify-center items-center py-12">
          <RefreshCcw className="h-8 w-8 text-blue-500 animate-spin" />
        </div>
      ) : error ? (
        <div className="p-4 text-xs text-rose-400 bg-rose-950/20 border border-rose-500/20 rounded-xl">
          {error}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((p) => {
            const theme = getThemeClasses(p.themeColor);
            return (
              <div
                key={p.id}
                className={`bg-[#0e1628] border rounded-xl p-5 relative overflow-hidden flex flex-col justify-between hover:scale-[1.01] transition-all duration-300 ${theme.border}`}
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${theme.badge}`}>
                      {p.badge}
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => openEditModal(p)}
                        className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors"
                        title="Edit Plan"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => p.id && handleDeletePackage(p.id)}
                        className="p-1 text-slate-400 hover:text-rose-400 hover:bg-rose-950/30 rounded transition-colors"
                        title="Delete Plan"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">{p.name} Plan</div>
                  <div className="text-2xl font-bold text-white mb-2">{p.price}</div>
                  <p className="text-xs text-slate-400 mb-4 min-h-[32px]">{p.description}</p>

                  <ul className="text-xs text-slate-350 space-y-2 mb-4 border-t border-slate-800/80 pt-4">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">
                      {p.isCustomizable ? "Customizable Features:" : "Features included:"}
                    </span>
                    {(p.features || []).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {(p.isCustomizable || (p.allowedRoles && p.allowedRoles.length > 0)) && (
                    <div className="border-t border-slate-800/80 pt-3 mt-2">
                      <div className="text-[10px] uppercase font-bold text-amber-400 tracking-wider mb-1.5 flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {p.isCustomizable ? "Customizable Roles" : "Included Roles"} ({p.allowedRoles?.length || 0})
                      </div>
                      <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto">
                        {(p.allowedRoles || []).slice(0, 8).map((r) => (
                          <span key={r} className="px-1.5 py-0.5 rounded bg-slate-800/90 text-[10px] text-slate-300 border border-slate-700/60">
                            {r}
                          </span>
                        ))}
                        {(p.allowedRoles?.length || 0) > 8 && (
                          <span className="px-1.5 py-0.5 rounded bg-amber-500/10 text-[10px] text-amber-300 border border-amber-500/20">
                            +{(p.allowedRoles?.length || 0) - 8} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Subscription List */}
      <div className="bg-[#0e1628] border border-slate-800/80 rounded-xl p-5">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-semibold text-slate-200">Active Billing Contracts</h3>
          <div className="relative w-72">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
            <input
              placeholder="Search contracts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#080d18] border border-slate-800 rounded-lg pl-9 pr-4 py-1.5 text-xs text-white outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-slate-300">
            <thead className="bg-[#0c1220] text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3 font-semibold">Tenant Organization</th>
                <th className="p-3 font-semibold">Plan Tier</th>
                <th className="p-3 font-semibold">Subscription Rate</th>
                <th className="p-3 font-semibold">Billing Period</th>
                <th className="p-3 font-semibold">Next Invoice Date</th>
                <th className="p-3 font-semibold">Billing Status</th>
                <th className="p-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-850">
              {filteredOrgs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-6 text-center text-slate-400">
                    No organization billing contracts found in MySQL.
                  </td>
                </tr>
              ) : (
                filteredOrgs.map((o) => {
                  const isCustom = (o.subscriptionTier || "").toLowerCase().includes("custom");
                  return (
                    <tr
                      key={o.id}
                      onClick={() => {
                        if (isCustom) setCustomizingOrg(o);
                      }}
                      className={`hover:bg-slate-800/30 transition-colors ${isCustom ? "cursor-pointer" : ""}`}
                    >
                      <td className="p-3 font-medium text-white">
                        <div className="flex items-center gap-2">
                          <span>{o.name}</span>
                          {isCustom && (
                            <span className="text-[10px] text-amber-400 underline">
                              (Click to edit roles &amp; features)
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${isCustom
                          ? "bg-amber-500/10 text-amber-300 border-amber-500/30"
                          : "bg-blue-500/10 text-blue-400 border-blue-500/20"
                          }`}>
                          {o.subscriptionTier || "Growth"}
                        </span>
                      </td>
                      <td className="p-3 font-semibold text-slate-200">{getPackagePrice(o.subscriptionTier)}</td>
                      <td className="p-3 text-slate-400">Monthly</td>
                      <td className="p-3 text-slate-300">{getNextRenewal(o.createdAt)}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 w-fit ${o.status === "Active" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
                          "bg-red-500/10 text-red-400 border border-red-500/20"
                          }`}>
                          {o.status === "Active" ? <CheckCircle2 className="h-3 w-3 text-emerald-400" /> : <AlertCircle className="h-3 w-3 text-red-400" />}
                          {o.status}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <div className="flex gap-2 justify-end">
                          {isCustom && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setCustomizingOrg(o);
                              }}
                              className="bg-amber-500/15 border border-amber-500/30 text-amber-300 hover:bg-amber-500 hover:text-white rounded px-2.5 py-1 text-[10px] font-bold transition-all flex items-center gap-1"
                            >
                              <Sliders className="h-3 w-3" /> Customize
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleOrgStatus(o.id, o.status);
                            }}
                            className={`border rounded px-2.5 py-1 text-[10px] font-bold transition-all ${o.status === "Active"
                              ? "bg-red-500/15 border-red-500/30 text-red-400 hover:bg-red-500 hover:text-white"
                              : "bg-emerald-600/15 border-emerald-500/30 text-emerald-400 hover:bg-emerald-600 hover:text-white"
                              }`}
                          >
                            {o.status === "Active" ? "Deactivate" : "Activate"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Package Form Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 transition-all duration-300">
          <div className="w-full max-w-lg bg-[#0e1628] border border-slate-800 rounded-2xl shadow-xl flex flex-col max-h-[90vh] animate-scaleIn">
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-slate-850">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="h-4.5 w-4.5 text-emerald-400" />
                {editPkg ? "Edit Package Plan" : "Create Subscription Package"}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Form Content */}
            <form onSubmit={handleSavePackage} className="flex-1 overflow-y-auto p-6 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Package Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Growth"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full bg-[#080d18] border border-slate-800 rounded-lg px-3 py-2 text-white outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Badge Tag</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Essential"
                    value={formBadge}
                    onChange={(e) => setFormBadge(e.target.value)}
                    className="w-full bg-[#080d18] border border-slate-800 rounded-lg px-3 py-2 text-white outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Price Rate</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ₹3,299 / month"
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    className="w-full bg-[#080d18] border border-slate-800 rounded-lg px-3 py-2 text-white outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Theme Accent Color</label>
                  <select
                    value={formThemeColor}
                    onChange={(e) => setFormThemeColor(e.target.value)}
                    className="w-full bg-[#080d18] border border-slate-800 rounded-lg px-3 py-2 text-white outline-none focus:border-emerald-500"
                  >
                    <option value="blue">Blue (Default / Premium)</option>
                    <option value="emerald">Emerald (Growth / Essential)</option>
                    <option value="purple">Purple (Enterprise / Suite)</option>
                    <option value="rose">Rose (Premium Alternative)</option>
                    <option value="amber">Amber (Warning / Trial)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Description</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Tailored for small building contractors..."
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full bg-[#080d18] border border-slate-800 rounded-lg px-3 py-2 text-white outline-none focus:border-emerald-500 resize-none"
                />
              </div>

              {/* Customizable Package Toggle */}
              <label className="flex items-center gap-2.5 bg-[#080d18] border border-amber-500/30 rounded-lg p-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formIsCustomizable}
                  onChange={(e) => setFormIsCustomizable(e.target.checked)}
                  className="rounded border-slate-700 bg-slate-900 text-amber-500 focus:ring-amber-500"
                />
                <div>
                  <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <Sliders className="h-3.5 w-3.5" /> Customizable Organization Package
                  </div>
                  <div className="text-[10px] text-slate-400">
                    Allows Super Admin to select custom roles and features per organization.
                  </div>
                </div>
              </label>

              {/* Selectable ERP Roles */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-[10px] uppercase font-bold text-slate-400">
                    Allowed Roles ({formAllowedRoles.length}/{ERP_ROLES_CATALOG.length})
                  </label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setFormAllowedRoles([...ERP_ROLES_CATALOG])}
                      className="text-[10px] text-emerald-400 hover:underline font-semibold"
                    >
                      Select All
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormAllowedRoles([])}
                      className="text-[10px] text-slate-400 hover:underline"
                    >
                      Clear
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-1.5 bg-[#080d18] border border-slate-800 rounded-lg p-2.5 max-h-36 overflow-y-auto">
                  {ERP_ROLES_CATALOG.map((role) => (
                    <label key={role} className="flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer hover:text-white">
                      <input
                        type="checkbox"
                        checked={formAllowedRoles.includes(role)}
                        onChange={() => toggleRole(role)}
                        className="rounded border-slate-700 bg-slate-900 text-emerald-500"
                      />
                      <span className="truncate">{role}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Dynamic features checklist builder */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-[10px] uppercase font-bold text-slate-400">Manage Included Features</label>
                  <button
                    type="button"
                    onClick={() => setFormFeatures([...ERP_FEATURES_CATALOG])}
                    className="text-[10px] text-emerald-400 hover:underline font-semibold"
                  >
                    Select All Standard
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 bg-[#080d18] border border-slate-800 rounded-lg p-2.5 max-h-32 overflow-y-auto">
                  {ERP_FEATURES_CATALOG.map((feat) => (
                    <label key={feat} className="flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer hover:text-white">
                      <input
                        type="checkbox"
                        checked={formFeatures.includes(feat)}
                        onChange={() => toggleCatalogFeature(feat)}
                        className="rounded border-slate-700 bg-slate-900 text-emerald-500"
                      />
                      <span className="truncate">{feat}</span>
                    </label>
                  ))}
                </div>

                {/* Feature Add Input */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add plan feature description..."
                    value={newFeatureText}
                    onChange={(e) => setNewFeatureText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addFeature();
                      }
                    }}
                    className="flex-1 bg-[#080d18] border border-slate-800 rounded-lg px-3 py-2 text-white outline-none focus:border-emerald-500"
                  />
                  <button
                    type="button"
                    onClick={addFeature}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                  >
                    Add
                  </button>
                </div>

                {/* Features Chip List */}
                <div className="bg-[#080d18] border border-slate-800 rounded-lg p-3 space-y-2 max-h-40 overflow-y-auto">
                  {formFeatures.length === 0 ? (
                    <span className="text-slate-500 italic">No features added yet. Add at least one feature.</span>
                  ) : (
                    formFeatures.map((feat, index) => (
                      <div key={index} className="flex justify-between items-center bg-[#111c30] border border-slate-800 rounded-lg p-2 gap-2 text-white">
                        <span className="break-all">{feat}</span>
                        <button
                          type="button"
                          onClick={() => removeFeature(index)}
                          className="text-rose-400 hover:text-rose-500 p-0.5 rounded hover:bg-rose-950/20 transition-colors shrink-0"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-slate-850 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold px-4 py-2 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-emerald-600 to-teal-500 hover:brightness-110 text-white font-bold px-5 py-2 rounded-lg flex items-center gap-1.5 transition-all shadow-md shadow-emerald-500/10"
                >
                  <Save className="h-4 w-4" />
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      <OrgRoleFeatureModal
        org={customizingOrg}
        onClose={() => setCustomizingOrg(null)}
        onSaved={fetchPackages}
      />
    </div>
  );
}
