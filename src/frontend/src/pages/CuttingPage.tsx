import { useCallback, useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";

type Page = "loading" | "countdown" | "candles" | "cutting" | "quiz" | "letter";

interface CuttingPageProps {
  onNext: () => void;
  onNavigate: (page: Page) => void;
  currentPage: Page;
}

interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  rotation: number;
  rotationSpeed: number;
  shape: "rect" | "circle";
  life: number;
}

const CONFETTI_COLORS = [
  "#D79AA6",
  "#CDB7F1",
  "#E46A7A",
  "#F7D6DE",
  "#FFDAC1",
  "#B5EAD7",
  "#FFB7B2",
  "#FF9AA2",
  "#C7CEEA",
  "#E2F0CB",
];

export default function CuttingPage({
  onNext,
  onNavigate,
  currentPage,
}: CuttingPageProps) {
  const [isCut, setIsCut] = useState(false);
  const [cutProgress, setCutProgress] = useState(0);
  const [showText, setShowText] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<ConfettiParticle[]>([]);
  const rafRef = useRef<number>(0);
  const isDragging = useRef(false);

  const spawnConfetti = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const particles: ConfettiParticle[] = [];
    for (let i = 0; i < 180; i++) {
      particles.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 200,
        y: canvas.height * 0.3,
        vx: (Math.random() - 0.5) * 12,
        vy: -8 - Math.random() * 8,
        color:
          CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        size: 6 + Math.random() * 8,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 8,
        shape: Math.random() > 0.5 ? "rect" : "circle",
        life: 1,
      });
    }
    particlesRef.current = particles;

    const animate = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current = particlesRef.current
        .map((p) => ({
          ...p,
          x: p.x + p.vx,
          y: p.y + p.vy,
          vy: p.vy + 0.35,
          vx: p.vx * 0.99,
          rotation: p.rotation + p.rotationSpeed,
          life: p.life - 0.012,
        }))
        .filter((p) => p.life > 0);

      for (const p of particlesRef.current) {
        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        if (p.shape === "rect") {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (particlesRef.current.length > 0) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  const triggerCut = useCallback(() => {
    setIsCut(true);
    setTimeout(() => {
      spawnConfetti();
      setShowText(true);
    }, 300);
  }, [spawnConfetti]);

  const handleCut = useCallback(() => {
    if (isCut) return;
    setCutProgress((prev) => {
      const next = Math.min(prev + 25, 100);
      if (next >= 100) triggerCut();
      return next;
    });
  }, [isCut, triggerCut]);

  const handleMouseMove = useCallback(
    (_e: React.MouseEvent) => {
      if (isDragging.current && !isCut) {
        setCutProgress((prev) => {
          const next = Math.min(prev + 5, 100);
          if (next >= 100) triggerCut();
          return next;
        });
      }
    },
    [isCut, triggerCut],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div className="bday-page" style={{ position: "relative" }}>
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 50,
        }}
      />

      <Navbar currentPage={currentPage} onNavigate={onNavigate} />

      <main className="relative z-10 flex flex-col items-center px-4 py-12 gap-8">
        <div className="text-center animate-fade-in-up">
          <h1
            className="font-playfair"
            style={{ fontSize: "clamp(2rem, 5vw, 3rem)", color: "#1E1A1A" }}
          >
            🎂 Cut the Cake!
          </h1>
          <p
            className="font-poppins mt-2"
            style={{ color: "#3A2F2F", opacity: 0.75 }}
          >
            Click or drag on the cake to cut it! ✨
          </p>
        </div>

        {/* Using <button> for the interactive cake area — semantic element */}
        <button
          type="button"
          className="bday-card p-8 flex flex-col items-center gap-6 animate-fade-in-up cursor-pointer select-none"
          style={{
            animationDelay: "0.2s",
            maxWidth: "420px",
            width: "100%",
            background: "rgba(255,241,238,0.85)",
            border: "1px solid #E8C7C7",
            borderRadius: "20px",
            textAlign: "center",
          }}
          onClick={handleCut}
          onMouseDown={() => {
            isDragging.current = true;
          }}
          onMouseUp={() => {
            isDragging.current = false;
          }}
          onMouseMove={handleMouseMove}
          onTouchStart={() => {
            if (!isCut) handleCut();
          }}
          data-ocid="cutting.canvas_target"
        >
          <p
            className="font-poppins text-sm"
            style={{ color: "#CDB7F1", marginBottom: "-0.5rem" }}
          >
            {isCut ? "🎉 Perfect cut!" : "👆 Click or drag to cut!"}
          </p>

          <div style={{ position: "relative" }}>
            {cutProgress > 0 && (
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "3px",
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(255,200,200,0.7) 100%)",
                  height: `${cutProgress * 1.7}px`,
                  zIndex: 10,
                  borderRadius: "2px",
                  boxShadow: "0 0 8px rgba(228,106,122,0.6)",
                  transition: "height 0.15s ease",
                }}
              />
            )}

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              {/* Tier 1 candles — hardcoded to avoid index keys */}
              <div
                style={{ display: "flex", gap: "12px", marginBottom: "4px" }}
              >
                <span style={{ fontSize: "20px" }}>🕯️</span>
                <span style={{ fontSize: "20px" }}>🕯️</span>
                <span style={{ fontSize: "20px" }}>🕯️</span>
                <span style={{ fontSize: "20px" }}>🕯️</span>
                <span style={{ fontSize: "20px" }}>🕯️</span>
              </div>
              <div
                style={{
                  width: "160px",
                  height: "44px",
                  background: isCut
                    ? "linear-gradient(90deg, #FFD1DC 0%, #FFD1DC 45%, #FFDAC1 55%, #FFDAC1 100%)"
                    : "linear-gradient(180deg, #FFD1DC 0%, #FFB6C1 100%)",
                  borderRadius: "8px 8px 0 0",
                  border: "2px solid #E8C7C7",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.7rem",
                  color: "#E46A7A",
                  fontFamily: "'Playfair Display', serif",
                  fontStyle: "italic",
                }}
              >
                Happy Birthday Pihu! 🎂
              </div>
              {/* Tier 2 — hardcoded decor */}
              <div
                style={{
                  width: "210px",
                  height: "54px",
                  background:
                    "linear-gradient(180deg, #FBE6EA 0%, #F7D6DE 100%)",
                  border: "2px solid #E8C7C7",
                  borderTop: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-around",
                  padding: "0 10px",
                }}
              >
                <span style={{ fontSize: "14px" }}>💖</span>
                <span style={{ fontSize: "14px" }}>🌸</span>
                <span style={{ fontSize: "14px" }}>💕</span>
                <span style={{ fontSize: "14px" }}>🌸</span>
                <span style={{ fontSize: "14px" }}>💖</span>
                <span style={{ fontSize: "14px" }}>🌸</span>
                <span style={{ fontSize: "14px" }}>💕</span>
              </div>
              {/* Tier 3 — hardcoded decor */}
              <div
                style={{
                  width: "270px",
                  height: "64px",
                  background:
                    "linear-gradient(180deg, #DCCEF2 0%, #CDB7F1 100%)",
                  borderRadius: "0 0 14px 14px",
                  border: "2px solid #E8C7C7",
                  borderTop: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                }}
              >
                <span style={{ fontSize: "22px" }}>✨</span>
                <span style={{ fontSize: "22px" }}>🎂</span>
                <span style={{ fontSize: "22px" }}>💜</span>
                <span style={{ fontSize: "22px" }}>🎂</span>
                <span style={{ fontSize: "22px" }}>✨</span>
              </div>
              <div
                style={{
                  width: "310px",
                  height: "14px",
                  background:
                    "linear-gradient(180deg, #E8C7C7 0%, #D4A0A0 100%)",
                  borderRadius: "0 0 20px 20px",
                }}
              />
            </div>
          </div>

          {!isCut && (
            <div style={{ width: "100%", maxWidth: "280px" }}>
              <div
                style={{
                  background: "rgba(232,199,199,0.4)",
                  borderRadius: "9999px",
                  height: "8px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${cutProgress}%`,
                    background:
                      "linear-gradient(90deg, #E46A7A 0%, #D79AA6 100%)",
                    borderRadius: "9999px",
                    transition: "width 0.15s ease",
                  }}
                />
              </div>
              <p
                className="font-poppins text-center mt-1 text-xs"
                style={{ color: "#D79AA6" }}
              >
                Cutting... {cutProgress}%
              </p>
            </div>
          )}
        </button>

        {showText && (
          <div className="flex flex-col items-center gap-6 animate-fade-in-up">
            <div
              className="bday-card p-6 text-center max-w-md"
              data-ocid="cutting.card"
            >
              <p
                className="font-playfair"
                style={{
                  fontSize: "clamp(1rem, 4vw, 1.3rem)",
                  color: "#1E1A1A",
                  lineHeight: 1.7,
                }}
              >
                कट करो केक, लेकिन दिल मत काटना 😭❤️
              </p>
              <div className="text-3xl mt-3">🎉 🎂 🎊 🎈 🎉</div>
            </div>
            <button
              type="button"
              className="bday-btn text-lg px-10 py-4"
              onClick={onNext}
              data-ocid="cutting.primary_button"
            >
              One more thing... 🎁
            </button>
          </div>
        )}
      </main>

      <footer
        className="relative z-10 text-center py-8"
        style={{ color: "#D79AA6", fontSize: "0.8rem" }}
      >
        © {new Date().getFullYear()}. Built with ❤️ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#CDB7F1" }}
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
