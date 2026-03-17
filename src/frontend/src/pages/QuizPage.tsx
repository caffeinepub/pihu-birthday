import { useState } from "react";
import FloatingHearts from "../components/FloatingHearts";
import Navbar from "../components/Navbar";

type Page = "loading" | "countdown" | "candles" | "cutting" | "quiz" | "letter";

interface QuizPageProps {
  onNext: () => void;
  onNavigate: (page: Page) => void;
  currentPage: Page;
}

interface Question {
  id: string;
  q: string;
  options: string[];
  responses: string[];
}

const QUESTIONS: Question[] = [
  {
    id: "q1",
    q: "Tumhara favourite time pass kya hai? 😄",
    options: ["A) Aapko miss karna", "B) Netflix", "C) Khana", "D) Sona"],
    responses: [
      "Liver ho tum... mera jigra ho 😭❤️",
      "Netflix + chill? Mujhe bhi bulao 😌",
      "Khana ya mujhe? Dono sahi hain 😌🍕",
      "Sona? Main bhi sapne mein aata hoon na 😏💤",
    ],
  },
  {
    id: "q2",
    q: "Hum dono mein zyada cute kaun? 🥺",
    options: ["A) Tum", "B) Main", "C) Dono", "D) Sirf tum"],
    responses: [
      "Sahi jawab! Par main bhi cute hoon thoda 😌",
      "Correct! 10/10 for self-awareness 💖",
      "Honestly... agreed. We're both adorable 🥰",
      "Aww! Extra marks for honesty 💕",
    ],
  },
  {
    id: "q3",
    q: "Agar life ek movie hoti, toh tum kya hoti? 🎬",
    options: ["A) Hero", "B) Heroine", "C) Main villain", "D) Interval"],
    responses: [
      "Hero? But heroine toh hoti hi tum ho 💖",
      "Heroine to ho hi tum 💖 Sabka dil jeeta hai tumne",
      "Villain? Cutie villain! Dil toh churaya hai tumne 😭",
      "Interval? Matlab break nahi le sakte tumse! 😤💕",
    ],
  },
  {
    id: "q4",
    q: "Tumhara mood kab best hota hai? ✨",
    options: ["A) Subah", "B) Raat", "C) Jab main hoon", "D) Kabhi nahi"],
    responses: [
      "Subah wali Pihu bhi cute hoti hai 🌅💕",
      "Raat ko late night talks? My favourite too 🌙",
      "Sahi pakda! Main hi sab thik karta hoon 😌",
      "Kabhi nahi? Main hoon na, mood fix ho jaata hai 😤❤️",
    ],
  },
  {
    id: "q5",
    q: "Hum dono ki chemistry kaisi hai? ⚗️",
    options: [
      "A) Explosive",
      "B) Sweet",
      "C) Toxic (but cute)",
      "D) Off the charts",
    ],
    responses: [
      "Tum WiFi ho kya? Connection full strong 😌📶",
      "Sweet like gulab jamun 🍮 Mitha sa pyaar!",
      "Toxic but cute? Main accept karta hoon 😭❤️",
      "Tum bina life buffering ho jaati hai 😭",
    ],
  },
];

