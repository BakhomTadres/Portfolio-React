import { useState } from "react";
import TerminalFrame from "./TerminalFrame.jsx";
import SocialLinks from "./SocialLinks.jsx";
import { personal } from "../data/portfolioData.js";

function Avatar() {
  const [errored, setErrored] = useState(false);
  const initials = personal.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <div
      className="relative w-56 h-56 md:w-72 md:h-72 rounded-2xl border-2 overflow-hidden shrink-0 rotate-3 shadow-2xl"
      style={{ borderColor: "var(--color-function)" }}
    >
      {!errored ? (
        <img
          src={personal.avatar}
          alt={personal.name}
          onError={() => setErrored(true)}
          className="w-full h-full object-cover -rotate-3 scale-110"
        />
      ) : (
        <div
          className="w-full h-full flex items-center justify-center -rotate-3 scale-110 font-display text-6xl font-bold"
          style={{
            backgroundColor: "var(--color-surface-2)",
            color: "var(--color-function)",
          }}
        >
          {initials}
        </div>
      )}
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="main"
      className="min-h-screen flex items-center pt-28 pb-16 md:pt-32"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-12 items-center w-full">
        <div className="flex justify-center md:order-2">
          <Avatar />
        </div>

        <div className="md:order-1">
          <TerminalFrame filename="about-me.jsx">
            <p className="font-mono text-sm md:text-base leading-relaxed">
              <span style={{ color: "var(--color-keyword)" }}>const</span>{" "}
              <span style={{ color: "var(--color-function)" }}>developer</span> = {"{"}
              <br />
              &nbsp;&nbsp;name:{" "}
              <span style={{ color: "var(--color-string)" }}>
                &apos;{personal.name}&apos;
              </span>
              ,
              <br />
              &nbsp;&nbsp;role:{" "}
              <span style={{ color: "var(--color-string)" }}>
                &apos;{personal.role}&apos;
              </span>
              ,
              <br />
              &nbsp;&nbsp;stack: [
              <span style={{ color: "var(--color-string)" }}>
                &apos;React&apos;, &apos;Node&apos;, &apos;Express&apos;, &apos;MongoDB&apos;
              </span>
              ],
              <br />
              {"}"}
              <span className="cursor-blink" />
            </p>
          </TerminalFrame>

          <h1 className="font-display font-bold text-3xl md:text-4xl mt-8 leading-snug">
            {personal.tagline}
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="#projects"
              className="inline-block font-mono font-medium px-6 py-3 rounded-lg border-2 transition-all hover:scale-110 "
              style={{
                backgroundColor: "var(--color-function)",
                borderColor: "var(--color-function)",
                color: "#ffffff",
              }}
            >
              View my work →
            </a>
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  );
}
