import { motion, useReducedMotion } from "framer-motion";
import { projectGroups } from "../data/projects";
import Reveal from "./Reveal";

function ProjectCard({ name, description, link, platforms, highlight, badge }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className={`relative z-0 flex flex-col gap-2.5 border bg-surface/70 p-5 text-ink no-underline transition-shadow duration-200 ${
        highlight
          ? "border-accent/50 ring-1 ring-accent/15"
          : "border-divider/25"
      }`}
      whileHover={
        reduceMotion
          ? undefined
          : { y: -3, zIndex: 1, boxShadow: "0 4px 14px rgba(45,43,43,0.12)" }
      }
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex flex-wrap items-center gap-2">
        {badge ? (
          <span className="rounded-sm bg-accent px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white">
            {badge}
          </span>
        ) : null}
        <div className="text-[10px] uppercase tracking-[0.1em] text-accent">
          {platforms || "Live"}
        </div>
      </div>
      <div className="font-archivo text-[17px] font-extrabold leading-snug">
        {name}
      </div>
      <p className="m-0 flex-1 text-[13px] leading-relaxed opacity-80">
        {description}
      </p>
      <div className="mt-1 text-[11px] font-semibold text-accent-700">
        Open project ↗
      </div>
    </motion.a>
  );
}

export default function Projects() {
  return (
    <Reveal id="projects" className="mx-auto max-w-wrap px-8 py-12">
      <h6 className="mb-2 text-[13px] font-extrabold uppercase tracking-[0.08em] text-accent-700">
        Featured Projects
      </h6>
      <p className="mb-7 max-w-[640px] text-sm opacity-60">
        All projects below are live — shipped on web, mobile, or both. Open any
        card to visit the production app, store listing, or repo.
      </p>
      <div>
        {projectGroups.map((group) => (
          <div key={group.title} className="mb-9">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[3px] w-8 bg-accent" aria-hidden />
              <div className="text-[11px] font-bold uppercase tracking-[0.08em] opacity-55">
                {group.title}
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {group.items.map((project) => (
                <ProjectCard key={project.name} {...project} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