export default function QuizPage({
  onNext,
  onNavigate,
  currentPage,
}: QuizPageProps) {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [flirtyMsg, setFlirtyMsg] = useState("");
  const [showFlirty, setShowFlirty] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleAnswer = (optIndex: number) => {
    if (selectedIndex !== null) return;
    setSelectedIndex(optIndex);
    const msg =
      QUESTIONS[currentQ].responses[optIndex] || "Aww, that's so you! 💕";
    setFlirtyMsg(msg);
    setShowFlirty(true);

    const isGoodAnswer = optIndex === 0 || optIndex === 3;
    if (isGoodAnswer) setScore((s) => s + 1);

    setTimeout(() => {
      setShowFlirty(false);
      setTimeout(() => {
        if (currentQ + 1 >= QUESTIONS.length) {
          setIsComplete(true);
        } else {
          setCurrentQ((q) => q + 1);
          setSelectedIndex(null);
        }
      }, 300);
    }, 2200);
  };

  const q = QUESTIONS[currentQ];

  return (
    <div className="bday-page">
      <FloatingHearts count={6} includeSparkles={false} />
      <Navbar currentPage={currentPage} onNavigate={onNavigate} />

      <main className="relative z-10 flex flex-col items-center px-4 py-12 gap-8">
        <div className="text-center animate-fade-in-up">
          <h1
            className="font-playfair"
            style={{ fontSize: "clamp(2rem, 5vw, 3rem)", color: "#1E1A1A" }}
          >
            🎮 Fun Quiz!
          </h1>
          <p
            className="font-poppins mt-2"
            style={{ color: "#3A2F2F", opacity: 0.75 }}
          >
            Just for fun, no wrong answers (except all of them) 😌
          </p>
        </div>

        {!isComplete ? (
          <div
            className="bday-card p-8 w-full max-w-xl animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
            data-ocid="quiz.card"
          >
            {/* Progress indicators using question IDs as keys */}
            <div className="flex gap-1 mb-6">
              {QUESTIONS.map((question, i) => (
                <div
                  key={question.id}
                  style={{
                    flex: 1,
                    height: "6px",
                    borderRadius: "9999px",
                    background:
                      i < currentQ
                        ? "linear-gradient(90deg, #D79AA6, #CDB7F1)"
                        : i === currentQ
                          ? "rgba(215,154,166,0.4)"
                          : "rgba(232,199,199,0.3)",
                    transition: "background 0.3s",
                  }}
                />
              ))}
            </div>

            <p
              className="font-poppins text-xs mb-1"
              style={{
                color: "#D79AA6",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              Question {currentQ + 1} of {QUESTIONS.length}
            </p>

            <h2
              className="font-playfair mb-6"
              style={{
                fontSize: "clamp(1.1rem, 3vw, 1.4rem)",
                color: "#1E1A1A",
                lineHeight: 1.5,
              }}
            >
              {q.q}
            </h2>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {q.options.map((opt, i) => (
                <button
                  type="button"
                  key={opt}
                  className={`quiz-option ${selectedIndex === i ? "selected" : ""}`}
                  onClick={() => handleAnswer(i)}
                  disabled={selectedIndex !== null}
                  data-ocid={`quiz.item.${i + 1}`}
                >
                  {opt}
                </button>
              ))}
            </div>

            {showFlirty && (
              <div
                className="mt-6 p-4 text-center animate-bounce-in"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(215,154,166,0.15) 0%, rgba(205,183,241,0.15) 100%)",
                  borderRadius: "12px",
                  border: "1px solid #E8C7C7",
                }}
                data-ocid="quiz.success_state"
              >
                <p
                  className="font-playfair"
                  style={{
                    fontSize: "1.05rem",
                    color: "#1E1A1A",
                    fontStyle: "italic",
                  }}
                >
                  {flirtyMsg}
                </p>
              </div>
            )}
          </div>
        ) : (
          <div
            className="bday-card p-8 text-center w-full max-w-xl animate-bounce-in"
            data-ocid="quiz.success_state"
          >
            <div className="text-5xl mb-4">🏆</div>
            <h2
              className="font-playfair mb-3"
              style={{ fontSize: "clamp(1.5rem, 4vw, 2rem)", color: "#1E1A1A" }}
            >
              Your Score: {score}/5
            </h2>
            {/* Hardcoded score stars — no index keys needed */}
            <div
              className="flex justify-center gap-1 mb-4"
              style={{ fontSize: "1.5rem" }}
            >
              <span>{score > 0 ? "💖" : "🤍"}</span>
              <span>{score > 1 ? "💖" : "🤍"}</span>
              <span>{score > 2 ? "💖" : "🤍"}</span>
              <span>{score > 3 ? "💖" : "🤍"}</span>
              <span>{score > 4 ? "💖" : "🤍"}</span>
            </div>
            <p
              className="font-playfair"
              style={{
                fontSize: "1.1rem",
                color: "#3A2F2F",
                fontStyle: "italic",
                lineHeight: 1.7,
              }}
            >
              No matter the score, you are 10/10 for me 💖
            </p>
            <p
              className="font-poppins mt-3 text-sm"
              style={{ color: "#CDB7F1" }}
            >
              Always and forever ✨
            </p>
            <button
              type="button"
              className="bday-btn mt-6 px-8 py-3"
              onClick={onNext}
              data-ocid="quiz.primary_button"
            >
              Continue to my letter... 💌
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
