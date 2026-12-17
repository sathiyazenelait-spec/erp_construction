"use client";
import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Copy,
  CreditCard,
  Loader2,
  QrCode,
  ShieldCheck,
  Upload,
  X,
  AlertTriangle,
} from "lucide-react";
import { getSession } from "@/lib/auth";

export interface UpiQrPaymentModalProps {
  open: boolean;
  onClose: () => void;
  planTier: string;
  billingPeriod: string;
  amountLabel: string;
  organizationId: number;
  onSubmitted?: (tx: any) => void;
}

export default function UpiQrPaymentModal({
  open,
  onClose,
  planTier,
  billingPeriod,
  amountLabel,
  organizationId,
  onSubmitted,
}: UpiQrPaymentModalProps) {
  const [qrConfig, setQrConfig] = useState<any>(null);
  const [loadingQr, setLoadingQr] = useState(true);
  const [orderId, setOrderId] = useState("");
  const [utrNumber, setUtrNumber] = useState("");
  const [paymentDate, setPaymentDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [paymentMethod, setPaymentMethod] = useState("PhonePe");
  const [screenshotData, setScreenshotData] = useState("");
  const [screenshotName, setScreenshotName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [copiedUpi, setCopiedUpi] = useState(false);

  const getHeaders = () => {
    const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  useEffect(() => {
    if (!open) return;
    setOrderId(`ORD-2026-${String(Math.floor(10000 + Math.random() * 90000))}`);
    setUtrNumber("");
    setScreenshotData("");
    setScreenshotName("");
    setError("");
    setPaymentDate(new Date().toISOString().slice(0, 10));
    setLoadingQr(true);

    fetch("http://localhost:8081/api/payments/qr-config", {
      headers: getHeaders(),
      cache: "no-store",
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) setQrConfig(data);
      })
      .catch(() => {})
      .finally(() => setLoadingQr(false));
  }, [open, planTier, billingPeriod]);

  if (!open) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/jpg"].includes(file.type)) {
      setError("Please upload a PNG, JPG, or JPEG payment screenshot.");
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setError("Screenshot file size must be under 4 MB.");
      return;
    }
    setError("");
    setScreenshotName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setScreenshotData(String(reader.result || ""));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (utrNumber.trim().length < 6) {
      setError("Please enter a valid UTR / Transaction ID (minimum 6 characters).");
      return;
    }
    if (!screenshotData) {
      setError("Please upload your payment success screenshot (PNG, JPG, or JPEG).");
      return;
    }

    const session = getSession();
    const numericDigits = String(amountLabel || "").replace(/[^0-9.]/g, "");
    const amount = numericDigits ? Number(numericDigits) : 0;
    if (!amount || amount <= 0) {
      setError("Invalid plan amount. Please select a valid priced plan.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("http://localhost:8081/api/payments/submit", {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({
          orderId,
          organizationId,
          userId: session?.userId,
          userName: session?.name || session?.email || "Organization User",
          userRole: session?.role || "chairman",
          planTier,
          billingPeriod,
          amount,
          amountLabel,
          paymentMethod,
          utrNumber: utrNumber.trim(),
          paymentDate,
          screenshotData,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.message || "Payment submission failed.");
      }
      if (onSubmitted) onSubmitted(data);
      onClose();
    } catch (err: any) {
      setError(err.message || "Unable to submit payment proof.");
    } finally {
      setSubmitting(false);
    }
  };

  const copyUpi = () => {
    if (!qrConfig?.upiId) return;
    navigator.clipboard.writeText(qrConfig.upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-3xl rounded-3xl bg-[#0b1324] border border-slate-700/80 shadow-2xl overflow-hidden my-auto">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-[#24060b] via-[#131b2e] to-[#0b1324] border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-red-600/20 border border-red-500/40 flex items-center justify-center">
              <QrCode className="h-5 w-5 text-red-400" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white">
                UPI QR Payment &amp; Verification
              </h2>
              <p className="text-[11px] text-slate-400">
                Order ID: <span className="font-mono text-slate-200">{orderId}</span> · {planTier} ({billingPeriod})
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left: Scan QR Code */}
          <div className="rounded-2xl bg-[#080e1c] border border-slate-800 p-5 flex flex-col items-center text-center">
            <div className="w-full flex items-center justify-between text-xs mb-3">
              <span className="text-slate-400 font-semibold">Total Payment Amount</span>
              <span className="text-lg font-black text-emerald-400">{amountLabel}</span>
            </div>

            {loadingQr ? (
              <div className="h-52 w-52 rounded-2xl border border-slate-800 flex items-center justify-center bg-slate-900/60">
                <Loader2 className="h-6 w-6 animate-spin text-red-500" />
              </div>
            ) : qrConfig?.qrImageUrl ? (
              <div className="p-3 rounded-2xl bg-white shadow-lg border-4 border-slate-200">
                <img
                  src={qrConfig.qrImageUrl}
                  alt="UPI Payment QR Code"
                  className="h-48 w-48 object-contain"
                />
              </div>
            ) : (
              <div className="h-52 w-52 rounded-2xl border border-dashed border-amber-500/40 bg-amber-500/5 flex flex-col items-center justify-center p-4 text-xs text-amber-300">
                <AlertTriangle className="h-8 w-8 mb-2 text-amber-400" />
                <span>QR Code not uploaded by Super Admin yet. Use UPI ID below or contact Super Admin.</span>
              </div>
            )}

            <div className="mt-4 w-full rounded-xl bg-slate-900/90 border border-slate-800 p-3 text-left space-y-1.5">
              <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                Payee &amp; UPI Details
              </div>
              <div className="text-xs font-bold text-white">
                {qrConfig?.payeeName || "Zenelait InfoTech"}
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-emerald-400 truncate">
                  {qrConfig?.upiId || "zenelait@upi"}
                </span>
                <button
                  type="button"
                  onClick={copyUpi}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-semibold text-slate-200"
                >
                  <Copy className="h-3 w-3" />
                  {copiedUpi ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            <p className="mt-3 text-[11px] text-slate-400 leading-relaxed text-left">
              {qrConfig?.instructions ||
                "Scan with PhonePe, Google Pay, or Paytm, pay the exact amount, then enter your UTR / Transaction ID and upload the payment screenshot."}
            </p>
          </div>

          {/* Right: Submit Payment Proof */}
          <div className="space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-red-400 flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4" />
              Submit Payment Details
            </div>

            {error && (
              <div className="rounded-xl bg-red-500/10 border border-red-500/40 px-3.5 py-2.5 text-xs font-semibold text-red-300">
                {error}
              </div>
            )}

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                UTR / Transaction ID *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 429812345678"
                value={utrNumber}
                onChange={(e) => setUtrNumber(e.target.value)}
                className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-xs text-white font-mono outline-none focus:border-red-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Payment Date *
                </label>
                <input
                  type="date"
                  required
                  value={paymentDate}
                  onChange={(e) => setPaymentDate(e.target.value)}
                  className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2.5 text-xs text-white outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Payment Method *
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2.5 text-xs text-white outline-none focus:border-red-500"
                >
                  <option value="PhonePe">PhonePe</option>
                  <option value="Google Pay">Google Pay</option>
                  <option value="Paytm">Paytm</option>
                  <option value="Other UPI">Other UPI</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Upload Payment Screenshot (PNG, JPG, JPEG) *
              </label>
              <label className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 hover:border-red-500/60 bg-slate-900/70 p-4 cursor-pointer transition">
                <Upload className="h-5 w-5 text-red-400 mb-1.5" />
                <span className="text-xs font-semibold text-slate-200">
                  {screenshotName ? screenshotName : "Choose payment screenshot"}
                </span>
                <span className="text-[10px] text-slate-400 mt-0.5">
                  Status will be set to PENDING_VERIFICATION until Super Admin verifies
                </span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/jpg"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
              {screenshotData && (
                <div className="mt-2 flex items-center gap-2 text-[11px] text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Screenshot attached securely</span>
                </div>
              )}
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-slate-700 text-xs font-semibold text-slate-300 hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 via-red-700 to-black hover:brightness-110 border border-red-500/40 text-xs font-bold text-white flex items-center gap-2 shadow-lg shadow-red-600/20 disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <CreditCard className="h-4 w-4" />
                    Submit Payment for Verification
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
