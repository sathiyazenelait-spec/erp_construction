"use client";
import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  CreditCard,
  Eye,
  IndianRupee,
  Loader2,
  QrCode,
  RefreshCw,
  Search,
  ShieldCheck,
  Upload,
  X,
  XCircle,
  Clock,
} from "lucide-react";
import { getSession } from "@/lib/auth";

export default function SuperAdminPaymentsPage() {
  const [loading, setLoading] = useState(true);
  const [savingQr, setSavingQr] = useState(false);
  const [qrConfig, setQrConfig] = useState({
    upiId: "zenelait@upi",
    payeeName: "Zenelait InfoTech",
    qrImageUrl: "",
    instructions:
      "Scan the UPI QR code using PhonePe, Google Pay, or Paytm, complete the exact payment, and submit your UTR / Transaction ID along with the payment screenshot.",
  });

  const [transactions, setTransactions] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalVerifiedRevenue: 0,
    pendingCount: 0,
    verifiedCount: 0,
    rejectedCount: 0,
    totalTransactions: 0,
  });

  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  // Screenshot viewer & Rejection modal
  const [previewTx, setPreviewTx] = useState<any | null>(null);
  const [rejectTx, setRejectTx] = useState<any | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [processingId, setProcessingId] = useState<number | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const getHeaders = () => {
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  const loadAll = async () => {
    setLoading(true);
    try {
      const headers = getHeaders();
      const [qrRes, txRes] = await Promise.all([
        fetch("http://localhost:8081/api/payments/qr-config", { headers, cache: "no-store" }),
        fetch("http://localhost:8081/api/payments/super-admin/all", { headers, cache: "no-store" }),
      ]);
      if (qrRes.ok) {
        const q = await qrRes.json();
        setQrConfig({
          upiId: q.upiId || "zenelait@upi",
          payeeName: q.payeeName || "Zenelait InfoTech",
          qrImageUrl: q.qrImageUrl || "",
          instructions: q.instructions || "",
        });
      }
      if (txRes.ok) {
        const d = await txRes.json();
        setTransactions(Array.isArray(d.transactions) ? d.transactions : []);
        setStats({
          totalVerifiedRevenue: Number(d.totalVerifiedRevenue || 0),
          pendingCount: Number(d.pendingCount || 0),
          verifiedCount: Number(d.verifiedCount || 0),
          rejectedCount: Number(d.rejectedCount || 0),
          totalTransactions: Number(d.totalTransactions || 0),
        });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleQrFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/jpg", "image/webp"].includes(file.type)) {
      alert("Please upload a PNG, JPG, JPEG, or WEBP QR image.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setQrConfig((prev) => ({ ...prev, qrImageUrl: String(reader.result || "") }));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveQr = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingQr(true);
    try {
      const s = getSession();
      const res = await fetch("http://localhost:8081/api/payments/qr-config", {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify({
          ...qrConfig,
          updatedBy: s?.name || "Super Admin",
        }),
      });
      if (res.ok) {
        showToast("UPI QR Code & payment instructions saved!");
      }
    } finally {
      setSavingQr(false);
    }
  };

  const handleVerifyAction = async (txId: number, action: "APPROVE" | "REJECT", reason?: string) => {
    setProcessingId(txId);
    try {
      const s = getSession();
      const res = await fetch(`http://localhost:8081/api/payments/super-admin/${txId}/verify`, {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify({
          action,
          rejectionReason: reason || "",
          verifiedBy: s?.userId || 1,
          verifiedByName: s?.name || "Super Admin",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data?.message || "Verification action failed.");
        return;
      }
      showToast(
        action === "APPROVE"
          ? `Payment ${data.orderId} VERIFIED & Organization plan activated!`
          : `Payment ${data.orderId} REJECTED. Plan was not upgraded.`
      );
      setRejectTx(null);
      setRejectReason("");
      await loadAll();
    } finally {
      setProcessingId(null);
    }
  };

  const filtered = transactions.filter((t) => {
    const matchesStatus = statusFilter === "ALL" || t.paymentStatus === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      (t.orderId || "").toLowerCase().includes(q) ||
      (t.utrNumber || "").toLowerCase().includes(q) ||
      (t.organizationName || "").toLowerCase().includes(q) ||
      (t.userName || "").toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white text-xs font-bold px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-widest text-emerald-400">
            Super Admin Revenue &amp; QR Verification
          </div>
          <h1 className="text-xl font-bold text-white mt-0.5">
            UPI QR Code Setup, Payment Verification &amp; Revenue Ledger
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Upload your UPI QR code, verify Chairman/Admin UTR numbers &amp; screenshots, and track verified subscription revenue.
          </p>
        </div>
        <button
          onClick={loadAll}
          className="px-3.5 py-2 rounded-xl bg-[#0e1628] border border-slate-800 text-xs font-semibold text-slate-200 hover:text-white flex items-center gap-1.5"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#0e1628] border border-emerald-500/30 rounded-2xl p-4">
          <div className="text-[11px] text-slate-400 font-semibold flex items-center gap-1.5">
            <IndianRupee className="h-3.5 w-3.5 text-emerald-400" /> Verified Revenue
          </div>
          <div className="text-2xl font-black text-emerald-400 mt-1">
            ₹{stats.totalVerifiedRevenue.toLocaleString("en-IN")}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">Across {stats.verifiedCount} verified payments</div>
        </div>

        <div className="bg-[#0e1628] border border-amber-500/30 rounded-2xl p-4">
          <div className="text-[11px] text-slate-400 font-semibold flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-amber-400" /> Pending Verification
          </div>
          <div className="text-2xl font-black text-amber-300 mt-1">{stats.pendingCount}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Awaiting UTR &amp; screenshot audit</div>
        </div>

        <div className="bg-[#0e1628] border border-slate-800 rounded-2xl p-4">
          <div className="text-[11px] text-slate-400 font-semibold flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-blue-400" /> Approved Upgrades
          </div>
          <div className="text-2xl font-black text-white mt-1">{stats.verifiedCount}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Activated plans</div>
        </div>

        <div className="bg-[#0e1628] border border-red-500/20 rounded-2xl p-4">
          <div className="text-[11px] text-slate-400 font-semibold flex items-center gap-1.5">
            <XCircle className="h-3.5 w-3.5 text-red-400" /> Rejected / Failed
          </div>
          <div className="text-2xl font-black text-red-400 mt-1">{stats.rejectedCount}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Total submissions: {stats.totalTransactions}</div>
        </div>
      </div>

      {/* Super Admin QR Code Upload & Configuration */}
      <form
        onSubmit={handleSaveQr}
        className="bg-[#0e1628] border border-slate-800 rounded-2xl p-5 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center"
      >
        <div className="flex flex-col items-center justify-center bg-[#080d18] border border-slate-800 rounded-2xl p-4">
          {qrConfig.qrImageUrl ? (
            <div className="p-2.5 bg-white rounded-xl border-2 border-slate-200">
              <img
                src={qrConfig.qrImageUrl}
                alt="Platform UPI QR"
                className="h-36 w-36 object-contain"
              />
            </div>
          ) : (
            <div className="h-36 w-36 rounded-xl border border-dashed border-slate-700 flex flex-col items-center justify-center text-slate-500 text-xs text-center p-3">
              <QrCode className="h-8 w-8 mb-1.5 text-slate-400" />
              No QR uploaded yet
            </div>
          )}
          <label className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-xs font-bold text-emerald-300 cursor-pointer transition">
            <Upload className="h-3.5 w-3.5" />
            <span>Upload QR Scan Image</span>
            <input type="file" accept="image/png,image/jpeg,image/jpg,image/webp" onChange={handleQrFileChange} className="hidden" />
          </label>
        </div>

        <div className="lg:col-span-2 space-y-3 text-xs">
          <div className="font-bold text-white flex items-center gap-2 text-sm">
            <QrCode className="h-4 w-4 text-emerald-400" />
            Organization Payment QR &amp; UPI Details
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Payee Name</label>
              <input
                value={qrConfig.payeeName}
                onChange={(e) => setQrConfig({ ...qrConfig, payeeName: e.target.value })}
                className="w-full bg-[#080d18] border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">UPI ID</label>
              <input
                value={qrConfig.upiId}
                onChange={(e) => setQrConfig({ ...qrConfig, upiId: e.target.value })}
                className="w-full bg-[#080d18] border border-slate-700 rounded-xl px-3 py-2 text-white font-mono outline-none focus:border-emerald-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Payment Instructions</label>
            <textarea
              rows={2}
              value={qrConfig.instructions}
              onChange={(e) => setQrConfig({ ...qrConfig, instructions: e.target.value })}
              className="w-full bg-[#080d18] border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-500"
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={savingQr}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center gap-1.5 disabled:opacity-60"
            >
              {savingQr ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
              Save QR Configuration
            </button>
          </div>
        </div>
      </form>

      {/* Payment Verification Table */}
      <div className="bg-[#0e1628] border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {["ALL", "PENDING_VERIFICATION", "VERIFIED", "REJECTED"].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition ${
                  statusFilter === st
                    ? "bg-emerald-600 border-emerald-500 text-white"
                    : "bg-[#080d18] border-slate-800 text-slate-300 hover:border-slate-600"
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              placeholder="Search Order ID, UTR, Org..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#080d18] border border-slate-700 rounded-xl pl-8 pr-3 py-1.5 text-xs text-white outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-400">
              No payment transactions found.
            </div>
          ) : (
            <table className="w-full text-xs text-left text-slate-300">
              <thead className="bg-[#080d18] text-[10px] uppercase text-slate-400">
                <tr>
                  <th className="p-3">User / Org</th>
                  <th className="p-3">Order ID</th>
                  <th className="p-3">Plan &amp; Amount</th>
                  <th className="p-3">UTR / Method</th>
                  <th className="p-3">Payment Date</th>
                  <th className="p-3">Screenshot</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {filtered.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-800/20">
                    <td className="p-3">
                      <div className="font-bold text-white">{tx.userName || "User"}</div>
                      <div className="text-[10px] text-slate-400">
                        {tx.organizationName} · <span className="uppercase">{tx.userRole}</span>
                      </div>
                    </td>
                    <td className="p-3 font-mono text-white">{tx.orderId}</td>
                    <td className="p-3">
                      <div className="font-bold text-emerald-400">{tx.amountLabel}</div>
                      <div className="text-[10px] text-slate-400">{tx.planTier} ({tx.billingPeriod})</div>
                    </td>
                    <td className="p-3">
                      <div className="font-mono font-bold text-white">{tx.utrNumber}</div>
                      <div className="text-[10px] text-slate-400">{tx.paymentMethod}</div>
                    </td>
                    <td className="p-3 text-[11px] text-slate-300">
                      {tx.paymentDate ? String(tx.paymentDate).slice(0, 10) : "—"}
                    </td>
                    <td className="p-3">
                      {tx.screenshotData ? (
                        <button
                          type="button"
                          onClick={() => setPreviewTx(tx)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-white"
                        >
                          <Eye className="h-3 w-3 text-emerald-400" /> View Proof
                        </button>
                      ) : (
                        <span className="text-slate-500">None</span>
                      )}
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        tx.paymentStatus === "VERIFIED"
                          ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                          : tx.paymentStatus === "REJECTED"
                          ? "bg-red-500/15 text-red-300 border border-red-500/30"
                          : "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                      }`}>
                        {tx.paymentStatus}
                      </span>
                      {tx.rejectionReason && (
                        <div className="text-[10px] text-red-300 mt-1 max-w-[180px] truncate" title={tx.rejectionReason}>
                          {tx.rejectionReason}
                        </div>
                      )}
                    </td>
                    <td className="p-3 text-right">
                      {tx.paymentStatus === "PENDING_VERIFICATION" ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={processingId === tx.id}
                            onClick={() => handleVerifyAction(tx.id, "APPROVE")}
                            className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            disabled={processingId === tx.id}
                            onClick={() => {
                              setRejectTx(tx);
                              setRejectReason("");
                            }}
                            className="px-2.5 py-1 rounded-lg bg-red-600/80 hover:bg-red-600 text-white text-[10px] font-bold"
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-[10px] text-slate-500">
                          {tx.verifiedByName ? `By ${tx.verifiedByName}` : "Processed"}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Screenshot Proof Modal */}
      {previewTx && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setPreviewTx(null)}>
          <div className="bg-[#0e1628] border border-slate-700 rounded-2xl p-5 max-w-lg w-full space-y-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <div className="text-sm font-bold text-white">
                Payment Screenshot · {previewTx.orderId}
              </div>
              <button type="button" onClick={() => setPreviewTx(null)} className="text-slate-400 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="text-xs text-slate-300">
              UTR: <span className="font-mono font-bold text-white">{previewTx.utrNumber}</span> · Amount: <span className="text-emerald-400 font-bold">{previewTx.amountLabel}</span>
            </div>
            <div className="rounded-xl overflow-hidden bg-black border border-slate-800 max-h-[65vh] flex items-center justify-center">
              <img src={previewTx.screenshotData} alt="Payment proof" className="max-h-[60vh] object-contain" />
            </div>
          </div>
        </div>
      )}

      {/* Reject Reason Modal */}
      {rejectTx && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#0e1628] border border-slate-700 rounded-2xl p-5 max-w-md w-full space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <div className="text-sm font-bold text-white">Reject Payment {rejectTx.orderId}</div>
              <button type="button" onClick={() => setRejectTx(null)} className="text-slate-400 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-slate-400">
              Plan upgrade will NOT be applied. Enter a clear reason so {rejectTx.organizationName} can resubmit.
            </p>
            <textarea
              rows={3}
              required
              placeholder="e.g. UTR not found in bank statement / Amount mismatch"
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              className="w-full bg-[#080d18] border border-slate-700 rounded-xl p-3 text-white outline-none focus:border-red-500"
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setRejectTx(null)} className="px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300">
                Cancel
              </button>
              <button
                type="button"
                disabled={processingId === rejectTx.id}
                onClick={() => handleVerifyAction(rejectTx.id, "REJECT", rejectReason)}
                className="px-4 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
