import { useEffect, useMemo, useRef, useState } from "react";
import Navbar from "../components/Navbar";

type Page = "loading" | "countdown" | "candles" | "cutting" | "quiz" | "letter";

interface LetterPageProps {
  onNavigate: (page: Page) => void;
  currentPage: Page;
}

const DEFAULT_LETTER = `My Dearest Pihu,

From the moment you walked into my life, everything became more colorful.
Your laugh is my favorite sound, your smile is my favorite view.

You deserve all the happiness in this world, and I just want to be the reason
behind at least some of it.

Thank you for every memory, every joke, every late-night conversation.

Happy Birthday Pihu, you mean more than you know ❤️`;

interface Petal {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
}

function FloatingPetals() {
  const petals = useMemo<Petal[]>(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: `${(i * 8.1 + 3) % 96}%`,
      size: 10 + (i % 4) * 4,
      duration: 8 + (i % 5) * 2,
      delay: i * 0.9,
    }));
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0 }}
    >
      {petals.map((p) => (
        <div
          key={p.id}
          className="absolute animate-float-petal"
          style={{
            left: p.left,
            top: "-5%",
            fontSize: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          🌸
        </div>
      ))}
    </div>
  );
}

function getYouTubeEmbedUrl(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([^&\s?]+)/,
  );
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

