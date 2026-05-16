"use client";
import { useState, useEffect } from "react";

const FRAGMENTS = [
  "FRAGMENT_001: The signal does not originate from a location.",
  "FRAGMENT_002: It originates from a time.",
  "FRAGMENT_003: The cartographer drew what she saw. Not what was there.",
  "FRAGMENT_004: ████ was the first operative. There has been no second.",
  "FRAGMENT_005: 18.98 Hz is not a frequency. It is a door.",
  "FRAGMENT_006: [DATA EXPUNGED — SENIOR CLEARANCE ONLY]",
  "FRAGMENT_007: The manuscript predates the language it is written in.",
];

export default function HiddenPage() {
  const [revealedFragments, setRevealedFragments] = useState<number[]>([]);
  const [termInput, setTermInput] = useState("");
  const [termHistory, setTermHistory] = useState<{text: string; type: string}[]>([
    { text: "SECONDARY ARCHIVE NODE — RESTRICTED", type: "warn" },
    { text: "This location is not indexed.", type: "dim" },
    { text: "You found it anyway.", type: "active" },
    { text: "Type REVEAL to begin decryption.", type: "default" },
  ]);

  const handleTermCommand = () => {
    const cmd = termInput.trim().toUpperCase();
    setTermInput("");
    let response: {text: string; type: string}[] = [];

    if (cmd === "REVEAL") {
      const next = revealedFragments.length;
      if (next < FRAGMENTS.length) {
        setRevealedFragments(prev => [...prev, next]);
        response = [
          { text: `> ${cmd}`, type: "input" },
          { text: `Decrypting FRAGMENT_00${next + 1}...`, type: "default" },
          { text: FRAGMENTS[next], type: "active" },
        ];
      } else {
        response = [{ text: "> All fragments recovered.", type: "warn" }];
      }
    } else if (cmd === "HELP") {
      response = [
        { text: "> HELP", type: "input" },
        { text: "Available: REVEAL, STATUS, CLEAR, WHO", type: "default" },
      ];
    } else if (cmd === "STATUS") {
      response = [
        { text: "> STATUS", type: "input" },
        { text: `Fragments recovered: ${revealedFragments.length} / ${FRAGMENTS.length}`, type: "default" },
        { text: "Archive integrity: 34% — CRITICAL", type: "warn" },
      ];
    } else if (cmd === "CLEAR") {
      setTermHistory([{ text: "Terminal cleared.", type: "dim" }]);
      return;
    } else if (cmd === "WHO") {
      response = [
        { text: "> WHO", type: "input" },
        { text: "The Ministry does not answer that question.", type: "error" },
      ];
    } else {
      response = [
        { text: `> ${cmd}`, type: "input" },
        { text: `Command not recognized: ${cmd}`, type: "error" },
      ];
    }
    setTermHistory(prev => [...prev, ...response]);
  };

  const typeColors: Record<string, string> = {
    default: "#444", active: "#00ff9f", warn: "#8b5500",
    error: "#cc0000", dim: "#222", input: "#7d7d7d",
  };

  return (
    <div style={{ padding: "40px 32px", maxWidth: 740, margin: "0 auto" }}>
      <div style={{ fontSize: 9, letterSpacing: "0.25em", color: "#8b0000", marginBottom: 12 }}>▶ /HIDDEN — NODE GAMMA — UNINDEXED</div>
      <h1 style={{ fontFamily: "var(--font-alt)", fontSize: 22, fontWeight: 700, color: "#888", marginBottom: 8 }}>
        SECONDARY ARCHIVE NODE
      </h1>
      <p style={{ fontSize: 11, color: "#2a2a2a", marginBottom: 32, lineHeight: 1.7 }}>
        This location does not appear in the main archive index. If you are here, you know why.<br/>
        Fragments are recovered through decryption. The terminal accepts limited commands.
      </p>

      {/* Terminal */}
      <div style={{ background: "#050505", border: "1px solid #1a1a1a", marginBottom: 32 }}>
        <div style={{ padding: "8px 12px", borderBottom: "1px solid #111", background: "#080808", display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#2a0000" }} />
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#2a1a00" }} />
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#0d1a0d" }} />
          <span style={{ marginLeft: "auto", fontSize: 10, color: "#222", letterSpacing: "0.15em" }}>DECRYPTION-TERMINAL / NODE-Γ</span>
        </div>
        <div style={{ padding: 16, minHeight: 240, fontSize: 11, lineHeight: 2.1, maxHeight: 360, overflowY: "auto" }}>
          {termHistory.map((line, i) => (
            <div key={i} style={{ color: typeColors[line.type] || "#444" }}>{line.text}</div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid #111", display: "flex", padding: "0 12px", alignItems: "center", gap: 8 }}>
          <span style={{ color: "#8b0000", fontSize: 11 }}>node-γ:~$</span>
          <input
            type="text"
            value={termInput}
            onChange={e => setTermInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && termInput.trim() && handleTermCommand()}
            style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: "#7d7d7d", fontSize: 11, fontFamily: "var(--font-mono)", padding: "10px 0", letterSpacing: "0.08em" }}
            placeholder="enter command"
            autoFocus
          />
          <span className="cursor" />
        </div>
      </div>

      {/* Recovered fragments display */}
      {revealedFragments.length > 0 && (
        <div>
          <div style={{ fontSize: 9, letterSpacing: "0.25em", color: "#555", marginBottom: 16, borderBottom: "1px solid #111", paddingBottom: 8 }}>
            ▶ RECOVERED FRAGMENTS — {revealedFragments.length}/{FRAGMENTS.length}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {revealedFragments.map(i => (
              <div key={i} style={{ background: "#090909", border: "1px solid #1a1a1a", borderLeft: "3px solid #1a0000", padding: "12px 16px", fontSize: 11, color: "#3a3a3a", lineHeight: 1.7, animation: "fadeUp 0.6s both" }}>
                <span style={{ color: "#2a0000", marginRight: 8, fontSize: 9 }}>{`FRAGMENT_00${i + 1}`}</span>
                {FRAGMENTS[i].replace(/FRAGMENT_\d+: /, "")}
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ marginTop: 48, fontSize: 10, color: "#111", textAlign: "center", letterSpacing: "0.2em" }}>
        — THIS NODE WILL NOT REMEMBER YOU —
      </div>
    </div>
  );
}
