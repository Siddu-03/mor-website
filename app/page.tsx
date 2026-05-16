"use client";
import { useState, useEffect } from "react";
import BootSequence from "@/components/effects/BootSequence";
import TerminalWindow from "@/components/terminal/TerminalWindow";
import ArchiveCard from "@/components/archive/ArchiveCard";
import { INCIDENTS } from "@/data/incidents";

const TERMINAL_LINES = [
  { text: "[SYS] Archive system v2.3.1", type: "default" as const },
  { text: "[SYS] Last full sync: 2024-10-31 03:17:42", type: "default" as const },
  { text: "[WARN] 3 files outside secure partition", type: "warn" as const },
  { text: "[INFO] Total documented incidents: 2,847", type: "default" as const },
  { text: "[INFO] Unresolved: 1,203 — Active: 47 — Closed: 1,597", type: "default" as const },
  { text: "[WARN] Last known operative: REDACTED — Status: missing", type: "warn" as const },
  { text: "[ERR] File MOR-MH-1998-014: access restricted", type: "error" as const },
  { text: "[INFO] Decryption keys loaded: partial", type: "default" as const },
  { text: "[SYS] You have accessed this archive without authorization.", type: "active" as const },
  { text: "[SYS] This session is being logged.", type: "active" as const },
];

const STATS = [
  { label: "Active Investigations", value: "47", sub: "↑ 3 escalated this week", alert: true, bar: 60 },
  { label: "Total Archive Entries", value: "2,847", sub: "Since 1978 — partially decrypted", alert: false },
  { label: "Missing Operatives", value: "11", sub: "Last contact: ██/10/2024", alert: true, altColor: "#6b0000" },
  { label: "Archive Integrity", value: "67%", sub: "14 files flagged corrupted", alert: false, bar: 67, barColor: "#4a4a00" },
];

const REGIONS = [
  { name: "Maharashtra", count: 412, pct: 80, active: true },
  { name: "Rajasthan", count: 287, pct: 55, active: true },
  { name: "West Bengal", count: 334, pct: 65, active: true },
  { name: "Kerala", count: 219, pct: 42, active: true },
  { name: "Uttar Pradesh", count: 198, pct: 38 },
  { name: "Tamil Nadu", count: 176, pct: 34 },
  { name: "Assam", count: 241, pct: 47, active: true },
  { name: "Gujarat", count: 143, pct: 28 },
  { name: "Himachal Pradesh", count: 167, pct: 32 },
  { name: "Odisha", count: 129, pct: 25 },
  { name: "Classified", count: null, pct: 100, redacted: true },
];

