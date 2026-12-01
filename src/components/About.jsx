import Reveal from "./Reveal";
import { skillGroups } from "../data/site";

const principles = [
  ["Start with the user", "I begin by understanding who the product is for and what they are trying to get done."],
  ["Care about the details", "Spacing, states, empty screens and error messages all get the same attention as the features."],
  ["Build to last", "Typed code, tests and clear structure so the product stays easy to change as it grows."],
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">About</p>
            <h2 className="section-title mt-3">A developer with a designer's eye.</h2>
          </Reveal>

          <Reveal delay={0.1} className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            <p>
              I have a keen eye for detail and a passion for crafting seamless user experiences. I work on both frontend
              and backend using the MERN stack, building intuitive, scalable and user-centered digital products.
            </p>
            <p>
              I focus on understanding user needs, optimizing performance, and balancing aesthetics with functionality.
              Whether I'm developing social media platforms, web applications, or complex systems, I aim to create
              solutions that enhance user engagement and deliver meaningful results.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {principles.map(([title, text], i) => (
            <Reveal key={title} delay={i * 0.08} className="card p-6">
              <span className="text-sm font-semibold text-accent">0{i + 1}</span>
              <h3 className="mt-3 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-20">
          <Reveal>
            <p className="eyebrow">Toolbox</p>
            <h3 className="section-title mt-3 !text-3xl sm:!text-4xl">Tech I work with</h3>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {skillGroups.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.06} className="card p-6">
                <h4 className="text-sm font-semibold uppercase tracking-widest text-muted">{g.title}</h4>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <li key={it} className="chip !text-fg">{it}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
