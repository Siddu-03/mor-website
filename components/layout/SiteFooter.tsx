"use client";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer style={{ borderTop: "1px solid #111", padding: "32px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 32, marginBottom: 32 }}>
        <div>
          <div style={{ fontSize: 9, letterSpacing: "0.2em", color: "#2a2a2a", marginBottom: 12, textTransform: "uppercase" }}>Archive Navigation</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {[["Case File Database", "/archives"], ["Recovered Media", "/media"], ["Regional Index", "/archives?view=regions"], ["Timeline View", "/archives?view=timeline"]].map(([label, href]) => (
              <Link key={href} href={href} style={{ fontSize: 11, color: "#2a2a2a", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => (e.target as HTMLElement).style.color = "#8b0000"}
                onMouseLeave={e => (e.target as HTMLElement).style.color = "#2a2a2a"}
              >{label}</Link>
            ))}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 9, letterSpacing: "0.2em", color: "#2a2a2a", marginBottom: 12, textTransform: "uppercase" }}>Operations</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {[["Submit an Incident", "/submit"], ["Request Elevated Access", "/clearance"], ["◈ Restricted Archive", "/hidden"]].map(([label, href]) => (
              <Link key={href} href={href} style={{ fontSize: 11, color: label.includes("◈") ? "#2a0000" : "#2a2a2a", textDecoration: "none", transition: "color 0.2s" }}>{label}</Link>
            ))}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 9, letterSpacing: "0.2em", color: "#2a2a2a", marginBottom: 12, textTransform: "uppercase" }}>Archive Status</div>
          <div style={{ fontSize: 11, color: "#222", lineHeight: 2.2 }}>
            <div>Node: <span style={{ color: "#333" }}>ARCHIVE-7 / MUMBAI</span></div>
            <div>Last sync: <span style={{ color: "#333" }}>2024.10.31</span></div>
            <div>Integrity: <span style={{ color: "#4a4a00" }}>67% — DEGRADED</span></div>
            <div style={{ marginTop: 12, color: "#1a1a1a", fontSize: 10 }}>You are being watched.</div>
          </div>
        </div>
      </div>
      <div style={{ borderTop: "1px solid #0d0d0d", paddingTop: 16, textAlign: "center", fontSize: 10, color: "#1a1a1a" }}>
        M.O.R. — Est. 1978 &nbsp;|&nbsp; This archive does not officially exist. &nbsp;|&nbsp;
        <span style={{ animation: "glitch-main 5s infinite", display: "inline-block" }}>knowledge exists only for those who seek it</span>
      </div>
    </footer>
  );
}
