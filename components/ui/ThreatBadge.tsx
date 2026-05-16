"use client";
type ThreatLevel = "CRITICAL" | "HIGH" | "MODERATE" | "LOW" | "UNKNOWN" | "REDACTED";
interface Props { level: ThreatLevel; }
const styles: Record<ThreatLevel, string> = {
  CRITICAL: "threat-critical",
  HIGH:     "threat-high",
  MODERATE: "threat-moderate",
  LOW:      "threat-low",
  UNKNOWN:  "threat-unknown",
  REDACTED: "threat-unknown",
};
export default function ThreatBadge({ level }: Props) {
  return (
    <span className={styles[level]} style={{ fontSize: 9, padding: "2px 7px", letterSpacing: "0.1em", fontFamily: "var(--font-mono)" }}>
      {level === "REDACTED" ? "██████" : level}
    </span>
  );
}
