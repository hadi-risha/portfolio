import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { projects } from "../data/projects";
import Reveal from "./Reveal";
import ProjectModal from "./ProjectModal";
import { IconArrowUpRight, IconGithub } from "./Icons";

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="work" className="section bg-surface-2/60">
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="section-title mt-3">Projects I've shipped</h2>
          </div>
          <p className="max-w-sm text-muted">
            Real, running applications. Open any card for the full story, features and stack.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 0.08} className={i === 0 ? "md:col-span-2" : ""}>
              <article className={`card group h-full overflow-hidden ${i === 0 ? "md:grid md:grid-cols-[1.2fr_1fr]" : "flex flex-col"}`}>
                <button
                  type="button"
                  onClick={() => setSelected(p)}
                  aria-label={`View details of ${p.name}`}
                  className="relative block overflow-hidden bg-surface-2 text-left"
                >
                  <img
                    src={p.image}
                    alt={`${p.name} screenshot`}
                    loading="lazy"
                    decoding="async"
                    className={`w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04] ${
                      i === 0 ? "aspect-[16/10] md:h-full md:aspect-auto" : "aspect-[16/10]"
                    }`}
                  />
                </button>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent">{p.kind}</p>
                  <h3 className="mt-2 font-serif text-3xl font-medium sm:text-4xl">{p.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{p.summary}</p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <li key={s} className="chip">{s}</li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                    <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary !min-h-10">
                      Live site <IconArrowUpRight width={16} height={16} />
                    </a>
                    <button type="button" onClick={() => setSelected(p)} className="btn btn-ghost !min-h-10">
                      Details
                    </button>
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.name} source code on GitHub`}
                      className="icon-btn ml-auto"
                    >
                      <IconGithub />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal key={selected.id} project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
