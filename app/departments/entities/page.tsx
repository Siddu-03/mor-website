"use client";
import Link from "next/link";

export default function EntitiesPage() {
  return (
    <div style={{ padding: "36px 32px", maxWidth: 800 }}>
      <div style={{ fontSize: 9, color: "#8b0000", letterSpacing: "0.2em", marginBottom: 10 }}>MOR DIVISION — EOD</div>
      <h1 style={{ fontFamily: "var(--font-alt)", fontSize: 22, fontWeight: 700, color: "#c8c8c8", marginBottom: 10 }}>
        ENTITY OBSERVATION DEPARTMENT
      </h1>
      <div style={{ background: "#090909", border: "1px solid #2a0000", padding: "20px 24px", marginBottom: 24 }}>
        <div style={{ fontSize: 10, color: "#8b0000", letterSpacing: "0.2em", marginBottom: 10 }}>ACCESS RESTRICTED — LEVEL 3 CLEARANCE REQUIRED</div>
        <div style={{ fontSize: 11, color: "#3a3a3a", lineHeight: 1.8 }}>
          The Entity Observation Department maintains classified documentation of non-human entities encountered by field operatives and civilian witnesses. Case files, photographic evidence, and behavioural analysis reports are restricted to senior archivists with Level 3 clearance or above.
          <br/><br/>
          If you have received a valid access credential through a secondary channel, proceed to the clearance terminal.
        </div>
      </div>
      <div style={{ display: "flex", gap: 12 }}>
        <Link href="/clearance" style={{ fontSize: 10, padding: "8px 18px", background: "#0a0000", border: "1px solid #8b0000", color: "#8b0000", textDecoration: "none", letterSpacing: "0.15em" }}>
          ◈ REQUEST CLEARANCE
        </Link>
        <Link href="/departments" style={{ fontSize: 10, padding: "8px 18px", background: "#090909", border: "1px solid #1a1a1a", color: "#444", textDecoration: "none", letterSpacing: "0.15em" }}>
          ← BACK TO DIVISIONS
        </Link>
      </div>
    </div>
  );
}
