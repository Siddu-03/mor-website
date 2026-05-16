"use client";
import { useParams } from "next/navigation";
import { INCIDENTS } from "@/data/incidents";
import ThreatBadge from "@/components/ui/ThreatBadge";
import ClassifiedStamp from "@/components/ui/ClassifiedStamp";
import RedactedText from "@/components/ui/RedactedText";
import TerminalWindow from "@/components/terminal/TerminalWindow";
import Link from "next/link";

const INCIDENT_DETAIL: Record<string, { testimony: string; investigation: string[]; notes: string; timeline: {date: string; event: string}[] }> = {
  "MOR-MH-2024-108": {
    testimony: `"I was monitoring routine frequencies — 540 kHz, the old AM band — when the signal appeared. It wasn't broadcasting. It was more like the frequency had always contained this, and I had just now found the right way to listen. The voice spoke in Marathi but an older register, words I didn't recognize. My colleague Priya said it sounded like something from her grandmother's village recordings. She grew very quiet after that. She asked me not to transcribe the portion where the voice begins to count.\n\nI transcribed it anyway. I wish I hadn't. The numbers it counts are not numbers I can write here." — Field operative designation: KARNATAKA-9, filed October 2024`,
    investigation: [
      "Frequency 540 kHz confirmed active on Oct 3, 2024 at 02:14 IST",
      "Signal strength: 78 dBμV — consistent with high-power transmission",
      "No licensed broadcaster has used this frequency since Akashvani decommissioned it in 1987",
      "Spectral analysis reveals a secondary signal embedded at 18.98 Hz (infrasonic)",
      "Voice pattern analysis: archaic Marathi dialect — estimated 14th–16th century register",
      "Signal origin: triangulated to 3km northeast of Nagpur — no transmitter infrastructure present at coordinates",
      "Recorded duration: 47 minutes and 12 seconds — repeating cycle confirmed after 44:33",
    ],
    notes: "The embedded infrasonic component at 18.98 Hz is significant. This frequency is associated with reported environmental unease and has appeared in three prior MOR cases (see MOR-KL-2003-029, MOR-RJ-1994-003). Operative KARNATAKA-9 has requested reassignment. Request denied pending full testimony.",
    timeline: [
      { date: "2024.10.03 — 02:14", event: "Signal first detected by operative KARNATAKA-9" },
      { date: "2024.10.03 — 03:01", event: "Secondary operative called to verify. Both confirm signal." },
      { date: "2024.10.04 — 09:00", event: "MOR technical team dispatched to Nagpur" },
      { date: "2024.10.06", event: "Site survey completed. No transmitter equipment found." },
      { date: "2024.10.11", event: "Signal recorded for full cycle. Transcript filed — partial." },
      { date: "2024.10.14", event: "KARNATAKA-9 files incident report. Requests reassignment." },
      { date: "2024.10.19", event: "Case classified HIGH RISK. File elevated to senior archive." },
    ],
  },
};

