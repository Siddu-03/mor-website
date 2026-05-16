"use client";
import { useState } from "react";

const MEDIA_ITEMS = [
  { id: "MED-001", type: "AUDIO", title: "Nagpur Broadcast — Cycle 1 (44:33)", case: "MOR-MH-2024-108", date: "Oct 2024", integrity: 62, restricted: false, desc: "First full recovered cycle of the anomalous 540 kHz signal. Archaic Marathi voice with embedded infrasonic component. Warning: extended listening not recommended." },
  { id: "MED-002", type: "AUDIO", title: "Kaziranga Ranger Testimony — Collective", case: "MOR-AS-2023-041", date: "Aug 2023", integrity: 89, restricted: false, desc: "Simultaneous audio testimonies from six rangers recorded independently. Identical phrasing noted at 04:17, 04:19, and 04:22." },
  { id: "MED-003", type: "IMAGE", title: "Sundarbans Survey — Cartographer's Maps (Folio 3)", case: "MOR-WB-2024-003", date: "Jan 2024", integrity: 77, restricted: false, desc: "Third folio of the cartographer's recovered maps. The unnamed settlement appears in all versions of folio 3. It does not appear in folios 1, 2, or 4." },
  { id: "MED-004", type: "SCAN", title: "Benares Manuscript — Pages 1–14", case: "MOR-UP-1992-011", date: "Recovered 2019", integrity: 41, restricted: false, desc: "Partial scan of the unidentified script manuscript. Pages 15 onward are classified. File shows metadata anomalies on pages 7 and 11." },
  { id: "MED-005", type: "SIGNAL", title: "Spiti Valley Winter Broadcast — Segment 3", case: "MOR-HP-2023-019", date: "Winter 2023", integrity: 55, restricted: false, desc: "Recorded above 4,200m altitude. Language remains unidentified after consultation with 14 linguists. Note the tonal shift at 12:03." },
  { id: "MED-006", type: "IMAGE", title: "Thanjavur Photographs — Composite Analysis", case: "MOR-TN-2024-077", date: "Jun 2024", integrity: 94, restricted: false, desc: "Composite of 47 photographs from 23 different tourists over 8 months. The figure appears in identical position in all images. Clothing analysis: consistent with 11th century CE." },
  { id: "MED-007", type: "AUDIO", title: "Malabar Tape — Minutes 1–22", case: "MOR-KL-2024-056", date: "Sep 2024", integrity: 71, restricted: false, desc: "First half of the recovered cassette tape. Ritual instrumentation consistent with Northern Kerala traditions, but includes a foreign tonal element not identified in any known practice." },
  { id: "MED-008", type: "SIGNAL", title: "[REDACTED] — Signal Capture [RESTRICTED]", case: "MOR-██-████-███", date: "CLASSIFIED", integrity: 0, restricted: true, desc: "" },
];

const TYPE_COLORS: Record<string, string> = {
  AUDIO: "#005533", SIGNAL: "#4a4a00", IMAGE: "#003355", SCAN: "#333", REDACTED: "#2a0000"
};
const TYPE_BORDER: Record<string, string> = {
  AUDIO: "#003322", SIGNAL: "#2a2a00", IMAGE: "#001a2a", SCAN: "#1a1a1a", REDACTED: "#1a0000"
};

