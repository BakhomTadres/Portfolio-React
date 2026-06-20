import { FaArrowUp } from "react-icons/fa6";
import useScrollPosition from "../hooks/useScrollPosition.js";

export default function ScrollToTopButton() {
  const visible = useScrollPosition(300);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`fixed bottom-8 right-8 z-50 w-11 h-11 rounded-full flex items-center justify-center shadow-lg transition-all cursor-pointer ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
      style={{ backgroundColor: "var(--color-function)", color: "#ffffff" }}
    >
      <FaArrowUp size={16} />
    </button>
  );
}
