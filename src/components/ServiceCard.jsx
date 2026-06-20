import { FaGlobe, FaMobileScreenButton, FaCode } from "react-icons/fa6";

const ICONS = {
  globe: FaGlobe,
  device: FaMobileScreenButton,
  code: FaCode,
};

export default function ServiceCard({ icon, title, description }) {
  const Icon = ICONS[icon];

  return (
    <div
      className="rounded-xl border p-7 text-center transition-transform hover:-translate-y-1 h-full"
      style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
    >
      <div
        className="w-14 h-14 mx-auto rounded-lg flex items-center justify-center mb-5"
        style={{ backgroundColor: "var(--color-surface-2)", color: "var(--color-function)" }}
      >
        <Icon size={24} />
      </div>
      <h3 className="font-display font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm md:text-lg leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
        {description}
      </p>
    </div>
  );
}
