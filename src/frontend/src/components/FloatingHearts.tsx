import { useMemo } from "react";

interface Heart {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  emoji: string;
}

interface FloatingHeartsProps {
  count?: number;
  includeSparkles?: boolean;
}

export default function FloatingHearts({
  count = 12,
  includeSparkles = true,
}: FloatingHeartsProps) {
  const hearts = useMemo<Heart[]>(() => {
    const emojis = ["💖", "💕", "💗", "💓", "✨", "🌸", "💫"];
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 7.3 + 5) % 95}%`,
      size: 14 + (i % 5) * 6,
      duration: 6 + (i % 6) * 2,
      delay: (i % 8) * 1.2,
      emoji: includeSparkles
        ? emojis[i % emojis.length]
        : i % 2 === 0
          ? "💖"
          : "💕",
    }));
  }, [count, includeSparkles]);

  const bokeh = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: `${10 + i * 11}%`,
      top: `${5 + ((i * 13) % 80)}%`,
      size: 4 + (i % 3) * 4,
      duration: 2 + (i % 4),
      delay: i * 0.7,
      color: i % 2 === 0 ? "rgba(215,154,166,0.4)" : "rgba(205,183,241,0.4)",
    }));
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0 }}
    >
      {hearts.map((h) => (
        <div
          key={h.id}
          className="absolute animate-float-heart"
          style={{
            left: h.left,
            bottom: "-5%",
            fontSize: h.size,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
          }}
        >
          {h.emoji}
        </div>
      ))}
      {bokeh.map((b) => (
        <div
          key={b.id}
          className="bokeh-dot"
          style={{
            left: b.left,
            top: b.top,
            width: b.size,
            height: b.size,
            background: b.color,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
