"use client";

const RECOVERY_QUEUE = [
  { id: "MOR-UP-1992-011", title: "Benares Manuscript", integrity: 41, status: "In Progress" },
  { id: "MOR-RJ-1971-003", title: "Jaisalmer Survey — Pre-Independence", integrity: 12, status: "Critical" },
  { id: "MOR-AS-1984-017", title: "Assam Field Report — Redacted", integrity: 29, status: "Queued" },
  { id: "MOR-MH-1978-001", title: "Founding Archive — Partial", integrity: 67, status: "Complete" },
];

export default function ArchiveRecoveryPage() {
  return (
    <div style={{ padding: "36px 32px", maxWidth: 900 }}>
      <div style={{ fontSize: 9, color: "#8b0000", letterSpacing: "0.2em", marginBottom: 10 }}>MOR DIVISION — ARB</div>
      <h1 style={{ fontFamily: "var(--font-alt)", fontSize: 22, fontWeight: 700, color: "#c8c8c8", marginBottom: 10 }}>
        ARCHIVE RECOVERY BUREAU
      </h1>
      <p style={{ fontSize: 11, color: "#3d3d3d", lineHeight: 1.8, maxWidth: 620, marginBottom: 28 }}>
        Recovers and decrypts corrupted or destroyed historical records. Cross-references pre-independence anomaly reports with modern case files. Current archive integrity stands at 67% — restoration is ongoing.
      </p>

      <div style={{ fontSize: 9, letterSpacing: "0.2em", color: "#444", marginBottom: 12, borderBottom: "1px solid #111", paddingBottom: 8 }}>▶ ACTIVE RECOVERY QUEUE</div>

      <div style={{ display: "flex", flexDirection: "column", gap: 1, background: "#0d0d0d", border: "1px solid #111" }}>
        {RECOVERY_QUEUE.map(r => (
          <div key={r.id} style={{ background: "#050505", padding: "14px 18px", borderBottom: "1px solid #0a0a0a" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 8 }}>
              <span style={{ fontSize: 9, fontFamily: "var(--font-alt)", color: "#2a2a2a", minWidth: 130 }}>{r.id}</span>
              <span style={{ fontSize: 12, color: "#666", flex: 1 }}>{r.title}</span>
              <span style={{ fontSize: 9, color: r.status === "Critical" ? "#8b0000" : r.status === "Complete" ? "#1a3a1a" : "#444", letterSpacing: "0.1em" }}>{r.status.toUpperCase()}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 9, color: "#1a1a1a", minWidth: 80 }}>INTEGRITY {r.integrity}%</span>
              <div style={{ flex: 1, height: 2, background: "#111" }}>
                <div style={{ height: "100%", width: r.integrity + "%", background: r.integrity < 30 ? "#4a0000" : r.integrity > 60 ? "#1a3a1a" : "#3a3a00" }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
