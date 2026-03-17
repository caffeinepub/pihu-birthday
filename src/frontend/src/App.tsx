import { useCallback, useState } from "react";
import MusicPlayer from "./components/MusicPlayer";
import CandlesPage from "./pages/CandlesPage";
import CountdownPage from "./pages/CountdownPage";
import CuttingPage from "./pages/CuttingPage";
import LetterPage from "./pages/LetterPage";
import LoadingPage from "./pages/LoadingPage";
import QuizPage from "./pages/QuizPage";

type Page = "loading" | "countdown" | "candles" | "cutting" | "quiz" | "letter";

export default function App() {
  const [page, setPage] = useState<Page>("loading");
  const [visible, setVisible] = useState(true);

  const navigateTo = useCallback((next: Page) => {
    setVisible(false);
    setTimeout(() => {
      setPage(next);
      setVisible(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 400);
  }, []);

  return (
    <div
      className="page-transition"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
      }}
    >
      {page === "loading" && (
        <LoadingPage onNext={() => navigateTo("countdown")} />
      )}
      {page === "countdown" && (
        <CountdownPage
          onNext={() => navigateTo("candles")}
          onNavigate={navigateTo}
          currentPage={page}
        />
      )}
      {page === "candles" && (
        <CandlesPage
          onNext={() => navigateTo("cutting")}
          onNavigate={navigateTo}
          currentPage={page}
        />
      )}
      {page === "cutting" && (
        <CuttingPage
          onNext={() => navigateTo("quiz")}
          onNavigate={navigateTo}
          currentPage={page}
        />
      )}
      {page === "quiz" && (
        <QuizPage
          onNext={() => navigateTo("letter")}
          onNavigate={navigateTo}
          currentPage={page}
        />
      )}
      {page === "letter" && (
        <LetterPage onNavigate={navigateTo} currentPage={page} />
      )}
      {page !== "loading" && <MusicPlayer />}
    </div>
  );
}
