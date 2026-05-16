"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const SEGMENT_LABELS: Record<string, string> = {
  archives:          "Archive Database",
  departments:       "Departments",
  media:             "Recovered Media",
  submit:            "Submit Incident",
  clearance:         "Clearance",
  hidden:            "Restricted Node",
  rituals:           "Ritual Analysis Division",
  signals:           "Signal Monitoring Unit",
  "archive-recovery":"Archive Recovery Bureau",
  entities:          "Entity Observation Dept.",
};

export default function ArchiveBreadcrumb() {
  const path = usePathname();
  if (path === "/") return null;

  const segments = path.split("/").filter(Boolean);

  const crumbs = [
    { label: "MOR HOME", href: "/" },
    ...segments.map((seg, i) => ({
      label: SEGMENT_LABELS[seg] || seg.toUpperCase(),
      href: "/" + segments.slice(0, i + 1).join("/"),
    })),
  ];

  return (
    <div style={{
      padding: "9px 32px",
      borderBottom: "1px solid #0d0d0d",
      background: "#080808",
      display: "flex",
      alignItems: "center",
      gap: 0,
      fontSize: 9,
      letterSpacing: "0.14em",
      flexWrap: "wrap",
    }}>
      <span style={{ color: "#2a0000", marginRight: 10, fontSize: 8 }}>PATH:</span>
      {crumbs.map((crumb, i) => (
        <span key={crumb.href} style={{ display: "flex", alignItems: "center" }}>
          {i > 0 && (
            <span style={{ color: "#1a1a1a", margin: "0 8px", fontSize: 8 }}>/</span>
          )}
          {i === crumbs.length - 1 ? (
            <span style={{ color: "#555" }}>{crumb.label}</span>
          ) : (
            <Link href={crumb.href} style={{
              color: "#2a2a2a",
              textDecoration: "none",
              transition: "color 0.15s",
            }}
            onMouseEnter={e => (e.target as HTMLElement).style.color = "#8b0000"}
            onMouseLeave={e => (e.target as HTMLElement).style.color = "#2a2a2a"}
            >
              {crumb.label}
            </Link>
          )}
        </span>
      ))}
      <span style={{ marginLeft: "auto", color: "#111", fontSize: 8 }}>SESSION #4419</span>
    </div>
  );
}
