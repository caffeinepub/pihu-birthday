import { useEffect, useState } from "react";
import FloatingHearts from "../components/FloatingHearts";
import Navbar from "../components/Navbar";

type Page = "loading" | "countdown" | "candles" | "cutting" | "quiz" | "letter";

interface CountdownPageProps {
  onNext: () => void;
  onNavigate: (page: Page) => void;
  currentPage: Page;
}

function getNextBirthday(): Date {
  const now = new Date();
  const year = now.getFullYear();
  let birthday = new Date(year, 2, 18, 0, 0, 0);
  if (birthday.getTime() <= now.getTime()) {
    birthday = new Date(year + 1, 2, 18, 0, 0, 0);
  }
  return birthday;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(target: Date): TimeLeft {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  return { days, hours, minutes, seconds };
}

function CountdownBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="countdown-box" data-ocid="countdown.panel">
      <div
        className="font-playfair bday-gradient-text"
        style={{
          fontSize: "clamp(2.5rem, 6vw, 3.5rem)",
          fontWeight: 700,
          lineHeight: 1,
        }}
      >
        {String(value).padStart(2, "0")}
      </div>
      <div
        className="font-poppins mt-1"
        style={{
          fontSize: "0.75rem",
          color: "#D79AA6",
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          fontWeight: 600,
        }}
      >
        {label}
      </div>
    </div>
  );
}

export default function CountdownPage({
  onNext,
  onNavigate,
  currentPage,
}: CountdownPageProps) {
  const [target] = useState(getNextBirthday);
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(target));
  const [dimmed, setDimmed] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(target));
      setDimmed(true);
      setTimeout(() => setDimmed(false), 100);
    }, 1000);
    return () => clearInterval(interval);
  }, [target]);

  const birthdayStr = target.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="bday-page">
      <FloatingHearts count={14} includeSparkles />
      <Navbar currentPage={currentPage} onNavigate={onNavigate} />

      <main className="relative z-10 flex flex-col items-center px-4 py-16 gap-12">
        <div
          className="text-center max-w-2xl animate-fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="text-4xl mb-4">💖</div>
          <h1
            className="font-playfair text-center mb-4"
            style={{
              fontSize: "clamp(2rem, 6vw, 3.5rem)",
              color: "#1E1A1A",
              lineHeight: 1.2,
            }}
          >
            Something special is waiting
            <br />
            <span className="bday-gradient-text-warm">for you Pihu 💖</span>
          </h1>
          <p
            className="font-poppins"
            style={{ color: "#3A2F2F", opacity: 0.75, fontSize: "1.05rem" }}
          >
            Her birthday is on{" "}
            <strong style={{ color: "#D79AA6" }}>{birthdayStr}</strong>
          </p>
        </div>

        <div
          className="bday-card p-8 w-full max-w-xl animate-fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          <div
            className="font-playfair text-center mb-6"
            style={{ fontSize: "1.2rem", color: "#3A2F2F" }}
          >
            ⏳ Countdown to her big day
          </div>
          <div
            className="grid grid-cols-4 gap-3"
            style={{ opacity: dimmed ? 0.85 : 1, transition: "opacity 0.1s" }}
          >
            <CountdownBox value={timeLeft.days} label="Days" />
            <CountdownBox value={timeLeft.hours} label="Hours" />
            <CountdownBox value={timeLeft.minutes} label="Minutes" />
            <CountdownBox value={timeLeft.seconds} label="Seconds" />
          </div>
          <p
            className="font-poppins text-center mt-5 text-sm"
            style={{ color: "#CDB7F1" }}
          >
            ✨ Every second counts... just like you do 💫
          </p>
        </div>

        <div
          className="flex flex-col items-center gap-4 animate-fade-in-up"
          style={{ animationDelay: "0.6s" }}
        >
          <button
            type="button"
            className="bday-btn text-lg px-10 py-4"
            onClick={onNext}
            data-ocid="countdown.primary_button"
          >
            Enter if you&apos;re ready 👀
          </button>
          <p className="font-poppins text-sm" style={{ color: "#D79AA6" }}>
            (Are you though? 😌)
          </p>
        </div>

        <div className="text-center text-2xl" style={{ opacity: 0.6 }}>
          ✨ 🌸 💕 🌸 ✨
        </div>
      </main>

      <footer
        className="relative z-10 text-center py-8"
        style={{ color: "#D79AA6", fontSize: "0.8rem" }}
      >
        © {new Date().getFullYear()}. Built with love using{" "}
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
