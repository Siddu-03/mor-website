"use client";
interface Props {
  level?: string;
  rotate?: number;
  color?: "red" | "amber";
}
export default function ClassifiedStamp({ level = "CLASSIFIED", rotate = -2, color = "red" }: Props) {
  const c = color === "red" ? "#8b0000" : "#8b5500";
  return (
    <span style={{
      display: "inline-block",
      border: `2px solid ${c}`,
      color: c,
      padding: "2px 12px",
      fontSize: 10,
      letterSpacing: "0.35em",
      textTransform: "uppercase",
      fontFamily: "var(--font-alt)",
      transform: `rotate(${rotate}deg)`,
      opacity: 0.75,
    }}>
      {level}
    </span>
  );
}
