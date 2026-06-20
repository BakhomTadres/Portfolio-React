import SectionHeading from "./SectionHeading.jsx";
import ServiceCard from "./ServiceCard.jsx";
import Reveal from "./Reveal.jsx";
import { services } from "../data/portfolioData.js";

export default function Services() {
  return (
    <section id="services" className="py-24 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading index="01" label="Services" title="What I do" align="center" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 100}>
              <ServiceCard {...service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
