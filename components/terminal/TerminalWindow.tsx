"use client";
import { useEffect, useRef, useState } from "react";

interface TermLine {
  text: string;
  type?: "default" | "active" | "warn" | "error" | "dim" | "input";
  delay?: number;
}

interface Props {
  lines: TermLine[];
  showCursor?: boolean;
  title?: string;
  minHeight?: number;
  className?: string;
  animated?: boolean;
}

const TYPE_COLORS = {
  default: "#444",
  active: "#00ff9f",
  warn: "#8b5500",
  error: "#cc0000",
  dim: "#2a2a2a",
  input: "#7d7d7d",
};

export default function TerminalWindow({
  lines, showCursor = true, title = "ARCH-TERMINAL",
  minHeight = 220, className = "", animated = true
}: Props) {
  const [visibleCount, setVisibleCount] = useState(animated ? 0 : lines.length);

  useEffect(() => {
    if (!animated) return;
    lines.forEach((_, i) => {
      setTimeout(() => setVisibleCount(prev => Math.max(prev, i + 1)), i * 90 + 300);
    });
  }, [lines, animated]);

  return (
    <div className={className} style={{
      background: "rgba(5,5,5,0.95)",
      border: "1px solid #1e1e1e",
      fontFamily: "var(--font-mono)",
    }}>
      {/* Header */}
      <div style={{
        padding: "8px 12px", borderBottom: "1px solid #1a1a1a",
        display: "flex", alignItems: "center", gap: 8, background: "#080808"
      }}>
        <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#2a0000" }} />
        <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#2a1a00" }} />
        <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#0d1a0d" }} />
        <span style={{ marginLeft: "auto", fontSize: 10, color: "#333", letterSpacing: "0.15em" }}>{title}</span>
      </div>
      {/* Body */}
      <div style={{ padding: 16, minHeight, fontSize: 11, lineHeight: 2.1 }}>
        {lines.slice(0, visibleCount).map((line, i) => (
          <div key={i} style={{
            color: TYPE_COLORS[line.type || "default"],
            opacity: visibleCount > i ? 1 : 0,
            transition: "opacity 0.2s",
          }}>
            {line.type === "input" && <span style={{ color: "#8b0000", marginRight: 8 }}>{">"}</span>}
            {line.text}
          </div>
        ))}
        {showCursor && (
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8 }}>
            <span style={{ color: "#8b0000" }}>mor@archive:~$</span>
            <span className="cursor" />
          </div>
        )}
      </div>
    </div>
  );
}
