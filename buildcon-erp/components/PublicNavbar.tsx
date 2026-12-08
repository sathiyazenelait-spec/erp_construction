"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon, Menu, X } from "lucide-react";
import ZenelaitHoverLogo from "@/components/ZenelaitHoverLogo";

interface PublicNavbarProps {
  theme: string;
  onToggleTheme: () => void;
}

const PUBLIC_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Our Products" },
  { href: "/industries", label: "Industries" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function PublicNavbar({ theme, onToggleTheme }: PublicNavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isLight = theme === "light";

  return (
    <nav className={`border-b backdrop-blur-md sticky top-0 z-40 transition-all duration-300 ${isLight ? "border-slate-200 bg-white/90 text-black" : "border-white/10 bg-[#070b13]/85 text-white"}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <Link href="/" className="group/brand flex items-center gap-3">
          <ZenelaitHoverLogo
            sizeClass="h-10 w-10"
            hoverSizeClass="group-hover/brand:w-[200px] group-hover/brand:h-[50px] hover:w-[200px] hover:h-[50px]"
            className="bg-gradient-to-br from-[#FF2E93] to-[#0A2540] shadow-lg shadow-pink-500/20"
            alt="Zenelait Infotech logo"
          />
          <div className="group-hover/brand:hidden">
            <div className="font-extrabold tracking-wide text-base">Zenelait Infotech</div>
            <div className="text-[9px] text-[#FF2E93] tracking-widest uppercase font-mono font-bold">
              Private Limited Corporations
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-5">
          {PUBLIC_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs font-semibold tracking-wider uppercase transition ${
                  active
                    ? "text-[#FF2E93]"
                    : isLight
                    ? "text-slate-700 hover:text-[#FF2E93]"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun className="h-4 w-4 text-yellow-400" /> : <Moon className="h-4 w-4 text-[#FF2E93]" />}
          </button>
        </div>

        {/* Mobile Buttons */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-xl border border-white/10 bg-white/5 transition"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun className="h-4 w-4 text-yellow-400" /> : <Moon className="h-4 w-4 text-[#FF2E93]" />}
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="p-2 rounded-xl border border-white/10 bg-white/5 transition"
            aria-label="Toggle Mobile Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className={`md:hidden border-t px-6 py-4 space-y-2.5 ${isLight ? "border-slate-200 bg-white text-black" : "border-white/10 bg-[#070b13] text-white"}`}>
          {PUBLIC_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`block py-1.5 text-xs font-semibold tracking-wider uppercase ${
                pathname === item.href ? "text-[#FF2E93]" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
