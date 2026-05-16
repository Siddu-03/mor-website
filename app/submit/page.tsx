"use client";
import { useState } from "react";

export default function SubmitPage() {
  const [step, setStep] = useState<"form" | "transmitting" | "received">("form");
  const [form, setForm] = useState({ title: "", region: "", category: "", description: "", contact: "" });

  const handleSubmit = () => {
    setStep("transmitting");
    setTimeout(() => setStep("received"), 3200);
  };

  const inputStyle = {
    width: "100%", background: "#090909", border: "1px solid #1e1e1e",
    color: "#7d7d7d", padding: "10px 14px", fontSize: 11,
    fontFamily: "var(--font-mono)", letterSpacing: "0.05em", outline: "none",
    resize: "vertical" as const,
  };

  return (
    <div style={{ padding: "40px 32px", maxWidth: 760, margin: "0 auto" }}>
      <div style={{ fontSize: 9, letterSpacing: "0.25em", color: "#8b0000", marginBottom: 12 }}>▶ MINISTRY OF OCCULT RESEARCH / SUBMIT INCIDENT</div>
      <h1 style={{ fontFamily: "var(--font-alt)", fontSize: 24, fontWeight: 700, color: "#c8c8c8", marginBottom: 8 }}>SUBMIT AN INCIDENT</h1>
      <p style={{ fontSize: 11, color: "#3d3d3d", marginBottom: 32, lineHeight: 1.7 }}>
        All transmissions are anonymized before filing. Your identity is not required and will not be retained.
        Submissions are reviewed within 14 days. Some may be classified upon receipt.
      </p>

      {step === "form" && (
        <>
          <div style={{ background: "#090909", border: "1px solid #2a0000", borderLeft: "3px solid #8b0000", padding: "12px 16px", marginBottom: 28, fontSize: 11, color: "#555" }}>
            ⚠ WARNING: By submitting this form you acknowledge that the Ministry of Occult Research may contact you through secondary channels. This transmission is encrypted but not guaranteed secure.
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { key: "title", label: "Incident Title / Designation", placeholder: "Brief description or codename" },
              { key: "region", label: "Region / Location", placeholder: "State, district, or nearest landmark" },
            ].map(f => (
              <div key={f.key}>
                <label style={{ fontSize: 9, color: "#555", letterSpacing: "0.2em", display: "block", marginBottom: 6 }}>{f.label}</label>
                <input
                  type="text"
                  placeholder={f.placeholder}
                  value={(form as any)[f.key]}
                  onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                  style={inputStyle}
                />
              </div>
            ))}

            <div>
              <label style={{ fontSize: 9, color: "#555", letterSpacing: "0.2em", display: "block", marginBottom: 6 }}>Incident Classification</label>
              <select
                value={form.category}
                onChange={e => setForm(prev => ({ ...prev, category: e.target.value }))}
                style={{ ...inputStyle, cursor: "pointer" }}
              >
                <option value="" style={{ background: "#090909" }}>— Select category —</option>
                {["Signal Anomaly", "Audio Phenomena", "Missing Persons", "Ritual Activity", "Entity Encounter", "Cursed Location", "Psychological Incident", "Recovered Archive", "Village Legend", "Other"].map(c => (
                  <option key={c} value={c} style={{ background: "#090909" }}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ fontSize: 9, color: "#555", letterSpacing: "0.2em", display: "block", marginBottom: 6 }}>Incident Description</label>
              <textarea
                rows={8}
                placeholder="Describe the incident in as much detail as possible. Include dates, times, witnesses, and any physical evidence..."
                value={form.description}
                onChange={e => setForm(prev => ({ ...prev, description: e.target.value }))}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={{ fontSize: 9, color: "#555", letterSpacing: "0.2em", display: "block", marginBottom: 6 }}>Secondary Contact (Optional — Encrypted)</label>
              <input
                type="text"
                placeholder="Signal handle, encrypted email, or anonymous contact method"
                value={form.contact}
                onChange={e => setForm(prev => ({ ...prev, contact: e.target.value }))}
                style={inputStyle}
              />
            </div>

            <button
              onClick={handleSubmit}
              style={{
                background: "#0a0000", border: "1px solid #8b0000", color: "#8b0000",
                padding: "12px 24px", fontSize: 11, letterSpacing: "0.2em",
                fontFamily: "var(--font-mono)", cursor: "pointer", textTransform: "uppercase",
                transition: "all 0.2s", marginTop: 8,
              }}
              onMouseEnter={e => { (e.target as HTMLElement).style.background = "#1a0000"; }}
              onMouseLeave={e => { (e.target as HTMLElement).style.background = "#0a0000"; }}
            >
              ◈ TRANSMIT INCIDENT REPORT
            </button>
          </div>
        </>
      )}

      {step === "transmitting" && (
        <div style={{ padding: "60px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <div style={{ fontSize: 10, color: "#8b0000", letterSpacing: "0.2em", animation: "statusPulse 0.8s infinite" }}>ENCRYPTING TRANSMISSION</div>
          {["Anonymizing sender data...", "Routing through secondary node...", "Compressing evidence payload...", "Finalizing encryption envelope..."].map((line, i) => (
            <div key={i} style={{ fontSize: 10, color: "#2a2a2a", letterSpacing: "0.1em", animationDelay: `${i * 0.3}s` }}>{line}</div>
          ))}
          <div style={{ width: 300, height: 1, background: "#111", marginTop: 24 }}>
            <div style={{ height: "100%", background: "#8b0000", animation: "bootBar 3s ease forwards" }} />
          </div>
        </div>
      )}

      {step === "received" && (
        <div style={{ padding: "60px 0" }}>
          <div style={{ fontSize: 9, color: "#00ff9f", letterSpacing: "0.25em", marginBottom: 12 }}>▶ TRANSMISSION RECEIVED</div>
          <div style={{ fontFamily: "var(--font-alt)", fontSize: 20, color: "#c8c8c8", marginBottom: 16 }}>INCIDENT QUEUED FOR REVIEW</div>
          <div style={{ fontSize: 11, color: "#3d3d3d", lineHeight: 1.8, maxWidth: 500 }}>
            Your transmission has been received and anonymized. A case reference will be assigned within 14 days.
            If your incident is classified upon review, you will not be notified.
            <br /><br />
            <span style={{ color: "#2a2a2a" }}>Reference: MOR-PEND-{Math.floor(Math.random() * 900 + 100)}-{Date.now().toString().slice(-4)}</span>
          </div>
          <button
            onClick={() => { setStep("form"); setForm({ title: "", region: "", category: "", description: "", contact: "" }); }}
            style={{ marginTop: 24, background: "#090909", border: "1px solid #1a1a1a", color: "#555", padding: "8px 20px", fontSize: 10, letterSpacing: "0.15em", fontFamily: "var(--font-mono)", cursor: "pointer" }}
          >
            SUBMIT ANOTHER INCIDENT
          </button>
        </div>
      )}
    </div>
  );
}
