import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { IconArrowUpRight, IconClose, IconGithub } from "./Icons";

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  // Escape to close, lock page scroll, move focus into the dialog and restore it after.
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.98 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-line bg-surface shadow-2xl sm:max-h-[88dvh] sm:rounded-3xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="icon-btn absolute right-3 top-3 z-10 !bg-surface/90 backdrop-blur"
        >
          <IconClose />
        </button>

        <div className="thin-scroll overflow-y-auto overscroll-contain">
          <img src={project.image} alt={`${project.name} screenshot`} className="aspect-[16/9] w-full object-cover object-top" />

          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">{project.kind}</p>
            <h3 id="project-title" className="mt-2 font-serif text-4xl font-medium">{project.name}</h3>

            <div className="mt-5 space-y-4 leading-relaxed text-muted">
              {project.description.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {project.highlights?.length > 0 && (
              <>
                <h4 className="mt-8 text-sm font-semibold uppercase tracking-widest">Highlights</h4>
                <dl className="mt-3 divide-y divide-line rounded-2xl border border-line">
                  {project.highlights.map(([k, v]) => (
                    <div key={k} className="grid gap-1 px-4 py-3 text-sm sm:grid-cols-[10rem_1fr] sm:gap-4">
                      <dt className="font-semibold">{k}</dt>
                      <dd className="text-muted">{v}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}

            <h4 className="mt-8 text-sm font-semibold uppercase tracking-widest">Tech used</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li key={t} className="chip">{t}</li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Visit live site <IconArrowUpRight width={18} height={18} />
              </a>
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <IconGithub width={18} height={18} /> View on GitHub
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
