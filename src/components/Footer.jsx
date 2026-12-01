import { profile } from "../data/site";
import { IconArrowUp, IconArrowUpRight, IconGithub, IconLinkedin } from "./Icons";

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#0c0c0d] text-[#f4f2ee]">
      <div className="container-x pt-16 text-center sm:pt-24">
        <p className="text-sm text-[#a1a1aa]">Let's turn your ideas into a stunning reality.</p>
        <h2 className="mt-3 text-[clamp(2.4rem,8vw,5.5rem)] font-extrabold leading-none tracking-tight">Have a project?</h2>
        <a
          href="#contact"
          className="btn mt-8 !border-white/30 !text-[#f4f2ee] hover:!border-white"
        >
          Let's talk <IconArrowUpRight width={18} height={18} />
        </a>

        <p aria-hidden="true" className="mt-14 select-none text-[clamp(3rem,16vw,12rem)] font-extrabold leading-[0.85] tracking-tighter text-white/[0.07]">
          Hadi Risha
        </p>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-sm text-[#a1a1aa] sm:flex-row">
          <p>© {new Date().getFullYear()} Hadi Risha. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="icon-btn !border-white/15 !bg-white/5 !text-[#f4f2ee]"><IconLinkedin /></a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="icon-btn !border-white/15 !bg-white/5 !text-[#f4f2ee]"><IconGithub /></a>
            <a href="#home" aria-label="Back to top" className="icon-btn !border-white/15 !bg-white/5 !text-[#f4f2ee]"><IconArrowUp /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
