import SectionHeading from "./SectionHeading.jsx";
import ProjectCard from "./ProjectCard.jsx";
import Reveal from "./Reveal.jsx";
import { projects } from "../data/portfolioData.js";

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading index="02" label="Projects" title="Things I've built" align="center" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 3) * 100}>
              <ProjectCard {...project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