export default function IncidentFilePage() {
  const params = useParams();
  const id = params.id as string;
  const incident = INCIDENTS.find(i => i.id === id);
  const detail = INCIDENT_DETAIL[id];

  if (!incident || incident.redacted) {
    return (
      <div style={{ padding: "80px 32px", textAlign: "center" }}>
        <div style={{ fontSize: 10, color: "#8b0000", letterSpacing: "0.2em", marginBottom: 16 }}>ACCESS DENIED</div>
        <div style={{ fontSize: 11, color: "#333" }}>This file requires elevated clearance. <Link href="/clearance" style={{ color: "#8b0000" }}>Request Access →</Link></div>
      </div>
    );
  }

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ padding: "16px 32px", borderBottom: "1px solid #111", fontSize: 10, color: "#333", letterSpacing: "0.12em" }}>
        <Link href="/" style={{ color: "#2a2a2a", textDecoration: "none" }}>HOME</Link>
        <span style={{ margin: "0 8px", color: "#1a1a1a" }}>/</span>
        <Link href="/archives" style={{ color: "#2a2a2a", textDecoration: "none" }}>ARCHIVE</Link>
        <span style={{ margin: "0 8px", color: "#1a1a1a" }}>/</span>
        <span style={{ color: "#555" }}>{id}</span>
      </div>

      <div style={{ padding: "40px 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 32, maxWidth: 1100 }}>

          {/* Main content */}
          <div>
            {/* Header */}
            <div style={{ marginBottom: 32 }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16, flexWrap: "wrap" }}>
                <span style={{ fontSize: 9, color: "#8b0000", letterSpacing: "0.2em" }}>▶ INCIDENT FILE</span>
                <ClassifiedStamp />
                <ThreatBadge level={incident.threatLevel} />
              </div>
              <h1 style={{ fontFamily: "var(--font-alt)", fontSize: 26, fontWeight: 700, color: "#c8c8c8", marginBottom: 8, lineHeight: 1.2 }}>
                {incident.title}
              </h1>
              <div style={{ fontSize: 10, color: "#333", letterSpacing: "0.15em", fontFamily: "var(--font-mono)" }}>{id}</div>
            </div>

            {/* Witness Testimony */}
            {detail?.testimony && (
              <div style={{ marginBottom: 32 }}>
                <div style={{ fontSize: 9, letterSpacing: "0.25em", color: "#8b0000", marginBottom: 12, borderBottom: "1px solid #111", paddingBottom: 8 }}>
                  ▶ WITNESS TESTIMONY — PRIMARY
                </div>
                <div style={{
                  background: "#090909", border: "1px solid #1a1a1a", borderLeft: "3px solid #2a0000",
                  padding: "20px 24px", fontSize: 12, color: "#4a4a4a", lineHeight: 1.9,
                  fontStyle: "italic",
                }}>
                  {detail.testimony.split("\n\n").map((p, i) => <p key={i} style={{ marginBottom: 12 }}>{p}</p>)}
                </div>
              </div>
            )}

            {/* Investigation notes */}
            {detail?.investigation && (
              <div style={{ marginBottom: 32 }}>
                <div style={{ fontSize: 9, letterSpacing: "0.25em", color: "#555", marginBottom: 12, borderBottom: "1px solid #111", paddingBottom: 8 }}>
                  ▶ INVESTIGATION NOTES — TECHNICAL
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                  {detail.investigation.map((note, i) => (
                    <div key={i} style={{ fontSize: 11, color: "#444", padding: "8px 0", borderBottom: "1px solid #0d0d0d", display: "flex", gap: 12 }}>
                      <span style={{ color: "#2a2a2a", flexShrink: 0 }}>({String(i + 1).padStart(2, "0")})</span>
                      {note}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Archivist notes */}
            {detail?.notes && (
              <div style={{ marginBottom: 32 }}>
                <div style={{ fontSize: 9, letterSpacing: "0.25em", color: "#555", marginBottom: 12, borderBottom: "1px solid #111", paddingBottom: 8 }}>
                  ▶ ARCHIVIST NOTES — SENIOR REVIEW
                </div>
                <div style={{ background: "#0a0a0a", border: "1px solid #1e1e1e", padding: "16px 20px", fontSize: 11, color: "#3a3a3a", lineHeight: 1.8 }}>
                  {detail.notes}
                </div>
              </div>
            )}

            {/* Evidence section */}
            <div style={{ marginBottom: 32 }}>
              <div style={{ fontSize: 9, letterSpacing: "0.25em", color: "#555", marginBottom: 12, borderBottom: "1px solid #111", paddingBottom: 8 }}>
                ▶ RECOVERED EVIDENCE
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {[
                  { label: "Audio Recording", id: "EVD-001", status: "Partial — 38% data loss", accessible: true },
                  { label: "Spectral Analysis", id: "EVD-002", status: "Complete", accessible: true },
                  { label: "Field Photographs", id: "EVD-003", status: "7 of 12 intact", accessible: true },
                  { label: "Operative Debrief", id: "EVD-004", status: "Restricted — Level 3", accessible: false },
                ].map(ev => (
                  <div key={ev.id} style={{ background: "#0a0a0a", border: `1px solid ${ev.accessible ? "#1a1a1a" : "#2a0000"}`, padding: "12px 14px" }}>
                    <div style={{ fontSize: 9, color: "#333", marginBottom: 4, letterSpacing: "0.1em" }}>{ev.id}</div>
                    <div style={{ fontSize: 11, color: ev.accessible ? "#666" : "#4a0000", marginBottom: 6 }}>{ev.label}</div>
                    <div style={{ fontSize: 10, color: "#2a2a2a" }}>{ev.status}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Related */}
            <div>
              <div style={{ fontSize: 9, letterSpacing: "0.25em", color: "#555", marginBottom: 12, borderBottom: "1px solid #111", paddingBottom: 8 }}>
                ▶ RELATED INCIDENTS
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {["MOR-KL-2003-029", "MOR-RJ-1994-003", "MOR-MH-1987-041"].map(rid => (
                  <Link key={rid} href={`/archives/${rid}`} style={{
                    fontSize: 10, padding: "4px 12px",
                    background: "#0a0a0a", border: "1px solid #1a1a1a",
                    color: "#555", textDecoration: "none", letterSpacing: "0.1em",
                    transition: "color 0.2s",
                  }}>{rid}</Link>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar metadata */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: "#0d0d0d", border: "1px solid #1a1a1a", padding: "16px" }}>
              <div style={{ fontSize: 9, color: "#333", letterSpacing: "0.2em", marginBottom: 12, textTransform: "uppercase" }}>Case Metadata</div>
              {[
                ["Case ID", id],
                ["Classification", incident.tags[0] || "Anomalous"],
                ["Status", incident.status],
                ["Region", incident.region],
                ["Location", incident.location],
                ["Filed", incident.date],
                ["Threat Level", incident.threatLevel],
              ].map(([label, value]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #0d0d0d", gap: 8 }}>
                  <span style={{ fontSize: 10, color: "#2a2a2a" }}>{label}</span>
                  <span style={{ fontSize: 10, color: "#555", textAlign: "right" }}>{value}</span>
                </div>
              ))}
            </div>

            {/* Timeline */}
            {detail?.timeline && (
              <div style={{ background: "#0d0d0d", border: "1px solid #1a1a1a", padding: "16px" }}>
                <div style={{ fontSize: 9, color: "#333", letterSpacing: "0.2em", marginBottom: 14, textTransform: "uppercase" }}>Timeline</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                  {detail.timeline.map((t, i) => (
                    <div key={i} style={{ display: "flex", gap: 10, paddingBottom: 12, paddingLeft: 12, borderLeft: `1px solid ${i === detail.timeline.length - 1 ? "transparent" : "#1a1a1a"}`, position: "relative" }}>
                      <div style={{ position: "absolute", left: -3, top: 4, width: 5, height: 5, borderRadius: "50%", background: "#2a0000" }} />
                      <div>
                        <div style={{ fontSize: 9, color: "#4a0000", letterSpacing: "0.08em", marginBottom: 3 }}>{t.date}</div>
                        <div style={{ fontSize: 10, color: "#333", lineHeight: 1.5 }}>{t.event}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <TerminalWindow
              lines={[
                { text: `[INFO] Accessing: ${id}`, type: "default" },
                { text: "[INFO] Clearance: GENERAL", type: "default" },
                { text: "[WARN] 1 section restricted", type: "warn" },
                { text: "[INFO] Evidence: 3/4 accessible", type: "active" },
              ]}
              showCursor={false}
              animated={false}
              minHeight={0}
              title="FILE ACCESS LOG"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