export default function HomePage() {
  const [booted, setBooted] = useState(false);

  return (
    <>
      {!booted && <BootSequence onComplete={() => setBooted(true)} />}
      <div style={{ opacity: booted ? 1 : 0, transition: "opacity 0.6s" }}>

        {/* Hero */}
        <section style={{ padding: "72px 32px 56px", borderBottom: "1px solid #1a1a1a", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 20% 50%,rgba(80,0,0,0.07) 0%,transparent 60%),radial-gradient(ellipse at 80% 20%,rgba(0,40,30,0.03) 0%,transparent 50%)", pointerEvents: "none" }} />

          <div style={{ fontSize: 10, letterSpacing: "0.25em", color: "#8b0000", marginBottom: 24, display: "flex", alignItems: "center", gap: 8, animation: "fadeUp 1s both" }}>
            <span style={{ fontSize: 7 }}>▶</span>
            RESTRICTED ARCHIVE — UNAUTHORIZED ACCESS DETECTED — PROCEEDING ANYWAY
          </div>

          <h1 style={{ fontFamily: "var(--font-alt)", fontSize: "clamp(22px,4vw,42px)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "0.02em", color: "#e8e8e8", marginBottom: 18, animation: "fadeUp 1s 0.15s both" }}>
            MINISTRY OF{" "}
            <span style={{ animation: "glitch-main 6s infinite", display: "inline-block" }}>OCCULT</span>{" "}
            RESEARCH
            <br />
            <span style={{ color: "#3a3a3a", fontSize: "0.5em", fontFamily: "var(--font-mono)", fontWeight: 300, letterSpacing: "0.1em" }}>
              DOCUMENTING THE UNEXPLAINED SINCE 1978
            </span>
          </h1>

          <div style={{ fontSize: 14, color: "#3d3d3d", letterSpacing: "0.08em", borderLeft: "2px solid #8b0000", paddingLeft: 16, marginBottom: 48, animation: "fadeUp 1s 0.3s both" }}>
            Knowledge exists only for those who seek it.
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 28, animation: "fadeUp 1s 0.5s both" }}>
            <TerminalWindow lines={TERMINAL_LINES} title="ARCH-TERMINAL / SESSION #4419" />

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {STATS.map(stat => (
                <div key={stat.label} style={{
                  background: "#111", border: `1px solid ${stat.alert ? "#1e0000" : "#1a1a1a"}`, padding: "14px 16px"
                }}>
                  <div style={{ fontSize: 9, letterSpacing: "0.2em", color: "#2d2d2d", textTransform: "uppercase", marginBottom: 6 }}>{stat.label}</div>
                  <div style={{ fontFamily: "var(--font-alt)", fontSize: 22, fontWeight: 700, color: stat.altColor || (stat.alert ? "#6b0000" : "#666") }}>{stat.value}</div>
                  <div style={{ fontSize: 10, color: "#2a2a2a", marginTop: 3 }}>{stat.sub}</div>
                  {stat.bar !== undefined && (
                    <div style={{ height: 2, background: "#111", marginTop: 10 }}>
                      <div style={{ height: "100%", width: `${stat.bar}%`, background: stat.barColor || "#8b0000" }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Transmission notice */}
        <div style={{ margin: "0 32px", borderBottom: "1px solid #1a1a1a", padding: "20px 0" }}>
          <div style={{ background: "#090909", border: "1px solid #1a0000", borderLeft: "3px solid #8b0000", padding: "16px 20px", display: "flex", gap: 16 }}>
            <span style={{ fontSize: 18, color: "#8b0000", flexShrink: 0 }}>◈</span>
            <div>
              <div style={{ fontSize: 9, color: "#8b0000", letterSpacing: "0.2em", marginBottom: 6 }}>RECOVERED TRANSMISSION — 2024.10.14 — KERALA COASTAL RELAY</div>
              <div style={{ fontSize: 11, color: "#444", lineHeight: 1.7 }}>
                Partial audio recovered from secondary relay station. Origin: <em style={{ fontStyle: "normal", color: "#666" }}>unverified</em>. The transmission contains references to a recurring symbol first documented in MOR-KL-2003-029. Three witnesses in the Alappuzha district report identical auditory phenomena — a sustained tone at <em style={{ fontStyle: "normal", color: "#666" }}>18.98 Hz</em> followed by complete silence. One witness has not been located since filing the initial report.
              </div>
              <div style={{ marginTop: 8, fontSize: 10, color: "#2a2a2a" }}>[ FULL TRANSCRIPT RESTRICTED — CLEARANCE LEVEL 3 REQUIRED ]</div>
            </div>
          </div>
        </div>

        {/* Archive grid */}
        <section style={{ padding: "40px 32px" }}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 20, borderBottom: "1px solid #111", paddingBottom: 12 }}>
            <span style={{ fontSize: 10, letterSpacing: "0.25em", color: "#555", textTransform: "uppercase" }}>Recently Recovered Incident Files</span>
            <a href="/archives" style={{ fontSize: 10, color: "#8b0000", textDecoration: "none", letterSpacing: "0.1em" }}>VIEW FULL ARCHIVE →</a>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 1, background: "#0d0d0d", border: "1px solid #111" }}>
            {INCIDENTS.slice(0, 6).map(incident => (
              <ArchiveCard key={incident.id} incident={incident} />
            ))}
          </div>
        </section>

        {/* Region map */}
        <section style={{ padding: "32px 32px 48px", borderTop: "1px solid #0d0d0d" }}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 20, borderBottom: "1px solid #111", paddingBottom: 12 }}>
            <span style={{ fontSize: 10, letterSpacing: "0.25em", color: "#555", textTransform: "uppercase" }}>Incident Distribution by Region</span>
            <a href="/archives?view=regions" style={{ fontSize: 10, color: "#8b0000", textDecoration: "none", letterSpacing: "0.1em" }}>FULL MAP VIEW →</a>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(155px,1fr))", gap: 8 }}>
            {REGIONS.map(r => (
              <div key={r.name} style={{
                background: "#111", border: `1px solid ${r.redacted ? "#2a0000" : "#1a1a1a"}`,
                padding: "12px 14px", cursor: r.redacted ? "default" : "pointer",
                transition: "border-color 0.2s",
              }}>
                <div style={{ fontSize: 11, color: r.redacted ? "#444" : "#555", marginBottom: 4 }}>{r.name}</div>
                <div style={{ fontFamily: "var(--font-alt)", fontSize: 18, fontWeight: 700, color: r.redacted ? "#2a0000" : (r.active ? "#5a0000" : "#222") }}>
                  {r.redacted ? "███" : r.count}
                </div>
                <div style={{ height: 2, background: "#111", marginTop: 8 }}>
                  <div style={{ height: "100%", width: `${r.pct}%`, background: r.redacted ? "#1a0000" : "#2a0000" }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Classified band */}
        <div style={{ background: "#070707", borderTop: "1px solid #111", borderBottom: "1px solid #111", padding: "20px 32px", textAlign: "center" }}>
          <div style={{ fontSize: 8, color: "#111", letterSpacing: "4px", marginBottom: 6 }}>{"▓".repeat(40)}</div>
          <div style={{ fontSize: 10, color: "#1a1a1a", letterSpacing: "0.3em", textTransform: "uppercase" }}>
            THIS ARCHIVE CONTAINS SENSITIVE INFORMATION — UNAUTHORIZED ACCESS IS A VIOLATION OF SECTION 12(D) — MINISTRY INTERNAL REGULATIONS 1978
          </div>
          <div style={{ fontSize: 8, color: "#111", letterSpacing: "4px", marginTop: 6 }}>{"▓".repeat(40)}</div>
        </div>

      </div>
    </>
  );
}
