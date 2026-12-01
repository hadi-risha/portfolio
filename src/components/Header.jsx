import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, profile } from "../data/site";
import { useActiveSection } from "../hooks/useActiveSection";
import { IconClose, IconGithub, IconLinkedin, IconMenu, IconMoon, IconSun } from "./Icons";

const ids = navLinks.map((l) => l.id);

export default function Header({ theme, onToggleTheme }) {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape and lock page scroll while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const linkClass = (id) =>
    `relative px-3 py-2 text-sm font-medium transition-colors ${
      active === id ? "text-fg" : "text-muted hover:text-fg"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 rounded-2xl border px-4 backdrop-blur-xl transition-all sm:px-6 ${
          scrolled || open
            ? "border-line bg-surface/85 shadow-[var(--shadow)]"
            : "border-transparent bg-transparent"
        }`}
      >
        <a href="#home" className="flex items-center gap-2 text-sm font-extrabold tracking-wide" aria-label="Hadi Risha, back to top">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-accent-fg text-sm">H</span>
          <span className="hidden sm:inline">HADI RISHA</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center md:flex">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={linkClass(l.id)} aria-current={active === l.id ? "true" : undefined}>
              {l.label}
              {active === l.id && (
                <motion.span layoutId="nav-underline" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded bg-accent" />
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="icon-btn hidden sm:grid">
            <IconLinkedin />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="icon-btn hidden sm:grid">
            <IconGithub />
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="icon-btn"
          >
            {theme === "dark" ? <IconSun /> : <IconMoon />}
          </button>
          <a href="#contact" className="btn btn-primary hidden !min-h-10 !px-4 lg:inline-flex">
            <span className="h-2 w-2 rounded-full bg-green-400 ring-4 ring-green-400/30" />
            Available for projects
          </a>
          <button
            type="button"
            className="icon-btn md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-line bg-surface/95 p-3 shadow-[var(--shadow)] backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {navLinks.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-medium ${
                    active === l.id ? "bg-surface-2 text-fg" : "text-muted"
                  }`}
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="mt-2 flex items-center justify-between gap-3 border-t border-line px-2 pt-3">
              <span className="flex items-center gap-2 text-sm text-muted">
                <span className="h-2 w-2 rounded-full bg-green-400 ring-4 ring-green-400/30" />
                Available for projects
              </span>
              <div className="flex gap-1.5">
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="icon-btn"><IconLinkedin /></a>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="icon-btn"><IconGithub /></a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
