import SocialLinks from "./SocialLinks.jsx";
import { personal } from "../data/portfolioData.js";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="px-5 md:pr-20 md:pl-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t"
      style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
    >
      <p className="font-mono text-sm" style={{ color: "var(--color-text-muted)" }}>
        © {year}{" "}
        <a
          href={personal.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold"
          style={{ color: "var(--color-function)" }}
        >
          {personal.name}
        </a>
      </p>
      <SocialLinks />
    </footer>
  );
}
