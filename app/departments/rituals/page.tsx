"use client";
import Link from "next/link";

const CASES = [
  { id: "MOR-KL-2024-056", title: "The Malabar Ritual Recordings",  status: "Pending",    threat: "MODERATE" },
  { id: "MOR-TN-2022-031", title: "Thanjavur Temple Rites — Series B", status: "Closed",  threat: "LOW" },
  { id: "MOR-RJ-2019-007", title: "Thar Desert Ceremony — Unclassified", status: "Unresolved", threat: "HIGH" },
  { id: "MOR-WB-2021-049", title: "Sundarbans Offering Site — Survey", status: "Closed", threat: "MODERATE" },
];

export default function RitualsPage() {
  return (
    <div style={{ padding: "36px 32px", maxWidth: 900 }}>
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 28 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 9, color: "#8b0000", letterSpacing: "0.2em", marginBottom: 10 }}>MOR DIVISION — RAD</div>
          <h1 style={{ fontFamily: "var(--font-alt)", fontSize: 22, fontWeight: 700, color: "#c8c8c8", marginBottom: 10 }}>
            RITUAL ANALYSIS DIVISION
          </h1>
          <p style={{ fontSize: 11, color: "#3d3d3d", lineHeight: 1.8, maxWidth: 600 }}>
            Documents and classifies occult ritual practices, ceremonial anomalies, and associated physical phenomena reported across India.
            Maintains the restricted Symbol Registry — access requires Level 3 clearance or above.
          </p>
        </div>
        <div style={{ background: "#0d0d0d", border: "1px solid #1a1a1a", padding: "14px 18px", flexShrink: 0 }}>
          <div style={{ fontSize: 9, color: "#2a2a2a", letterSpacing: "0.15em", marginBottom: 8 }}>DIVISION STATUS</div>
          {[["Operatives", "8"], ["Active Cases", "23"], ["Symbol Registry Entries", "████"], ["Clearance Required", "Level 3"]].map(([k, v]) => (
            <div key={k} style={{ fontSize: 10, color: "#333", display: "flex", justifyContent: "space-between", gap: 20, marginBottom: 4 }}>
              <span style={{ color: "#222" }}>{k}</span><span>{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ fontSize: 9, letterSpacing: "0.2em", color: "#444", marginBottom: 12, borderBottom: "1px solid #111", paddingBottom: 8 }}>▶ ASSOCIATED CASE FILES</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 1, background: "#0d0d0d", border: "1px solid #111" }}>
        {CASES.map(c => (
          <Link key={c.id} href={"/archives/" + c.id} style={{ textDecoration: "none" }}>
            <div className="archive-card" style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ fontSize: 9, fontFamily: "var(--font-alt)", color: "#2a2a2a", minWidth: 130 }}>{c.id}</span>
              <span style={{ fontSize: 12, color: "#777", flex: 1 }}>{c.title}</span>
              <span style={{ fontSize: 9, color: "#444", letterSpacing: "0.1em" }}>{c.status}</span>
            </div>
          </Link>
        ))}
      </div>

      <div style={{ marginTop: 24, fontSize: 10, color: "#1a1a1a", lineHeight: 2, borderTop: "1px solid #0d0d0d", paddingTop: 16 }}>
        Symbol Registry access restricted. <Link href="/clearance" style={{ color: "#2a0000" }}>Request clearance →</Link>
      </div>
    </div>
  );
}
