export default function SectionHeading({ index, label, title, align = "left" }) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <p
        className="font-mono text-sm md:text-2xl mb-2"
        style={{ color: "var(--color-function)" }}
      >
        {`${index}.${label}`}
      </p>
      <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
        {title}
      </h2>
    </div>
  );
}
