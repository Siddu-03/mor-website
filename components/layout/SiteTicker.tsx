"use client";

const TICKER_ITEMS = [
  "MOR-RJ-2024-091 — SIGNAL ANOMALY DETECTED — RAJASTHAN DESERT CORRIDOR — CASE ESCALATED",
  "ADVISORY: THREE FIELD OPERATIVES UNREACHABLE SINCE OCT 14 — LOCATION UNKNOWN",
  "RECOVERED TRANSMISSION — KERALA — ORIGIN UNVERIFIED — AUDIO CORRUPTED AT 38%",
  "NEW SUBMISSION — ANONYMOUS — MOR-DL-2024-112 — PRELIMINARY REVIEW PENDING",
  "ARCHIVE INTEGRITY CHECK: 14 FILES FLAGGED AS CORRUPTED — RESTORATION IN PROGRESS",
  "MOR-WB-2023-057 — REOPENED — NEW EVIDENCE RECOVERED FROM SECONDARY WITNESS",
  "SYSTEM ALERT: UNAUTHORIZED ACCESS ATTEMPT — NODE 7 — SESSION LOGGING ACTIVE",
  "MOR-KL-2024-056 — MALABAR TAPE ANALYSIS — PATTERN MATCH FOUND IN 2003 FILE",
];

export default function SiteTicker() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div style={{
      background: "#030303",
      borderBottom: "1px solid #111",
      overflow: "hidden",
      height: 24,
      display: "flex",
      alignItems: "center",
    }}>
      {/* Label */}
      <div style={{
        padding: "0 14px",
        fontSize: 9,
        color: "#8b0000",
        letterSpacing: "0.18em",
        borderRight: "1px solid #1a1a1a",
        height: "100%",
        display: "flex",
        alignItems: "center",
        flexShrink: 0,
        whiteSpace: "nowrap",
        textTransform: "uppercase",
      }}>
        ▶ LIVE FEED
      </div>

      {/* Scrolling content */}
      <div style={{ overflow: "hidden", flex: 1 }}>
        <div
          className="ticker-track"
          style={{ display: "flex", whiteSpace: "nowrap" }}
        >
          {doubled.map((item, i) => (
            <span key={i} style={{
              padding: "0 28px",
              fontSize: 9,
              color: "#333",
              letterSpacing: "0.1em",
            }}>
              {item}
              <span style={{ color: "#1a1a1a", margin: "0 6px" }}>//</span>
            </span>
          ))}
        </div>
      </div>

      {/* Right label */}
      <div style={{
        padding: "0 14px",
        fontSize: 9,
        color: "#111",
        letterSpacing: "0.15em",
        borderLeft: "1px solid #0d0d0d",
        height: "100%",
        display: "flex",
        alignItems: "center",
        flexShrink: 0,
        whiteSpace: "nowrap",
      }}>
        ENCRYPTED
      </div>
    </div>
  );
}
