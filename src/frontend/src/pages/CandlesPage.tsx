import { useCallback, useRef, useState } from "react";
import FloatingHearts from "../components/FloatingHearts";
import Navbar from "../components/Navbar";

type Page = "loading" | "countdown" | "candles" | "cutting" | "quiz" | "letter";

interface CandlesPageProps {
  onNext: () => void;
  onNavigate: (page: Page) => void;
  currentPage: Page;
}

const CANDLE_COLORS = ["#FF9AA2", "#FFB7B2", "#FFDAC1", "#E2F0CB", "#B5EAD7"];

interface CandleState {
  id: string;
  lit: boolean;
  smoking: boolean;
}

const INITIAL_CANDLES: CandleState[] = [
  { id: "c1", lit: true, smoking: false },
  { id: "c2", lit: true, smoking: false },
  { id: "c3", lit: true, smoking: false },
  { id: "c4", lit: true, smoking: false },
  { id: "c5", lit: true, smoking: false },
];

export default function CandlesPage({
  onNext,
  onNavigate,
  currentPage,
}: CandlesPageProps) {
  const [candles, setCandles] = useState<CandleState[]>(INITIAL_CANDLES);
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState("");
  const [showWish, setShowWish] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);

  const blownCount = candles.filter((c) => !c.lit).length;
  const allBlown = blownCount === 5;

  const blowCandleById = useCallback((id: string) => {
    setCandles((prev) => {
      const next = prev.map((c) =>
        c.id === id && c.lit ? { ...c, lit: false, smoking: true } : c,
      );
      setTimeout(() => {
        setCandles((p) =>
          p.map((c) => (c.id === id ? { ...c, smoking: false } : c)),
        );
      }, 1200);
      return next;
    });
  }, []);

  const blowAll = useCallback(() => {
    const litCandles = candles.filter((c) => c.lit);
    litCandles.forEach((c, i) => {
      setTimeout(() => blowCandleById(c.id), i * 150);
    });
  }, [candles, blowCandleById]);

  const startMic = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioContextClass =
        window.AudioContext ||
        (window as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioContextClass) return;

      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      setMicActive(true);
      setMicError("");

      let lastBlowTime = 0;
      const check = () => {
        const data = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;

        const now = Date.now();
        if (avg > 55 && now - lastBlowTime > 600) {
          lastBlowTime = now;
          setCandles((prev) => {
            const firstLit = prev.find((c) => c.lit);
            if (!firstLit) return prev;
            const next = prev.map((c) =>
              c.id === firstLit.id ? { ...c, lit: false, smoking: true } : c,
            );
            setTimeout(() => {
              setCandles((p) =>
                p.map((c) =>
                  c.id === firstLit.id ? { ...c, smoking: false } : c,
                ),
              );
            }, 1200);
            return next;
          });
        }
        rafRef.current = requestAnimationFrame(check);
      };
      check();
    } catch {
      setMicError("Microphone access denied. Click candles to blow them! 😊");
    }
  }, []);

  const stopMic = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
    }
    audioCtxRef.current?.close();
    setMicActive(false);
  }, []);

  const handleAllBlown = useCallback(() => {
    if (micActive) stopMic();
    setShowWish(true);
  }, [micActive, stopMic]);

  return (
    <div className="bday-page">
      <FloatingHearts count={8} includeSparkles={false} />
      <Navbar currentPage={currentPage} onNavigate={onNavigate} />

      <main className="relative z-10 flex flex-col items-center px-4 py-12 gap-8">
        <div className="text-center animate-fade-in-up">
          <h1
            className="font-playfair"
            style={{ fontSize: "clamp(2rem, 5vw, 3rem)", color: "#1E1A1A" }}
          >
            🕯️ Make a Wish!
          </h1>
          <p
            className="font-poppins mt-2"
            style={{ color: "#3A2F2F", opacity: 0.75 }}
          >
            Blow the candles by speaking into your mic, or click each one!
          </p>
        </div>

        <div
          className="bday-card p-8 flex flex-col items-center gap-4 animate-fade-in-up"
          style={{ animationDelay: "0.2s", width: "100%", maxWidth: "480px" }}
        >
          {/* Candles row — keyed by stable candle ID */}
          <div className="flex gap-4 items-end mb-2">
            {candles.map((candle, i) => (
              <button
                type="button"
                key={candle.id}
                className="candle-wrapper"
                onClick={() => blowCandleById(candle.id)}
                title="Click to blow!"
                data-ocid={`candles.item.${i + 1}`}
                style={{
                  background: "none",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  {candle.lit && <div className="candle-flame" />}
                  {candle.smoking && <div className="candle-smoke" />}
                  {candle.lit && <div className="candle-wick" />}
                  <div
                    className="candle-body"
                    style={{
                      background: `linear-gradient(180deg, ${CANDLE_COLORS[i]}cc 0%, ${CANDLE_COLORS[i]} 100%)`,
                      height: `${48 + i * 4}px`,
                      width: "16px",
                    }}
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Cake tiers — hardcoded to avoid index key issues */}
          <div className="flex flex-col items-center gap-0">
            <div
              style={{
                width: "140px",
                height: "40px",
                background: "linear-gradient(180deg, #FFD1DC 0%, #FFB6C1 100%)",
                borderRadius: "8px 8px 0 0",
                border: "2px solid #E8C7C7",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.65rem",
                color: "#E46A7A",
                fontFamily: "'Playfair Display', serif",
              }}
            >
              Happy Birthday!
            </div>
            <div
              style={{
                width: "190px",
                height: "50px",
                background: "linear-gradient(180deg, #FBE6EA 0%, #F7D6DE 100%)",
                border: "2px solid #E8C7C7",
                borderTop: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
              }}
            >
              <span style={{ fontSize: "14px" }}>💖</span>
              <span style={{ fontSize: "14px" }}>🌸</span>
              <span style={{ fontSize: "14px" }}>💕</span>
              <span style={{ fontSize: "14px" }}>🌸</span>
              <span style={{ fontSize: "14px" }}>💖</span>
            </div>
            <div
              style={{
                width: "250px",
                height: "60px",
                background: "linear-gradient(180deg, #DCCEF2 0%, #CDB7F1 100%)",
                borderRadius: "0 0 12px 12px",
                border: "2px solid #E8C7C7",
                borderTop: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ fontSize: "1.5rem" }}>🎂✨🎂</span>
            </div>
            <div
              style={{
                width: "290px",
                height: "12px",
                background: "linear-gradient(180deg, #E8C7C7 0%, #D4A0A0 100%)",
                borderRadius: "0 0 20px 20px",
              }}
            />
          </div>

          {/* Candle status — keyed by stable candle ID */}
          <div className="text-center">
            <p
              className="font-poppins font-semibold"
              style={{ color: "#D79AA6", fontSize: "1.1rem" }}
            >
              {blownCount}/5 candles blown 🕯️
            </p>
            <div className="flex gap-2 mt-2 justify-center">
              {candles.map((c) => (
                <span key={c.id} style={{ fontSize: "1.2rem" }}>
                  {c.lit ? "🕯️" : "💨"}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div
          className="flex flex-col items-center gap-3 animate-fade-in-up"
          style={{ animationDelay: "0.4s" }}
        >
          {!micActive ? (
            <button
              type="button"
              className="bday-btn"
              onClick={startMic}
              data-ocid="candles.primary_button"
            >
              🎤 Use Microphone to Blow
            </button>
          ) : (
            <button
              type="button"
              className="bday-btn bday-btn-outline"
              onClick={stopMic}
              data-ocid="candles.secondary_button"
            >
              🔴 Stop Microphone
            </button>
          )}
          {micActive && (
            <p
              className="font-poppins text-sm animate-pulse"
              style={{ color: "#E46A7A" }}
            >
              🎙️ Listening... Blow hard! 💨
            </p>
          )}
          {micError && (
            <p className="font-poppins text-sm" style={{ color: "#D79AA6" }}>
              {micError}
            </p>
          )}
          <button
            type="button"
            className="bday-btn bday-btn-outline"
            onClick={blowAll}
            data-ocid="candles.delete_button"
          >
            💨 Blow All Candles
          </button>
          {allBlown && !showWish && (
            <button
              type="button"
              className="bday-btn animate-bounce-in"
              onClick={handleAllBlown}
              data-ocid="candles.confirm_button"
            >
              See My Wish! 🌟
            </button>
          )}
        </div>
      </main>

      {showWish && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(255,246,242,0.92)",
            backdropFilter: "blur(8px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 200,
            padding: "1.5rem",
            gap: "1.5rem",
          }}
          data-ocid="candles.modal"
        >
          <div className="animate-heart-burst text-6xl">💝</div>
          <div className="bday-card p-8 text-center max-w-md">
            <h2
              className="font-playfair"
              style={{
                fontSize: "clamp(1.5rem, 4vw, 2rem)",
                color: "#1E1A1A",
                marginBottom: "1rem",
              }}
            >
              Wish made?
            </h2>
            <p
              className="font-poppins"
              style={{ color: "#3A2F2F", fontSize: "1.1rem", lineHeight: 1.7 }}
            >
              I hope it includes me 😌❤️
            </p>
            <div className="text-3xl mt-4">💖 💫 💖</div>
          </div>
          <button
            type="button"
            className="bday-btn text-lg px-10 py-4"
            onClick={onNext}
            data-ocid="candles.open_modal_button"
          >
            Next Surprise 🎁
          </button>
        </div>
      )}
    </div>
  );
}
