"use client";
import { useEffect, useState } from "react";

interface Props {
  text: string;
  className?: string;
  intensity?: "low" | "medium" | "high";
  tag?: "span" | "h1" | "h2" | "h3" | "div" | "p";
}

const GLITCH_CHARS = "!<>-_\\/[]{}—=+*^?#░▒▓█";

export default function GlitchText({ text, className = "", intensity = "medium", tag: Tag = "span" }: Props) {
  const [displayed, setDisplayed] = useState(text);
  const [isGlitching, setIsGlitching] = useState(false);

  const intervals: Record<string, number> = { low: 8000, medium: 5000, high: 2500 };
  const duration: Record<string, number> = { low: 120, medium: 200, high: 400 };

  useEffect(() => {
    const trigger = setInterval(() => {
      if (Math.random() > 0.6) {
        setIsGlitching(true);
        let frame = 0;
        const glitchInterval = setInterval(() => {
          setDisplayed(
            text.split("").map((char, i) =>
              Math.random() > 0.7 ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)] : char
            ).join("")
          );
          frame++;
          if (frame > 6) {
            clearInterval(glitchInterval);
            setDisplayed(text);
            setIsGlitching(false);
          }
        }, 40);
      }
    }, intervals[intensity]);
    return () => clearInterval(trigger);
  }, [text, intensity]);

  return (
    <Tag
      className={className}
      data-text={text}
      style={{
        fontFamily: "var(--font-alt)",
        display: "inline-block",
        filter: isGlitching ? "brightness(1.4)" : "none",
        transition: "filter 0.1s",
      }}
    >
      {displayed}
    </Tag>
  );
}
