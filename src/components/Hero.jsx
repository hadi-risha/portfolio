import { motion, useReducedMotion } from "framer-motion";
import photo from "../assets/my-img.webp";
import { profile, roles } from "../data/site";
import { projects } from "../data/projects";
import { IconArrowDown, IconArrowUpRight, IconPin } from "./Icons";

const stats = [
  { value: String(projects.length), label: "Live projects" },
  { value: "MERN", label: "+ TypeScript" },
  { value: "170", label: "API tests in Lofticore" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const item = (i) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-36">
      {/* soft background glow */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-accent/15 blur-3xl" />

      <div className="container-x relative grid items-center gap-12 pb-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-24">
        <div>
          <motion.p {...item(0)} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-muted">
            <IconPin width={14} height={14} className="text-accent" />
            {profile.location}
          </motion.p>

          <motion.h1 {...item(1)} className="mt-6 text-[clamp(2.6rem,8vw,5.5rem)] font-extrabold leading-[0.98] tracking-tight">
            Hi, I'm Hadi.
            <span className="mt-2 block font-serif font-medium italic text-accent">I build web apps</span>
            <span className="block">people enjoy using.</span>
          </motion.h1>

          <motion.p {...item(2)} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            I'm a MERN stack developer and product designer focused on web applications that solve real problems, from
            the database and API to the last pixel on screen.
          </motion.p>

          <motion.div {...item(3)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#work" className="btn btn-primary">
              View my work <IconArrowDown width={18} height={18} />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Let's talk <IconArrowUpRight width={18} height={18} />
            </a>
          </motion.div>

          <motion.dl {...item(4)} className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-2xl font-extrabold sm:text-3xl">{s.value}</dd>
                <p className="mt-1 text-xs leading-snug text-muted sm:text-sm">{s.label}</p>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div {...item(2)} className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div aria-hidden="true" className="absolute -inset-3 rotate-3 rounded-[2rem] border border-accent/40" />
          <img
            src={photo}
            alt="Portrait of Hadi Risha"
            width="640"
            height="760"
            fetchPriority="high"
            className="relative aspect-[4/5] w-full rounded-[1.75rem] object-cover shadow-[var(--shadow)]"
          />
          <div className="card absolute -bottom-5 left-4 flex items-center gap-3 px-4 py-3 sm:left-[-1.5rem]">
            <span className="h-2.5 w-2.5 rounded-full bg-green-400 ring-4 ring-green-400/30" />
            <div className="text-sm leading-tight">
              <p className="font-semibold">Open to new projects</p>
              <p className="text-xs text-muted">Say hello below</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* roles marquee */}
      <div className="marquee overflow-hidden border-y border-line bg-surface py-4" aria-label="Roles">
        <div className="marquee-track" aria-hidden="true">
          {[0, 1].map((n) => (
            <ul key={n} className="flex shrink-0 items-center">
              {roles.map((r) => (
                <li key={r} className="flex items-center whitespace-nowrap text-sm font-semibold uppercase tracking-widest text-muted sm:text-base">
                  <span className="px-6 sm:px-9">{r}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </li>
              ))}
            </ul>
          ))}
        </div>
        <p className="sr-only">{roles.join(", ")}</p>
      </div>
    </section>
  );
}
