import { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import ThemeToggle from "./ThemeToggle.jsx";

const LINKS = [
  { label: "Home", href: "#main" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const handleLinkClick = () => setOpen(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b backdrop-blur"
      style={{
        backgroundColor: "color-mix(in srgb, var(--color-surface) 90%, transparent)",
        borderColor: "var(--color-border)",
      }}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 md:h-20 flex items-center justify-between">
        <a
          href="#main"
          className="font-display font-bold text-lg md:text-3xl tracking-tight"
          style={{ color: "var(--color-function)" }}
        >
          Bakhomios
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative font-mono text-sm md:text-lg transition-colors group"
              style={{ color: "var(--color-text-muted)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-function)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-text-muted)")}
            >
              {link.label}
              <span className="absolute left-0 -bottom-1.5 h-0.5 w-0 transition-all duration-300 group-hover:w-full bg-[#1cb0ff]" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle className="hidden md:flex cursor-pointer" />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg border cursor-pointer"
            style={{ borderColor: "var(--color-border)" }}
          >
            {open ? <FaXmark size={18} /> : <FaBars size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 ease-in-out border-t ${
          open ? "max-h-80" : "max-h-0"
        }`}
        style={{ borderColor: "var(--color-border)" }}
      >
        <nav
          className="flex flex-col"
          style={{ backgroundColor: "var(--color-surface)" }}
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="font-mono text-sm px-6 py-4 border-b"
              style={{ borderColor: "var(--color-border)", color: "var(--color-text-muted)" }}
            >
              {link.label}
            </a>
          ))}
          <div className="px-6 py-4">
            <ThemeToggle className="cursor-pointer" />
          </div>
        </nav>
      </div>
    </header>
  );
}
