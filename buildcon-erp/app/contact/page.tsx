"use client";
import React, { useEffect, useState } from "react";
import {
  Building2, Mail, Globe, MapPin, Clock, Send, CheckCircle2, AlertCircle, QrCode, ExternalLink
} from "lucide-react";
import PublicNavbar from "@/components/PublicNavbar";

export default function ContactPage() {
  const [theme, setTheme] = useState("dark");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [subject, setSubject] = useState("ERP Demo & Custom Package Inquiry");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("buildcon_theme") || "dark";
      setTheme(saved);
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    if (typeof window !== "undefined") {
      localStorage.setItem("buildcon_theme", next);
      document.documentElement.classList.toggle("light-theme", next === "light");
      document.body.classList.toggle("light-theme", next === "light");
    }
  };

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
    <main className={`min-h-screen font-sans transition-colors duration-300 ${isLight ? "light-theme bg-slate-50 text-black" : "bg-[#070b13] text-white"}`}>
      <PublicNavbar theme={theme} onToggleTheme={toggleTheme} />

      {/* Page Header */}
      <section className="max-w-6xl mx-auto px-6 pt-14 pb-8 public-fade-up">
        <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-cyan-400 mb-2">
          Direct To Super Admin
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-3">
          Contact Zenelait Infotech
        </h1>
        <p className={`text-sm max-w-2xl ${isLight ? "text-slate-700" : "text-slate-300"}`}>
          Reach out for customizable organization packages, enterprise onboarding, or technical inquiries. Your message goes directly to our Super Admin console.
        </p>
      </section>

      {/* Content Grid */}
      <section className="max-w-6xl mx-auto px-6 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-8 public-fade-up-1">
        {/* Company Details */}
        <div className={`lg:col-span-5 p-6 rounded-2xl border space-y-5 h-fit public-smooth-card ${isLight ? "bg-white border-slate-200 shadow-sm" : "bg-[#0d1424] border-white/10"}`}>
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#FF2E93] uppercase tracking-wider mb-1">
              <Building2 className="h-4 w-4" /> Company Details
            </div>
            <h2 className="text-lg font-extrabold">Zenelait Infotech Private Limited</h2>
            <p className={`text-xs mt-1 leading-relaxed ${isLight ? "text-slate-600" : "text-slate-400"}`}>
              Enterprise Construction ERP, AI Engineering Suites &amp; Multi-Tenant Cloud Solutions.
            </p>
          </div>

          <div className="space-y-4 text-xs pt-3 border-t border-white/10">
            <div className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold">Headquarters</div>
                <div className={isLight ? "text-slate-600" : "text-slate-400"}>Chennai, Tamil Nadu, India</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="h-4 w-4 text-[#FF2E93] shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold">Email</div>
                <a href="mailto:info@zenelaitinfotech.com" className="text-cyan-400 hover:underline">
                  info@zenelaitinfotech.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Globe className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold">Website</div>
                <a href="https://zenelaitinfotech.com/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                  zenelaitinfotech.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold">Support Hours</div>
                <div className={isLight ? "text-slate-600" : "text-slate-400"}>Mon – Sat • 9:30 AM – 6:30 PM IST (24×7 Enterprise SLA)</div>
              </div>
            </div>

            {/* Google Scan QR Code */}
            <div className={`pt-4 mt-2 border-t ${isLight ? "border-slate-200" : "border-white/10"}`}>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3">
                <QrCode className="h-4 w-4" /> Google Scan QR Code
              </div>
              <a
                href="https://zenelaitinfotech.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center gap-4 p-3.5 rounded-xl border transition-all duration-300 ${
                  isLight
                    ? "bg-slate-50 border-slate-200 hover:border-cyan-500/60"
                    : "bg-[#080d18] border-white/10 hover:border-cyan-500/50"
                }`}
              >
                <div className="bg-white p-2 rounded-lg shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-105">
                  <img
                    src="/zenelait-qr.png"
                    alt="Scan QR code to open zenelaitinfotech.com"
                    className="h-24 w-24 object-contain"
                  />
                </div>
                <div className="space-y-1">
                  <div className="font-bold text-xs">Scan with Google Lens / Camera</div>
                  <p className={`text-[11px] leading-relaxed ${isLight ? "text-slate-600" : "text-slate-400"}`}>
                    Point your mobile camera or Google Scan to open our official website directly.
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FF2E93] group-hover:underline">
                    https://zenelaitinfotech.com/ <ExternalLink className="h-3 w-3" />
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Contact Inquiry Form */}
        <form
          onSubmit={handleSubmit}
          className={`lg:col-span-7 p-6 rounded-2xl border space-y-4 text-xs ${isLight ? "bg-white border-slate-200 shadow-sm" : "bg-[#0d1424] border-white/10"}`}
        >
          <h2 className="text-base font-bold">Send a Query to Super Admin</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your projects, team size, or customizable ERP requirements..."
              className={`w-full rounded-xl border px-3 py-2.5 outline-none focus:border-cyan-500 resize-none ${isLight ? "bg-white border-slate-300 text-black" : "bg-[#080d18] border-slate-800 text-white"}`}
            />
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF2E93] to-[#FF4E6B] text-white font-bold flex items-center gap-2 hover:brightness-110 transition disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {submitting ? "Sending..." : "Send Query to Super Admin"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
