"use client";
import React, { useEffect, useState } from "react";
import { Building2 } from "lucide-react";

interface OrganizationLogoProps {
  orgId?: number | null;
  sizeClass?: string;
  iconClass?: string;
  roundedClass?: string;
}

const orgLogoCache = new Map<number, { url: string | null; ts: number }>();
const orgNameCache = new Map<number, string | null>();
const orgLogoInflight = new Map<number, Promise<string | null>>();
const CACHE_TTL_MS = 30_000;

function getStoredLogo(orgId: number): string | null {
  if (typeof window === "undefined") return null;
  try {
    const val = localStorage.getItem(`buildcon_org_logo_${orgId}`);
    return val && val.trim() ? val.trim() : null;
  } catch {
    return null;
  }
}

function setStoredLogo(orgId: number, logoUrl: string | null) {
  if (typeof window === "undefined") return;
  try {
    if (logoUrl && logoUrl.trim()) {
      localStorage.setItem(`buildcon_org_logo_${orgId}`, logoUrl.trim());
    } else {
      localStorage.removeItem(`buildcon_org_logo_${orgId}`);
    }
  } catch {}
}

export function updateOrgLogoCache(orgId: number, logoUrl: string | null) {
  const cleaned = logoUrl && logoUrl.trim() ? logoUrl.trim() : null;
  orgLogoCache.set(orgId, { url: cleaned, ts: Date.now() });
  setStoredLogo(orgId, cleaned);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("org-logo-updated", { detail: { orgId, logoUrl: cleaned } }));
  }
}

async function fetchOrgLogo(orgId: number, force = false): Promise<string | null> {
  const cached = orgLogoCache.get(orgId);
  if (!force && cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return cached.url;
  }
  const existing = orgLogoInflight.get(orgId);
  if (existing) return existing;

  const p = (async () => {
    try {
      const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
      const headers: Record<string, string> = {};
      if (token) headers["Authorization"] = `Bearer ${token}`;
      const res = await fetch(`http://localhost:8081/api/organizations/${orgId}`, {
        headers,
        cache: "no-store",
      });
      if (!res.ok) {
        // Do NOT overwrite valid cached/stored logo with null on transient HTTP errors
        return cached?.url ?? getStoredLogo(orgId);
      }
      const data = await res.json();
      const url = typeof data?.logoUrl === "string" && data.logoUrl.trim() ? data.logoUrl.trim() : null;
      const name = typeof data?.name === "string" && data.name.trim() ? data.name.trim() : null;
      orgLogoCache.set(orgId, { url, ts: Date.now() });
      setStoredLogo(orgId, url);
      orgNameCache.set(orgId, name);
      return url;
    } catch {
      return cached?.url ?? getStoredLogo(orgId);
    } finally {
      orgLogoInflight.delete(orgId);
    }
  })();

  orgLogoInflight.set(orgId, p);
  return p;
}

function resolveOrgId(explicitOrgId?: number | null): number | null {
  if (explicitOrgId && !Number.isNaN(Number(explicitOrgId))) return Number(explicitOrgId);
  if (typeof window === "undefined") return null;

  const isAuthRoute =
    window.location.pathname === "/signup" ||
    window.location.pathname.startsWith("/login");

  const selectedRaw = localStorage.getItem("selected_login_org_id");
  const selectedId = selectedRaw && !Number.isNaN(Number(selectedRaw)) && Number(selectedRaw) > 0
    ? Number(selectedRaw)
    : null;

  if (isAuthRoute && selectedId) {
    return selectedId;
  }

  try {
    const sessRaw = localStorage.getItem("buildcon_session");
    if (sessRaw) {
      const sess = JSON.parse(sessRaw);
      if (sess?.organizationId) return Number(sess.organizationId);
    }
  } catch {}

  return selectedId;
}

export function OrganizationName({ orgId, fallback = "BuildWell" }: { orgId?: number | null; fallback?: string }) {
  const [name, setName] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const targetId = resolveOrgId(orgId);
    if (!targetId) return;
    if (orgNameCache.has(targetId)) {
      setName(orgNameCache.get(targetId) ?? null);
      return;
    }
    fetchOrgLogo(targetId).then(() => {
      if (active) {
        setName(orgNameCache.get(targetId) ?? null);
      }
    });
    return () => {
      active = false;
    };
  }, [orgId]);

  return <>{name || fallback}</>;
}

export default function OrganizationLogo({
  orgId,
  sizeClass = "h-9 w-9",
  iconClass = "h-5 w-5 text-slate-950 font-bold",
  roundedClass = "rounded-lg",
}: OrganizationLogoProps) {
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    let active = true;
    const syncLogo = () => {
      const targetId = resolveOrgId(orgId);
      if (!targetId) {
        setLogoUrl(null);
        return;
      }
      const warm = orgLogoCache.get(targetId)?.url ?? getStoredLogo(targetId);
      if (warm && active) {
        setImgError(false);
        setLogoUrl(warm);
      }
      fetchOrgLogo(targetId).then((url) => {
        if (active) {
          setImgError(false);
          setLogoUrl(url);
        }
      });
    };

    syncLogo();

    const onLogoUpdated = (e: Event) => {
      const targetId = resolveOrgId(orgId);
      const detail = (e as CustomEvent<{ orgId: number; logoUrl: string | null }>).detail;
      if (detail && detail.orgId === targetId) {
        setImgError(false);
        setLogoUrl(detail.logoUrl);
      }
    };
    const onOrgChanged = () => syncLogo();

    window.addEventListener("org-logo-updated", onLogoUpdated);
    window.addEventListener("buildcon-org-state-changed", onOrgChanged);
    window.addEventListener("storage", onOrgChanged);
    return () => {
      active = false;
      window.removeEventListener("org-logo-updated", onLogoUpdated);
      window.removeEventListener("buildcon-org-state-changed", onOrgChanged);
      window.removeEventListener("storage", onOrgChanged);
    };
  }, [orgId]);

  if (logoUrl && !imgError) {
    return (
      <img
        src={logoUrl}
        alt="Organization logo"
        onError={() => setImgError(true)}
        className={`${sizeClass} ${roundedClass} object-cover border border-white/10 shadow-md shrink-0 bg-slate-900`}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} ${roundedClass} bg-gradient-to-br from-amber-400 to-orange-500 grid place-items-center shadow-lg shadow-orange-500/20 shrink-0`}
    >
      <Building2 className={iconClass} />
    </div>
  );
}
