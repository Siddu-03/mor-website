"use client";
import { useState } from "react";

interface Props {
  children?: React.ReactNode;
  length?: number;
  hoverable?: boolean;
  clearance?: number;
}

export default function RedactedText({ children, length = 10, hoverable = false, clearance = 3 }: Props) {
  const [revealed, setRevealed] = useState(false);
  const blocks = "█".repeat(length);

  if (hoverable && children) {
    return (
      <span
        onMouseEnter={() => setRevealed(true)}
        onMouseLeave={() => setRevealed(false)}
        style={{
          cursor: "pointer",
          background: revealed ? "rgba(139,0,0,0.08)" : "#1a1a1a",
          color: revealed ? "#8b0000" : "transparent",
          userSelect: revealed ? "text" : "none",
          display: "inline-block",
          padding: "0 4px",
          borderRadius: 1,
          transition: "all 0.2s",
          fontSize: 11,
          letterSpacing: revealed ? "normal" : "1px",
        }}
        title={`Clearance Level ${clearance} Required`}
      >
        {revealed ? children : blocks}
      </span>
    );
  }

  return (
    <span style={{
      background: "#1a1a1a",
      color: "transparent",
      userSelect: "none",
      display: "inline-block",
      fontSize: 9,
      letterSpacing: "1px",
    }}>
      {blocks}
    </span>
  );
}
