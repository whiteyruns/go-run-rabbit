"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/connell-law", label: "Overview" },
  { href: "/connell-law/home", label: "Homepage" },
  { href: "/connell-law/car-accidents", label: "Car accidents" },
  { href: "/connell-law/uber-lyft", label: "Uber & Lyft" },
  { href: "/connell-law/es/uber-lyft", label: "Español" },
  { href: "/connell-law/brand", label: "Brand" },
  { href: "/connell-law#pricing", label: "Pricing" },
];

export default function PitchBar() {
  const path = usePathname();
  return (
    <nav aria-label="Proposal" style={{ position: "sticky", top: 0, zIndex: 50, background: "#111A17", color: "#C9D2CC", fontFamily: "'Instrument Sans', Arial, sans-serif", fontSize: 13 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "10px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 20px" }}>
        <span style={{ fontWeight: 600, color: "#F6F1E8", marginRight: 8 }}>Go Run Rabbit × Connell Law</span>
        {LINKS.map((l) => {
          const active = l.href === path;
          return (
            <Link key={l.href} href={l.href} aria-current={active ? "page" : undefined} style={{ color: active ? "#E07D52" : "#C9D2CC", textDecoration: "none", fontWeight: active ? 600 : 400 }}>
              {l.label}
            </Link>
          );
        })}
        <span style={{ marginLeft: "auto", color: "#A9B2AC" }}>Preview · not yet live</span>
      </div>
    </nav>
  );
}
