import Reveal from "./Reveal";
import { services } from "../data/site";

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Services</p>
            <h2 className="section-title mt-3">How I can help</h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              A comprehensive range of services to make sure your project runs as smoothly as possible, from first
              sketch to production.
            </p>
          </Reveal>

          <ul className="grid gap-4 sm:grid-cols-2">
            {services.map((s, i) => (
              <Reveal as="li" key={s.title} delay={(i % 2) * 0.08} className="card group p-6 transition-transform duration-300 hover:-translate-y-1">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-sm font-bold text-accent transition-colors group-hover:bg-accent group-hover:text-accent-fg">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-lg font-semibold leading-snug">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
