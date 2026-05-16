"use client";
import { useState } from "react";
import TerminalWindow from "@/components/terminal/TerminalWindow";

const VALID_CODES: Record<string, { level: number; message: string }> = {
  "VARANASI-1978": { level: 2, message: "Level 2 clearance granted. Archive sections B through D now accessible." },
  "SUNDARBANS": { level: 3, message: "Level 3 clearance granted. Restricted testimony files and evidence logs now accessible." },
  "18.98HZ": { level: 1, message: "Level 1 clearance confirmed. No additional files unlocked. But you were listening." },
};

export default function ClearancePage() {
  const [input, setInput] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [result, setResult] = useState<null | { success: boolean; level?: number; message?: string }>(null);
  const [history, setHistory] = useState<string[]>([]);

  const handleSubmit = () => {
    const trimmed = input.trim().toUpperCase();
    const match = VALID_CODES[trimmed];
    setHistory(prev => [...prev, trimmed]);
    if (match) {
      setResult({ success: true, level: match.level, message: match.message });
    } else {
      setAttempts(prev => prev + 1);
      setResult({ success: false });
    }
    setInput("");
  };

  const termLines = [
    { text: "[SYS] Clearance verification terminal — Session #4419", type: "default" as const },
    { text: "[SYS] This terminal is monitored.", type: "warn" as const },
    { text: `[INFO] Failed attempts this session: ${attempts}`, type: attempts > 2 ? "error" as const : "default" as const },
    ...history.slice(-3).map(h => ({ text: `[LOG] Attempt: ${h.slice(0, 4)}${"*".repeat(Math.max(0, h.length - 4))}`, type: "dim" as const })),
    ...(result?.success ? [{ text: `[ACCESS] CLEARANCE LEVEL ${result.level} GRANTED`, type: "active" as const }] : []),
    ...(result && !result.success ? [{ text: "[DENIED] Invalid access credential", type: "error" as const }] : []),
  ];

  return (
    <div style={{ padding: "40px 32px", maxWidth: 680, margin: "0 auto" }}>
      <div style={{ fontSize: 9, letterSpacing: "0.25em", color: "#8b0000", marginBottom: 12 }}>▶ MINISTRY OF OCCULT RESEARCH / RESTRICTED ACCESS</div>
      <h1 style={{ fontFamily: "var(--font-alt)", fontSize: 24, fontWeight: 700, color: "#c8c8c8", marginBottom: 10 }}>CLEARANCE VERIFICATION</h1>
      <p style={{ fontSize: 11, color: "#3d3d3d", lineHeight: 1.7, marginBottom: 36 }}>
        Access to classified archive tiers requires valid credentials. If you have received an access code through a secondary channel, enter it below. All attempts are logged.
      </p>

      {/* Warning */}
      <div style={{ background: "#080808", border: "1px solid #2a0000", padding: "14px 18px", marginBottom: 28, fontSize: 11, color: "#4a0000", lineHeight: 1.7 }}>
        ⚠ UNAUTHORIZED ACCESS ATTEMPTS BEYOND THRESHOLD WILL RESULT IN SESSION TERMINATION AND ARCHIVE LOCK. THIS IS YOUR WARNING.
      </div>

      <TerminalWindow lines={termLines} title="CLEARANCE-TERMINAL" minHeight={140} animated={false} />

      {/* Input */}
      <div style={{ marginTop: 20, display: "flex", gap: 8 }}>
        <div style={{ flex: 1, background: "#090909", border: `1px solid ${result?.success ? "#003300" : "#1e1e1e"}`, display: "flex", alignItems: "center", padding: "0 12px", gap: 8 }}>
          <span style={{ color: "#8b0000", fontSize: 11 }}>KEY:</span>
          <input
            type="password"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && input.trim() && handleSubmit()}
            placeholder="enter access credential"
            style={{
              flex: 1, background: "transparent", border: "none", outline: "none",
              color: "#7d7d7d", fontSize: 11, fontFamily: "var(--font-mono)",
              letterSpacing: "0.15em", padding: "12px 0",
            }}
          />
          <span className="cursor" />
        </div>
        <button
          onClick={handleSubmit}
          disabled={!input.trim()}
          style={{
            background: "#0a0000", border: "1px solid #8b0000", color: "#8b0000",
            padding: "0 20px", fontSize: 10, letterSpacing: "0.15em",
            fontFamily: "var(--font-mono)", cursor: "pointer",
            opacity: input.trim() ? 1 : 0.4,
          }}
        >
          VERIFY
        </button>
      </div>

      {result?.success && (
        <div style={{ marginTop: 20, background: "#030d03", border: "1px solid #003300", padding: "16px 18px" }}>
          <div style={{ fontSize: 9, color: "#00ff9f", letterSpacing: "0.2em", marginBottom: 6 }}>▶ ACCESS GRANTED — LEVEL {result.level}</div>
          <div style={{ fontSize: 11, color: "#336633", lineHeight: 1.7 }}>{result.message}</div>
        </div>
      )}
      {result && !result.success && (
        <div style={{ marginTop: 20, fontSize: 11, color: "#4a0000", letterSpacing: "0.1em" }}>
          ACCESS DENIED. {attempts >= 3 ? "FINAL WARNING ISSUED." : `${3 - attempts} attempt(s) remaining before lockout.`}
        </div>
      )}

      <div style={{ marginTop: 40, fontSize: 10, color: "#1a1a1a", lineHeight: 2, borderTop: "1px solid #111", paddingTop: 20 }}>
        <div>Clearance codes are distributed through field operatives and recovered transmissions.</div>
        <div>If you believe you have received a code fragment, examine all available materials carefully.</div>
        <div style={{ marginTop: 8, color: "#111" }}>// The number is not the code. The silence after the number is the code.</div>
      </div>
    </div>
  );
}
