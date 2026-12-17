"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/admin", label: "Vue d'ensemble" },
  { href: "/admin/visites", label: "Visites du site" },
  { href: "/admin/adlab", label: "Ad Lab" },
  { href: "/admin/formation", label: "Formation" },
  { href: "/admin/monsite", label: "Mon site" },
  { href: "/admin/accueil", label: "Page d'accueil" },
];

export function AdminTabs() {
  const pathname = usePathname();

  return (
    <div style={{ display: "flex", gap: 4, padding: "0 28px", borderBottom: "1px solid var(--g-border)", overflowX: "auto" }}>
      {TABS.map((tab) => {
        const active = pathname === tab.href || (tab.href !== "/admin" && pathname.startsWith(`${tab.href}/`));
        return (
          <Link
            key={tab.href}
            href={tab.href}
            style={{
              padding: "10px 14px",
              fontSize: "0.85rem",
              fontWeight: 600,
              whiteSpace: "nowrap",
              color: active ? "var(--g-blue)" : "var(--g-muted)",
              borderBottom: active ? "2px solid var(--g-blue)" : "2px solid transparent",
            }}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