export default function LetterPage({
  onNavigate,
  currentPage,
}: LetterPageProps) {
  const [letterText, setLetterText] = useState(DEFAULT_LETTER);
  const [isEditing, setIsEditing] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [youtubeInput, setYoutubeInput] = useState("");
  const [embedUrl, setEmbedUrl] = useState("");
  const typeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!isEditing) {
      setDisplayedText("");
      setIsTyping(true);
      let i = 0;
      typeIntervalRef.current = setInterval(() => {
        i++;
        setDisplayedText(letterText.slice(0, i));
        if (i >= letterText.length) {
          if (typeIntervalRef.current) clearInterval(typeIntervalRef.current);
          setIsTyping(false);
        }
      }, 28);
      return () => {
        if (typeIntervalRef.current) clearInterval(typeIntervalRef.current);
      };
    }
  }, [isEditing, letterText]);

  const handleSave = () => setIsEditing(false);

  const handleEmbed = () => {
    const url = getYouTubeEmbedUrl(youtubeInput);
    if (url) setEmbedUrl(url);
  };

  return (
    <div className="bday-page">
      <FloatingPetals />
      <Navbar currentPage={currentPage} onNavigate={onNavigate} />

      <main className="relative z-10 flex flex-col items-center px-4 py-12 gap-8">
        <div className="text-center animate-fade-in-up">
          <h1
            className="font-playfair"
            style={{ fontSize: "clamp(2rem, 5vw, 3rem)", color: "#1E1A1A" }}
          >
            💌 A Letter For You
          </h1>
          <p
            className="font-poppins mt-2"
            style={{ color: "#3A2F2F", opacity: 0.75 }}
          >
            From the heart, just for Pihu 🌸
          </p>
        </div>

        <div
          className="w-full max-w-2xl animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="flex justify-end mb-3">
            {isEditing ? (
              <button
                type="button"
                className="bday-btn px-5 py-2 text-sm"
                onClick={handleSave}
                data-ocid="letter.save_button"
              >
                💾 Save Letter
              </button>
            ) : (
              <button
                type="button"
                className="bday-btn bday-btn-outline px-5 py-2 text-sm"
                onClick={() => setIsEditing(true)}
                data-ocid="letter.edit_button"
              >
                ✏️ Edit Letter
              </button>
            )}
          </div>

          <div className="letter-paper" data-ocid="letter.panel">
            <div className="text-center mb-6" style={{ fontSize: "2rem" }}>
              💌
            </div>

            {isEditing ? (
              <textarea
                className="w-full font-playfair"
                value={letterText}
                onChange={(e) => setLetterText(e.target.value)}
                rows={14}
                style={{
                  background: "transparent",
                  border: "1px dashed #D79AA6",
                  borderRadius: "8px",
                  padding: "1rem",
                  fontSize: "clamp(0.9rem, 2.5vw, 1rem)",
                  color: "#3A2F2F",
                  resize: "vertical",
                  outline: "none",
                  lineHeight: 1.9,
                  fontStyle: "italic",
                  width: "100%",
                }}
                data-ocid="letter.textarea"
              />
            ) : (
              <div
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(0.9rem, 2.5vw, 1rem)",
                  color: "#3A2F2F",
                  lineHeight: 1.9,
                  fontStyle: "italic",
                  whiteSpace: "pre-wrap",
                  minHeight: "200px",
                }}
              >
                {displayedText}
                {isTyping && (
                  <span
                    className="animate-typewriter-cursor"
                    style={{
                      display: "inline-block",
                      width: "2px",
                      height: "1.1em",
                      background: "#D79AA6",
                      marginLeft: "2px",
                      verticalAlign: "middle",
                    }}
                  />
                )}
              </div>
            )}

            <div
              className="text-center mt-8"
              style={{ borderTop: "1px dashed #E8C7C7", paddingTop: "1.5rem" }}
            >
              <p
                className="font-playfair"
                style={{
                  fontSize: "1.05rem",
                  color: "#E46A7A",
                  fontStyle: "italic",
                }}
              >
                Happy Birthday Pihu, you mean more than you know ❤️
              </p>
              <div className="mt-3" style={{ fontSize: "1.5rem" }}>
                💖 🌸 💕 🌸 💖
              </div>
            </div>
          </div>
        </div>

        {/* YouTube embed */}
        <div
          className="bday-card p-6 w-full max-w-2xl animate-fade-in-up"
          style={{ animationDelay: "0.4s" }}
        >
          <h3
            className="font-playfair mb-4"
            style={{ fontSize: "1.2rem", color: "#1E1A1A" }}
          >
            🎬 Add a Special Video
          </h3>
          <div className="flex gap-2 flex-col sm:flex-row">
            <input
              type="text"
              value={youtubeInput}
              onChange={(e) => setYoutubeInput(e.target.value)}
              placeholder="Paste YouTube URL here..."
              className="font-poppins flex-1"
              style={{
                background: "rgba(255,246,242,0.8)",
                border: "1px solid #E8C7C7",
                borderRadius: "12px",
                padding: "0.6rem 1rem",
                fontSize: "0.9rem",
                color: "#3A2F2F",
                outline: "none",
              }}
              data-ocid="letter.input"
            />
            <button
              type="button"
              className="bday-btn px-5 py-2"
              onClick={handleEmbed}
              data-ocid="letter.submit_button"
            >
              Embed ▶️
            </button>
          </div>
          {embedUrl && (
            <div
              className="mt-4 rounded-xl overflow-hidden"
              style={{ aspectRatio: "16/9" }}
            >
              <iframe
                src={embedUrl}
                title="Special video for Pihu"
                width="100%"
                height="100%"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ border: "none" }}
              />
            </div>
          )}
        </div>

        {/* Final section */}
        <div
          className="bday-card p-8 text-center w-full max-w-xl animate-fade-in-up"
          style={{ animationDelay: "0.6s" }}
        >
          <div className="text-4xl mb-4">🎂✨🎂</div>
          <h2
            className="font-playfair"
            style={{
              fontSize: "clamp(1.3rem, 4vw, 1.8rem)",
              color: "#1E1A1A",
              marginBottom: "1rem",
            }}
          >
            Happy Birthday, Pihu! 🎉
          </h2>
          <p
            className="font-poppins"
            style={{ color: "#3A2F2F", opacity: 0.8, lineHeight: 1.7 }}
          >
            Wishing you the most beautiful day,
            <br />
            filled with love, laughter, and cake 🎂
          </p>
          <div className="mt-4" style={{ fontSize: "2rem" }}>
            💖 💫 💖 💫 💖
          </div>
          <button
            type="button"
            className="bday-btn mt-6 px-8 py-3"
            onClick={() => onNavigate("countdown")}
            data-ocid="letter.secondary_button"
          >
            🔁 Start Over
          </button>
        </div>
      </main>

      <footer
        className="relative z-10 text-center py-8"
        style={{ color: "#D79AA6", fontSize: "0.8rem" }}
      >
        Made with love for Pihu | © {new Date().getFullYear()} |{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#CDB7F1" }}
        >
          caffeine.ai
        </a>{" "}
        ❤️
      </footer>
    </div>
  );
}
