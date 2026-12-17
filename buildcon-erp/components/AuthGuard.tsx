"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSession, homeForRole, Role } from "@/lib/auth";
import DemoTrialExpiredWall from "@/components/DemoTrialExpiredWall";

function isOrgDemoExpired(org: any): boolean {
  if (!org) return false;
  const tierStr = String(org.subscriptionTier || "").trim().toLowerCase();
  const isDemoOrTrial = tierStr === "0" || tierStr.includes("trial") || tierStr.includes("demo");
  if (!isDemoOrTrial || !org.createdAt) return false;
  const createdMs = new Date(org.createdAt).getTime();
  if (Number.isNaN(createdMs)) return false;
  return createdMs + 3 * 24 * 60 * 60 * 1000 < Date.now();
}

export default function AuthGuard({ role, children }: { role: Role; children: React.ReactNode }) {
  const router = useRouter();
  const [ok, setOk] = useState(false);
  const [trialLocked, setTrialLocked] = useState(false);

  useEffect(() => {
    const s = getSession();
    if (!s) {
      if (role === "chairman") {
        router.replace("/login/chairman");
      } else if (role === "super-admin" || role === "admin") {
        router.replace("/login/super-admin");
      } else if (["md", "project-director", "business-director", "finance-director"].includes(role)) {
        router.replace("/login/director");
      } else {
        router.replace("/login/manager");
      }
      return;
    }
    const matches = s.role === role || (role === "super-admin" && s.role === "admin");
    if (!matches) { router.replace(homeForRole(s.role)); return; }

    const isPlatformAdmin = role === "super-admin" || role === "admin";
    if (!isPlatformAdmin && s.trialExpired) {
      setTrialLocked(true);
    }

    if (!isPlatformAdmin && s.organizationId) {
      const token = typeof window !== "undefined" ? localStorage.getItem("buildcon_token") : null;
      fetch(`http://localhost:8081/api/organizations/${s.organizationId}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        cache: "no-store",
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((org) => {
          if (!org) return;
          const expired = isOrgDemoExpired(org);
          setTrialLocked(expired);
          if (typeof window !== "undefined") {
            const raw = localStorage.getItem("buildcon_session");
            if (raw) {
              try {
                const parsed = JSON.parse(raw);
                if (Boolean(parsed.trialExpired) !== expired) {
                  parsed.trialExpired = expired;
                  localStorage.setItem("buildcon_session", JSON.stringify(parsed));
                }
              } catch {}
            }
          }
        })
        .catch(() => {});
    }

    setOk(true);
  }, [role, router]);

  if (!ok) return <div className="p-10 text-slate-500 text-sm">Loading…</div>;
  if (trialLocked) {
    return (
      <DemoTrialExpiredWall
        onUnlocked={() => {
          setTrialLocked(false);
          window.location.reload();
        }}
      />
    );
  }
  return <>{children}</>;
}
