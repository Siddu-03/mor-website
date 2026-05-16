"use client";
import Link from "next/link";
import ThreatBadge from "../ui/ThreatBadge";
import RedactedText from "../ui/RedactedText";

export interface IncidentSummary {
  id: string;
  title: string;
  location: string;
  region: string;
  date: string;
  status: "Unresolved" | "Active" | "Closed" | "Corrupted" | "Pending";
  threatLevel: "CRITICAL" | "HIGH" | "MODERATE" | "LOW" | "UNKNOWN" | "REDACTED";
  tags: string[];
  excerpt: string;
  redacted?: boolean;
}

export default function ArchiveCard({ incident }: { incident: IncidentSummary }) {
  if (incident.redacted) {
    return (
      <div style={{ background: "rgba(5,5,5,0.5)", border: "1px solid #111", padding: 20, opacity: 0.35, cursor: "default" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <span style={{ fontSize: 9, fontFamily: "var(--font-alt)", color: "#1a1a1a" }}>MOR-██-████-███</span>
          <ThreatBadge level="REDACTED" />
        </div>
        <div style={{ fontSize: 14, color: "#222", fontFamily: "var(--font-alt)", marginBottom: 8 }}>████████████████████</div>
        <div style={{ fontSize: 10, color: "#1a1a1a" }}>ACCESS DENIED — CLEARANCE LEVEL 5 REQUIRED</div>
      </div>
    );
  }

  const statusColors: Record<string, string> = {
    Unresolved: "#6b0000", Active: "#6b5500", Closed: "#1a3a1a", Corrupted: "#3a0000", Pending: "#444"
  };

  return (
    <Link href={`/archives/${incident.id}`} style={{ textDecoration: "none" }}>
      <div className="archive-card" style={{ padding: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <span style={{ fontSize: 9, fontFamily: "var(--font-alt)", color: "#333", letterSpacing: "0.12em" }}>{incident.id}</span>
          <ThreatBadge level={incident.threatLevel} />
        </div>
        <div style={{ fontSize: 14, color: "#b0b0b0", fontFamily: "var(--font-alt)", marginBottom: 8, lineHeight: 1.3 }}>
          {incident.title}
        </div>
        <div style={{ fontSize: 10, color: "#2a2a2a", marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 8, color: "#2a2a2a" }}>◉</span>
          {incident.location}
        </div>
        <div style={{ fontSize: 11, color: "#3a3a3a", lineHeight: 1.6, marginBottom: 12 }}>
          {incident.excerpt}
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
          {incident.tags.map(tag => (
            <span key={tag} style={{ fontSize: 9, padding: "2px 6px", background: "#0d0d0d", border: "1px solid #1a1a1a", color: "#333", letterSpacing: "0.08em" }}>
              {tag}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span className="status-dot" style={{ background: statusColors[incident.status] || "#444" }} />
          <span style={{ fontSize: 9, color: statusColors[incident.status] || "#444", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            {incident.status}
          </span>
          <span style={{ marginLeft: "auto", fontSize: 9, color: "#222" }}>{incident.date}</span>
        </div>
      </div>
    </Link>
  );
}
