export default function TerminalFrame({ filename = "portfolio.jsx", children }) {
  return (
    <div
      className="rounded-xl border overflow-hidden shadow-2xl"
      style={{
        borderColor: "var(--color-border)",
        backgroundColor: "var(--color-surface)",
      }}
    >
      <div
        className="flex items-center gap-2 px-4 py-3 border-b"
        style={{
          borderColor: "var(--color-border)",
          backgroundColor: "var(--color-surface-2)",
        }}
      >
        <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
        <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
        <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
        <span
          className="ml-3 font-mono text-xs"
          style={{ color: "var(--color-text-muted)" }}
        >
          {filename}
        </span>
      </div>
      <div className="p-5 md:p-7">{children}</div>
    </div>
  );
}
