import { useState } from "react";
import TechBadge from "./TechBadge.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
export default function ProjectCard({ title, image, description, stack, link }) {
  const [errored, setErrored] = useState(false);
  const { theme } = useTheme();

  return (
    <article
      className="rounded-xl border overflow-hidden flex flex-col transition-transform hover:-translate-y-1 h-full"
      style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
    >
      <a href={link} target="_blank" rel="noopener noreferrer" className="block h-44 overflow-hidden">
        {!errored ? (
          <img
            src={image}
            alt={title}
            onError={() => setErrored(true)}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center font-display font-semibold"
            style={{ backgroundColor: "var(--color-surface-2)", color: "var(--color-text-muted)" }}
          >
            {title}
          </div>
        )}
      </a>

      <div className="p-5 flex flex-col flex-1">
        <p className="text-sm leading-relaxed flex-1 md:text-lg" style={{ color: "var(--color-text-muted)" }}>
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          {stack.map((tech) => (
            <TechBadge key={tech} label={tech} />
          ))}
        </div>

        <div className="flex items-center justify-between mt-5">
          <h3 className="font-display font-semibold uppercase tracking-wide text-sm md:text-lg">
            {title}
          </h3>
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className={`font-mono text-xs font-semibold px-4 py-2 rounded-lg border-2 transition-colors ${theme === "dark" ?  "hover:bg-[#1cb0ff]" : "hover:bg-[#0969da]"} hover:text-white!`}
            style={{ borderColor: "var(--color-function)", color: "var(--color-function)" }}
          >
            Live demo
          </a>
        </div>
      </div>
    </article>
  );
}
