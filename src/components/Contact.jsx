import { FaPhone, FaEnvelope } from "react-icons/fa6";
import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";
import { personal } from "../data/portfolioData.js";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          index="03"
          label="Contact"
          title="Let's work together"
          align="center"
        />

        <div className="grid sm:grid-cols-2 gap-6 mt-12 max-w-2xl mx-auto">
          <Reveal>
            <div
              className="rounded-xl border p-7 text-center h-full transition-transform hover:-translate-y-1"
              style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
            >
              <div
                className="w-14 h-14 mx-auto rounded-lg flex items-center justify-center mb-5"
                style={{ backgroundColor: "var(--color-surface-2)", color: "var(--color-function)" }}
              >
                <FaPhone size={20} />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">Phone</h3>
              <p className="md:text-lg" style={{ color: "var(--color-text-muted)" }}>{personal.phone}</p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div
              className="rounded-xl border p-7 text-center h-full flex flex-col items-center transition-transform hover:-translate-y-1" 
              style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
            >
              <div
                className="w-14 h-14 mx-auto rounded-lg flex items-center justify-center mb-5"
                style={{ backgroundColor: "var(--color-surface-2)", color: "var(--color-string)" }}
              >
                <FaEnvelope size={20} />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">Email</h3>
              <p className="mb-5 break-all md:text-lg" style={{ color: "var(--color-text-muted)" }}>
                {personal.email}
              </p>
              <a
                href={`mailto:${personal.email}`}
                className="font-mono text-sm font-semibold px-5 py-2.5 rounded-lg border-2 transition-transform hover:-translate-y-0.5 mt-auto"
                style={{
                  backgroundColor: "var(--color-function)",
                  borderColor: "var(--color-function)",
                  color: "#ffffff",
                }}
              >
                Contact me
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
