"use client";
import React, { useState } from "react";
import {
  X, Building2, Mail, Globe, MapPin, Clock, Send, CheckCircle2, AlertCircle
} from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme?: string;
}

export default function ContactModal({ isOpen, onClose, theme = "dark" }: ContactModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [subject, setSubject] = useState("ERP Demo & Custom Package Inquiry");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;
  const isLight = theme === "light";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const res = await fetch("http://localhost:8081/api/contact-queries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          company: company.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Failed to send contact query.");
      }
      setSuccessMsg("Your inquiry has been sent to Super Admin! Our team will reach out shortly.");
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setMessage("");
    } catch (err: any) {
      setErrorMsg(err.message || "Unable to connect to server.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div
        className={`w-full max-w-4xl max-h-[90vh] rounded-3xl border shadow-2xl flex flex-col overflow-hidden ${
          isLight
            ? "bg-white border-slate-200 text-slate-900"
            : "bg-[#0c1220] border-slate-800 text-slate-100"
        }`}
      >
        {/* Header */}
        <div className={`px-6 py-4 border-b flex items-center justify-between ${isLight ? "border-slate-200 bg-slate-50" : "border-slate-800 bg-[#080d18]"}`}>
          <div>
            <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400">
              Get In Touch • Direct To Super Admin
            </div>
            <h2 className="text-lg font-extrabold tracking-tight">Contact Zenelait Infotech</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl border border-white/10 hover:bg-white/10 text-slate-400 hover:text-white transition"
            aria-label="Close Contact"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Left: Company Details */}
          <div className={`md:col-span-5 p-5 rounded-2xl border space-y-4 ${isLight ? "bg-slate-50 border-slate-200" : "bg-[#080d18] border-white/10"}`}>
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#FF2E93] uppercase tracking-wider mb-1">
                <Building2 className="h-4 w-4" /> Company Details
              </div>
              <h3 className="text-base font-extrabold">Zenelait Infotech Private Limited</h3>
              <p className={`text-xs mt-1 leading-relaxed ${isLight ? "text-slate-600" : "text-slate-400"}`}>
                Enterprise Construction ERP, AI Engineering Suites &amp; Multi-Tenant Cloud Solutions.
              </p>
            </div>

            <div className="space-y-3 text-xs pt-2 border-t border-white/10">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold">Headquarters</div>
                  <div className={isLight ? "text-slate-600" : "text-slate-400"}>Chennai, Tamil Nadu, India</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#FF2E93] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold">Email</div>
                  <a href="mailto:info@zenelaitinfotech.com" className="text-cyan-400 hover:underline">
                    info@zenelaitinfotech.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Globe className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold">Website</div>
                  <a href="https://zenelaitinfotech.com/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                    zenelaitinfotech.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold">Support Hours</div>
                  <div className={isLight ? "text-slate-600" : "text-slate-400"}>Mon – Sat • 9:30 AM – 6:30 PM IST (24×7 Enterprise SLA)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Query Form */}
          <form onSubmit={handleSubmit} className="md:col-span-7 space-y-3.5 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Karthik Sundaram"
                  className={`w-full rounded-xl border px-3 py-2.5 outline-none focus:border-cyan-500 ${isLight ? "bg-white border-slate-300 text-black" : "bg-[#080d18] border-slate-800 text-white"}`}
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Work Email *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="karthik@company.com"
                  className={`w-full rounded-xl border px-3 py-2.5 outline-none focus:border-cyan-500 ${isLight ? "bg-white border-slate-300 text-black" : "bg-[#080d18] border-slate-800 text-white"}`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className={`w-full rounded-xl border px-3 py-2.5 outline-none focus:border-cyan-500 ${isLight ? "bg-white border-slate-300 text-black" : "bg-[#080d18] border-slate-800 text-white"}`}
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Company / Organization</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Apex Constructions Ltd"
                  className={`w-full rounded-xl border px-3 py-2.5 outline-none focus:border-cyan-500 ${isLight ? "bg-white border-slate-300 text-black" : "bg-[#080d18] border-slate-800 text-white"}`}
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Subject</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={`w-full rounded-xl border px-3 py-2.5 outline-none focus:border-cyan-500 ${isLight ? "bg-white border-slate-300 text-black" : "bg-[#080d18] border-slate-800 text-white"}`}
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Message / Query *</label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your projects, team size, or customizable ERP requirements..."
                className={`w-full rounded-xl border px-3 py-2.5 outline-none focus:border-cyan-500 resize-none ${isLight ? "bg-white border-slate-300 text-black" : "bg-[#080d18] border-slate-800 text-white"}`}
              />
            </div>

            {errorMsg && (
              <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white font-bold"
              >
                Close
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#FF2E93] to-[#FF4E6B] text-white font-bold flex items-center gap-2 hover:brightness-110 transition disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                {submitting ? "Sending..." : "Send Query to Super Admin"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
