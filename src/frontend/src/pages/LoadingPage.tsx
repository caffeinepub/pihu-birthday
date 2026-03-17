import { useEffect, useState } from "react";
import FloatingHearts from "../components/FloatingHearts";

interface LoadingPageProps {
  onNext: () => void;
}

export default function LoadingPage({ onNext }: LoadingPageProps) {
  const [progress, setProgress] = useState(0);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowText(true), 400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onNext, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 55);
    return () => clearInterval(interval);
  }, [onNext]);

  return (
    <div
      className="bday-page flex flex-col items-center justify-center"
      style={{ minHeight: "100vh" }}
    >
      <FloatingHearts count={16} includeSparkles />

      <div className="relative z-10 flex flex-col items-center gap-8 px-6">
        {showText && (
          <>
            <div
              className="animate-fade-in-up"
              style={{ animationDelay: "0s" }}
            >
              <h1
                className="font-playfair text-7xl md:text-8xl text-center"
                style={{ color: "#1E1A1A" }}
              >
                Pihu
              </h1>
            </div>

            <div
              className="animate-fade-in-up text-6xl"
              style={{ animationDelay: "0.3s", opacity: 0 }}
            >
              💖
            </div>

            <div
              className="animate-fade-in-up text-center"
              style={{ animationDelay: "0.5s", opacity: 0 }}
            >
              <p
                className="font-poppins text-lg"
                style={{ color: "#3A2F2F", opacity: 0.8 }}
              >
                Something magical is loading just for you...
              </p>
            </div>
          </>
        )}

        <div
          className="w-72 md:w-96 animate-fade-in"
          style={{ animationDelay: "0.8s", opacity: 0 }}
        >
          <div
            style={{
              background: "rgba(255,241,238,0.8)",
              borderRadius: "9999px",
              height: "12px",
              overflow: "hidden",
              border: "1px solid #E8C7C7",
              boxShadow: "0 2px 12px rgba(215,154,166,0.3)",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${progress}%`,
                background: "linear-gradient(90deg, #D79AA6 0%, #CDB7F1 100%)",
                borderRadius: "9999px",
                transition: "width 0.1s ease",
              }}
            />
          </div>
          <p
            className="font-poppins text-center mt-3 text-sm"
            style={{ color: "#D79AA6" }}
          >
            {progress < 100 ? `Loading... ${progress}%` : "Ready! 🎉"}
          </p>
        </div>
      </div>
    </div>
  );
}
