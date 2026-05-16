"use client";

const STATIONS = [
  { id: "STA-01", location: "Mumbai — Colaba",        freq: "540 kHz",  status: "anomaly",  last: "2024.10.03" },
  { id: "STA-07", location: "Jaisalmer — Outer Perimeter", freq: "Multiple", status: "active", last: "2024.10.14" },
  { id: "STA-12", location: "Alappuzha — Coastal",    freq: "18.98 Hz", status: "anomaly",  last: "2024.10.14" },
  { id: "STA-15", location: "Spiti Valley — High Alt",freq: "Unknown",  status: "active",   last: "2024.01.09" },
  { id: "STA-19", location: "Sundarbans — Delta Node",freq: "Passive",  status: "offline",  last: "2023.11.22" },
  { id: "STA-24", location: "Kaziranga — Buffer",     freq: "Passive",  status: "active",   last: "2023.08.15" },
];

const statusColor: Record<string, string> = { anomaly: "#8b0000", active: "#1a3a1a", offline: "#222" };
const statusLabel: Record<string, string> = { anomaly: "ANOMALY DETECTED", active: "MONITORING", offline: "OFFLINE" };

export default function SignalsPage() {
  return (
    <div style={{ padding: "36px 32px", maxWidth: 900 }}>
      <div style={{ fontSize: 9, color: "#8b0000", letterSpacing: "0.2em", marginBottom: 10 }}>MOR DIVISION — SMU</div>
      <h1 style={{ fontFamily: "var(--font-alt)", fontSize: 22, fontWeight: 700, color: "#c8c8c8", marginBottom: 10 }}>
        SIGNAL MONITORING UNIT
      </h1>
      <p style={{ fontSize: 11, color: "#3d3d3d", lineHeight: 1.8, maxWidth: 620, marginBottom: 28 }}>
        Monitors anomalous radio frequencies, electromagnetic interference, and unexplained transmission events. Operates 24 passive listening stations across the subcontinent. Two stations currently reporting anomalous activity.
      </p>

      <div style={{ fontSize: 9, letterSpacing: "0.2em", color: "#444", marginBottom: 12, borderBottom: "1px solid #111", paddingBottom: 8 }}>▶ LISTENING STATION NETWORK — LIVE STATUS</div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 1, background: "#0d0d0d", border: "1px solid #111", marginBottom: 24 }}>
        {STATIONS.map(s => (
          <div key={s.id} style={{ background: "#050505", padding: "16px 18px", borderBottom: "1px solid #0d0d0d", position: "relative" }}>
            <div style={{ position: "absolute", top: 0, left: 0, bottom: 0, width: 2, background: statusColor[s.status] }} />
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontSize: 9, fontFamily: "var(--font-alt)", color: "#2a2a2a" }}>{s.id}</span>
              <span style={{ fontSize: 9, color: statusColor[s.status], letterSpacing: "0.1em" }}>{statusLabel[s.status]}</span>
            </div>
            <div style={{ fontSize: 12, color: "#777", marginBottom: 6 }}>{s.location}</div>
            <div style={{ fontSize: 10, color: "#2a2a2a" }}>Monitoring: <span style={{ color: "#444" }}>{s.freq}</span></div>
            <div style={{ fontSize: 9, color: "#1a1a1a", marginTop: 4 }}>Last event: {s.last}</div>
          </div>
        ))}
      </div>

      <div style={{ background: "#090909", border: "1px solid #1a0000", borderLeft: "3px solid #8b0000", padding: "14px 18px", fontSize: 11, color: "#444", lineHeight: 1.8 }}>
        ⚠ STATIONS STA-01 AND STA-12 REPORTING ANOMALOUS READINGS. Field operatives dispatched. Do not attempt independent contact with these frequencies.
      </div>
    </div>
  );
}
