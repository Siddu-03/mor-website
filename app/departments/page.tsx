"use client";
import Link from "next/link";

const DEPTS = [
  { slug: "signals", name: "Signal Intelligence Division", code: "SID", desc: "Monitors anomalous radio frequencies, interference patterns, and unexplained transmission events across the subcontinent. Operates 24 passive listening stations.", incidents: 341, operatives: 12, status: "active" },
  { slug: "rituals", name: "Ritual Documentation Bureau", code: "RDB", desc: "Documents and classifies occult ritual practices, ceremonial anomalies, and associated physical phenomena. Maintains the restricted Symbol Registry.", incidents: 487, operatives: 8, status: "active" },
  { slug: "entities", name: "Entity Classification Office", code: "ECO", desc: "Responsible for documentation and threat assessment of non-human entities encountered by field operatives and civilian witnesses.", incidents: 203, operatives: 6, status: "restricted" },
  { slug: "archive-recovery", name: "Archive Recovery Unit", code: "ARU", desc: "Recovers and decrypts corrupted historical records, cross-references anomalies with pre-independence case files, and maintains the degraded archive restoration project.", incidents: 94, operatives: 4, status: "degraded" },
];

export default function DepartmentsPage() {
  return (
    <div style={{ padding: "40px 32px" }}>
      <div style={{ fontSize: 9, letterSpacing: "0.25em", color: "#8b0000", marginBottom: 12 }}>MINISTRY OF OCCULT RESEARCH / DEPARTMENTS</div>
      <h1 style={{ fontFamily: "var(--font-alt)", fontSize: 26, fontWeight: 700, color: "#c8c8c8", marginBottom: 10 }}>MOR DIVISIONS</h1>
      <p style={{ fontSize: 11, color: "#3d3d3d", lineHeight: 1.7, marginBottom: 36 }}>The Ministry operates through four primary divisions. Interdepartmental communication is encrypted and logged.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(340px,1fr))", gap: 1, background: "#111", border: "1px solid #111" }}>
        {DEPTS.map(dept => (
          <Link key={dept.slug} href={"/departments/" + dept.slug} style={{ textDecoration: "none" }}>
            <div className="archive-card" style={{ padding: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                <span style={{ fontSize: 9, fontFamily: "var(--font-alt)", color: "#333", letterSpacing: "0.2em" }}>{dept.code}</span>
                <span style={{ fontSize: 9, padding: "2px 8px", letterSpacing: "0.1em", color: dept.status === "active" ? "#336633" : dept.status === "restricted" ? "#8b0000" : "#4a4a00", border: "1px solid #1a1a1a" }}>{dept.status.toUpperCase()}</span>
              </div>
              <div style={{ fontFamily: "var(--font-alt)", fontSize: 15, color: "#999", marginBottom: 10 }}>{dept.name}</div>
              <div style={{ fontSize: 11, color: "#3a3a3a", lineHeight: 1.7, marginBottom: 16 }}>{dept.desc}</div>
              <div style={{ display: "flex", gap: 24, fontSize: 10, color: "#2a2a2a" }}>
                <span>Cases: <span style={{ color: "#555" }}>{dept.incidents}</span></span>
                <span>Operatives: <span style={{ color: "#555" }}>{dept.operatives}</span></span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
