"use client";
import { useEffect, useState } from "react";

const BOOT_LINES = [
  { text: "MOR/ARCH-SYS v2.3.1 — INITIALIZING", color: "#1e1e1e", delay: 0 },
  { text: "Mounting encrypted archive partitions...", color: "#333", delay: 350 },
  { text: "WARNING: 3 classified files outside secure partition", color: "#8b0000", delay: 750 },
  { text: "Establishing remote connection to archive node...", color: "#444", delay: 1100 },
  { text: "Verifying access credentials... BYPASSED", color: "#00ff9f", delay: 1500 },
  { text: "Archive access granted. Proceed with caution.", color: "#666", delay: 1900 },
];

export default function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [barWidth, setBarWidth] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    BOOT_LINES.forEach((line, i) => {
      setTimeout(() => setVisibleLines(prev => [...prev, i]), line.delay);
    });
    const barTimer = setTimeout(() => {
      let w = 0;
      const barInterval = setInterval(() => {
        w += 2;
        setBarWidth(w);
        if (w >= 100) { clearInterval(barInterval); }
      }, 28);
    }, 500);
    const doneTimer = setTimeout(() => {
      setDone(true);
      setTimeout(onComplete, 600);
    }, 3200);
    return () => { clearTimeout(barTimer); clearTimeout(doneTimer); };
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center gap-1"
      style={{
        background: "#000",
        fontFamily: "var(--font-mono)",
        opacity: done ? 0 : 1,
        transition: "opacity 0.6s",
        pointerEvents: done ? "none" : "all",
      }}
    >
      {BOOT_LINES.map((line, i) => (
        <div
          key={i}
          style={{
            fontSize: 11,
            color: line.color,
            letterSpacing: "0.1em",
            opacity: visibleLines.includes(i) ? 1 : 0,
            transform: visibleLines.includes(i) ? "translateY(0)" : "translateY(8px)",
            transition: "opacity 0.3s, transform 0.3s",
          }}
        >
          {line.text}
        </div>
      ))}
      <div style={{ width: 300, height: 1, background: "#111", marginTop: 20, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${barWidth}%`, background: "#8b0000", transition: "width 0.1s" }} />
      </div>
    </div>
  );
}
