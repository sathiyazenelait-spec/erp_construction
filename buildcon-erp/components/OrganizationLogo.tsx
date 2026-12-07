"use client";
import React, { useEffect, useState } from "react";
import { Building2 } from "lucide-react";

interface OrganizationLogoProps {
  orgId?: number | null;
  sizeClass?: string;
  iconClass?: string;
  roundedClass?: string;
}

const orgLogoCache = new Map<number, string | null>();
const orgNameCache = new Map<number, string | null>();
const orgLogoInflight = new Map<number, Promise<string | null>>();

export function updateOrgLogoCache(orgId: number, logoUrl: string | null) {
  const cleaned = logoUrl && logoUrl.trim() ? logoUrl.trim() : null;
  orgLogoCache.set(orgId, cleaned);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("org-logo-updated", { detail: { orgId, logoUrl: cleaned } }));
  }
}

async function fetchOrgLogo(orgId: number): Promise<string | null> {
  if (orgLogoCache.has(orgId)) {
    return orgLogoCache.get(orgId) ?? null;
  }
  const existing = orgLogoInflight.get(orgId);
  if (existing) return existing;

  const p = (async () => {
    try {
      const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
      const headers: Record<string, string> = {};
      if (token) headers["Authorization"] = `Bearer ${token}`;
      const res = await fetch(`http://localhost:8081/api/organizations/${orgId}`, { headers });
      if (!res.ok) {
        orgLogoCache.set(orgId, null);
        return null;
      }
      const data = await res.json();
      const url = typeof data?.logoUrl === "string" && data.logoUrl.trim() ? data.logoUrl.trim() : null;
      const name = typeof data?.name === "string" && data.name.trim() ? data.name.trim() : null;
      orgLogoCache.set(orgId, url);
      orgNameCache.set(orgId, name);
      return url;
    } catch {
      return null;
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

  try {
    const sessRaw = localStorage.getItem("buildcon_session");
    if (sessRaw) {
      const sess = JSON.parse(sessRaw);
      if (sess?.organizationId) return Number(sess.organizationId);
    }
  } catch {}

  const selectedRaw = localStorage.getItem("selected_login_org_id");
  if (selectedRaw && !Number.isNaN(Number(selectedRaw))) return Number(selectedRaw);

  return null;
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
    const targetId = resolveOrgId(orgId);
    if (!targetId) {
      setLogoUrl(null);
      return;
    }
    fetchOrgLogo(targetId).then((url) => {
      if (active) {
        setImgError(false);
        setLogoUrl(url);
      }
    });

    const onLogoUpdated = (e: Event) => {
      const detail = (e as CustomEvent<{ orgId: number; logoUrl: string | null }>).detail;
      if (detail && detail.orgId === targetId) {
        setImgError(false);
        setLogoUrl(detail.logoUrl);
      }
    };
    window.addEventListener("org-logo-updated", onLogoUpdated);
    return () => {
      active = false;
      window.removeEventListener("org-logo-updated", onLogoUpdated);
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
