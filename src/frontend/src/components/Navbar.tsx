type Page = "loading" | "countdown" | "candles" | "cutting" | "quiz" | "letter";

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const PAGES: { id: Page; label: string; emoji: string }[] = [
  { id: "countdown", label: "Countdown", emoji: "⏳" },
  { id: "candles", label: "Candles", emoji: "🕯️" },
  { id: "cutting", label: "Cake", emoji: "🎂" },
  { id: "quiz", label: "Quiz", emoji: "🎮" },
  { id: "letter", label: "Letter", emoji: "💌" },
];

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  return (
    <nav className="navbar">
      <button
        type="button"
        className="font-playfair font-bold text-lg cursor-pointer"
        style={{
          color: "#E46A7A",
          background: "none",
          border: "none",
          padding: 0,
          fontFamily: "'Playfair Display', serif",
        }}
        onClick={() => onNavigate("countdown")}
        data-ocid="nav.link"
      >
        🎂 Pihu&apos;s Birthday
      </button>
      <div className="flex gap-1 flex-wrap">
        {PAGES.map((p) => (
          <button
            type="button"
            key={p.id}
            onClick={() => onNavigate(p.id)}
            data-ocid="nav.link"
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: "0.78rem",
              fontWeight: currentPage === p.id ? 600 : 400,
              padding: "0.3rem 0.75rem",
              borderRadius: "9999px",
              background:
                currentPage === p.id
                  ? "linear-gradient(135deg, #D79AA6 0%, #CDB7F1 100%)"
                  : "transparent",
              color: currentPage === p.id ? "#fff" : "#3A2F2F",
              border: currentPage === p.id ? "none" : "1px solid #E8C7C7",
              cursor: "pointer",
              transition: "all 0.2s",
              whiteSpace: "nowrap",
            }}
          >
            {p.emoji} {p.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
