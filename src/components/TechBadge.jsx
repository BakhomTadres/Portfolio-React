export default function TechBadge({ label }) {
  return (
    <span
      className="font-mono text-xs px-2.5 py-1 rounded-md border"
      style={{ borderColor: "var(--color-border)", color: "var(--color-string)" }}
    >
      {label}
    </span>
  );
}
