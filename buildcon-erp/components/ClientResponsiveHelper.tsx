"use client";
import React, { useEffect, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { usePathname } from "next/navigation";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function ClientResponsiveHelper() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasSidebar, setHasSidebar] = useState(false);
  const pathname = usePathname();
  const [theme, setTheme] = useState("dark");

  // Close sidebar automatically on route transitions & detect whether page has a sidebar
  useEffect(() => {
    setIsOpen(false);
    const checkSidebar = () => {
      const found = document.querySelectorAll("aside").length > 0;
      setHasSidebar(found);
      document.body.classList.toggle("has-mobile-sidebar", found);
    };
    checkSidebar();
    const obs = new MutationObserver(checkSidebar);
    obs.observe(document.body, { childList: true, subtree: true });
    return () => {
      obs.disconnect();
      document.body.classList.remove("has-mobile-sidebar");
    };
  }, [pathname]);

  // Close mobile sidebar on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  // Sync state to actual sidebar components (aside tags) on the page
  useEffect(() => {
    const asides = document.querySelectorAll("aside");
    asides.forEach((aside) => {
      if (isOpen) {
        aside.classList.add("mobile-open");
      } else {
        aside.classList.remove("mobile-open");
      }
    });

    // Manage backdrop overlay element
    let backdrop = document.getElementById("mobile-sidebar-backdrop");
    if (isOpen) {
      if (!backdrop) {
        backdrop = document.createElement("div");
        backdrop.id = "mobile-sidebar-backdrop";
        backdrop.className = "sidebar-backdrop";
        backdrop.addEventListener("click", () => setIsOpen(false));
        document.body.appendChild(backdrop);
      }
    } else {
      if (backdrop) {
        backdrop.remove();
      }
    }

    // Clean up backdrop on unmount
    return () => {
      const existingBackdrop = document.getElementById("mobile-sidebar-backdrop");
      if (existingBackdrop) {
        existingBackdrop.remove();
      }
    };
  }, [isOpen]);

  // Global theme syncing
  useEffect(() => {
    const syncTheme = () => {
      const savedTheme = localStorage.getItem("buildcon_theme") || "dark";
      setTheme(savedTheme);
      if (savedTheme === "light") {
        document.documentElement.classList.add("light-theme");
        document.body.classList.add("light-theme");
      } else {
        document.documentElement.classList.remove("light-theme");
        document.body.classList.remove("light-theme");
      }
    };
    syncTheme();
    window.addEventListener("storage", syncTheme);
    const classObs = new MutationObserver(() => {
      const isLight = document.body.classList.contains("light-theme");
      setTheme((prev) => (prev === (isLight ? "light" : "dark") ? prev : isLight ? "light" : "dark"));
    });
    classObs.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => {
      window.removeEventListener("storage", syncTheme);
      classObs.disconnect();
    };
  }, []);

  // Global runtime light-theme contrast guard:
  // - Dark background + dark text -> light text (#f8fafc)
  // - Light background + light text -> dark text (#0f172a)
  useEffect(() => {
    const parseRgb = (str: string): [number, number, number, number] | null => {
      const m = str.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/i);
      if (!m) return null;
      return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] !== undefined ? Number(m[4]) : 1];
    };

    const getLuminance = (r: number, g: number, b: number) =>
      (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

    const getEffectiveBgLuminance = (el: HTMLElement): number => {
      let cur: HTMLElement | null = el;
      while (cur && cur !== document.documentElement) {
        const style = window.getComputedStyle(cur);
        const bg = parseRgb(style.backgroundColor);
        if (bg && bg[3] >= 0.35) {
          return getLuminance(bg[0], bg[1], bg[2]);
        }
        if (style.backgroundImage && style.backgroundImage !== "none" && style.backgroundImage.includes("gradient")) {
          const gradMatch = style.backgroundImage.match(/rgba?\([^)]+\)/gi);
          if (gradMatch && gradMatch.length > 0) {
            let sum = 0;
            let cnt = 0;
            for (const g of gradMatch) {
              const c = parseRgb(g);
              if (c && c[3] >= 0.3) {
                sum += getLuminance(c[0], c[1], c[2]);
                cnt++;
              }
            }
            if (cnt > 0) return sum / cnt;
          }
        }
        cur = cur.parentElement;
      }
      return 1; // default white page background in light theme
    };

    const clearContrastFixes = () => {
      document.querySelectorAll<HTMLElement>("[data-light-contrast-fixed]").forEach((el) => {
        el.style.removeProperty("color");
        el.removeAttribute("data-light-contrast-fixed");
      });
    };

    const applyContrastFixes = () => {
      if (!document.body.classList.contains("light-theme")) {
        clearContrastFixes();
        return;
      }

      const skipTags = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "PATH", "CIRCLE", "RECT", "LINE", "POLYGON", "POLYLINE", "IMG", "CANVAS", "VIDEO"]);
      const all = document.body.querySelectorAll<HTMLElement>("*");

      all.forEach((el) => {
        const tag = el.tagName.toUpperCase();
        if (skipTags.has(tag)) return;
        const isIconSvg = tag === "SVG" && !el.classList.contains("recharts-surface") && !el.closest(".recharts-wrapper");
        if (!isIconSvg && el.closest("svg")) return;

        const isFormControl = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "OPTION";
        const hasDirectText = Array.from(el.childNodes).some(
          (n) => n.nodeType === Node.TEXT_NODE && Boolean(n.textContent && n.textContent.trim().length > 0)
        );
        if (!hasDirectText && !isFormControl && !isIconSvg) return;

        // Clear our own previous override before measuring natural CSS contrast
        if (el.hasAttribute("data-light-contrast-fixed")) {
          el.style.removeProperty("color");
          el.removeAttribute("data-light-contrast-fixed");
        }

        const cs = window.getComputedStyle(el);
        const fg = parseRgb(cs.color);
        if (!fg || fg[3] < 0.2) return;

        const textLum = getLuminance(fg[0], fg[1], fg[2]);
        const bgLum = getEffectiveBgLuminance(el);

        if (bgLum < 0.22 && textLum < 0.45) {
          el.style.setProperty("color", "#f8fafc", "important");
          el.setAttribute("data-light-contrast-fixed", "light");
        } else if (bgLum > 0.72 && textLum > 0.72) {
          el.style.setProperty("color", "#0f172a", "important");
          el.setAttribute("data-light-contrast-fixed", "dark");
        }
      });
    };

    let rafId = 0;
    const scheduleFix = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        applyContrastFixes();
      });
    };

    scheduleFix();
    const t1 = window.setTimeout(scheduleFix, 150);
    const t2 = window.setTimeout(scheduleFix, 650);

    const domObs = new MutationObserver(scheduleFix);
    domObs.observe(document.body, { childList: true, subtree: true });

    document.body.addEventListener("mouseover", scheduleFix, { passive: true });
    document.body.addEventListener("mouseout", scheduleFix, { passive: true });
    document.body.addEventListener("focusin", scheduleFix, { passive: true });
    document.body.addEventListener("focusout", scheduleFix, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      domObs.disconnect();
      document.body.removeEventListener("mouseover", scheduleFix);
      document.body.removeEventListener("mouseout", scheduleFix);
      document.body.removeEventListener("focusin", scheduleFix);
      document.body.removeEventListener("focusout", scheduleFix);
    };
  }, [theme, pathname]);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    if (typeof window !== "undefined") {
      localStorage.setItem("buildcon_theme", nextTheme);
      if (nextTheme === "light") {
        document.documentElement.classList.add("light-theme");
        document.body.classList.add("light-theme");
      } else {
        document.documentElement.classList.remove("light-theme");
        document.body.classList.remove("light-theme");
      }
    }
  };

  // Don't show the floating menu button or theme toggle on public landing/auth pages
  const isAuthPage =
    pathname === "/" ||
    pathname.startsWith("/login") ||
    pathname === "/signup";

  if (isAuthPage) return null;

  return (
    <>
      {/* Top-Left Mobile & Tablet Drawer Toggle Button (only when page has a sidebar) */}
      {hasSidebar && (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="mobile-toggle-btn lg:hidden"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          <span>{isOpen ? "Close" : "Menu"}</span>
        </button>
      )}

      <div className="fixed bottom-4 right-4 md:bottom-6 md:right-8 z-[70] flex flex-col items-end gap-2.5">
        {/* Dashboard Language Setting Menu (English / Tamil) */}
        <LanguageSwitcher variant="floating" />

        {/* Floating Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="h-[52px] w-[52px] rounded-full bg-slate-900 border border-white/10 text-slate-300 hover:text-white hover:bg-slate-800 shadow-xl shadow-black/40 flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95"
          title={theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme"}
        >
          {theme === "dark" ? (
            <Sun className="h-5 w-5 text-yellow-400" />
          ) : (
            <Moon className="h-5 w-5 text-[#FF2E93]" />
          )}
        </button>
      </div>
    </>
  );
}