export default function MediaPage() {
  const [filter, setFilter] = useState("ALL");
  const [playing, setPlaying] = useState<string | null>(null);

  const types = ["ALL", "AUDIO", "SIGNAL", "IMAGE", "SCAN"];
  const filtered = MEDIA_ITEMS.filter(m => filter === "ALL" || m.type === filter);

  return (
    <div style={{ padding: "40px 32px" }}>
      <div style={{ fontSize: 9, letterSpacing: "0.25em", color: "#8b0000", marginBottom: 12 }}>▶ MINISTRY OF OCCULT RESEARCH / RECOVERED MEDIA</div>
      <h1 style={{ fontFamily: "var(--font-alt)", fontSize: 26, fontWeight: 700, color: "#c8c8c8", marginBottom: 8 }}>RECOVERED MEDIA ARCHIVE</h1>
      <p style={{ fontSize: 11, color: "#3d3d3d", marginBottom: 28, lineHeight: 1.7 }}>
        Evidence media recovered from field operatives, anonymous submissions, and corrupted state archives. Integrity ratings reflect data loss. Some files exhibit anomalous playback behavior.
      </p>

      {/* Filters */}
      <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
        {types.map(t => (
          <button key={t} onClick={() => setFilter(t)} style={{
            fontSize: 9, padding: "4px 14px", letterSpacing: "0.12em",
            background: filter === t ? "#1a0000" : "#090909",
            border: `1px solid ${filter === t ? "#8b0000" : "#1a1a1a"}`,
            color: filter === t ? "#8b0000" : "#444",
            cursor: "pointer", fontFamily: "var(--font-mono)",
          }}>{t}</button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 1, background: "#111", border: "1px solid #111" }}>
        {filtered.map(item => (
          <div key={item.id} style={{
            background: item.restricted ? "rgba(5,5,5,0.5)" : "#050505",
            padding: 20, opacity: item.restricted ? 0.4 : 1,
            cursor: item.restricted ? "default" : "pointer",
            borderBottom: "1px solid #111",
            transition: "background 0.2s",
          }}
          onMouseEnter={e => { if (!item.restricted) (e.currentTarget as HTMLElement).style.background = "rgba(139,0,0,0.02)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = item.restricted ? "rgba(5,5,5,0.5)" : "#050505"; }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{
                fontSize: 9, padding: "2px 8px", letterSpacing: "0.1em",
                color: TYPE_COLORS[item.restricted ? "REDACTED" : item.type],
                background: `${TYPE_BORDER[item.restricted ? "REDACTED" : item.type]}44`,
                border: `1px solid ${TYPE_BORDER[item.restricted ? "REDACTED" : item.type]}`,
              }}>{item.restricted ? "REDACTED" : item.type}</span>
              <span style={{ fontSize: 9, color: "#222" }}>{item.id}</span>
            </div>

            <div style={{ fontSize: 13, color: item.restricted ? "#2a2a2a" : "#888", fontFamily: "var(--font-alt)", marginBottom: 6, lineHeight: 1.3 }}>
              {item.title}
            </div>
            <div style={{ fontSize: 10, color: "#2a2a2a", marginBottom: 10 }}>
              {item.case} — {item.date}
            </div>

            {!item.restricted && (
              <>
                <div style={{ fontSize: 11, color: "#333", lineHeight: 1.6, marginBottom: 14 }}>{item.desc}</div>

                {/* Integrity bar */}
                <div style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: "#2a2a2a", marginBottom: 4 }}>
                    <span>FILE INTEGRITY</span><span style={{ color: item.integrity < 50 ? "#4a0000" : "#2a2a2a" }}>{item.integrity}%</span>
                  </div>
                  <div style={{ height: 2, background: "#111" }}>
                    <div style={{ height: "100%", width: `${item.integrity}%`, background: item.integrity < 50 ? "#4a0000" : "#1a3a1a" }} />
                  </div>
                </div>

                {/* Playback for audio/signal */}
                {(item.type === "AUDIO" || item.type === "SIGNAL") && (
                  <button
                    onClick={() => setPlaying(playing === item.id ? null : item.id)}
                    style={{
                      fontSize: 9, padding: "4px 14px", letterSpacing: "0.12em",
                      background: playing === item.id ? "#001a00" : "#090909",
                      border: `1px solid ${playing === item.id ? "#003300" : "#1a1a1a"}`,
                      color: playing === item.id ? "#00ff9f" : "#444",
                      cursor: "pointer", fontFamily: "var(--font-mono)",
                    }}
                  >
                    {playing === item.id ? "■ STOP" : "▶ PLAY"}
                  </button>
                )}

                {/* Waveform visual */}
                {playing === item.id && (
                  <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 2, height: 28 }}>
                    {Array.from({ length: 40 }).map((_, i) => (
                      <div key={i} style={{
                        width: 3, height: `${20 + Math.sin(i * 0.8) * 12 + Math.random() * 8}px`,
                        background: "#00ff9f", opacity: 0.4 + Math.random() * 0.4,
                        animation: `statusPulse ${0.3 + Math.random() * 0.4}s infinite`,
                        animationDelay: `${i * 0.05}s`,
                      }} />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
