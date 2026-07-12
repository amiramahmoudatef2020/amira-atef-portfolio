import { motion, useReducedMotion } from "framer-motion";
import { projectGroups } from "../data/projects";
import Reveal from "./Reveal";

function ProjectCard({ name, description, link, platforms }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="relative z-0 flex flex-col gap-2 bg-surface p-5 text-ink no-underline"
      whileHover={
        reduceMotion
          ? undefined
          : { y: -4, zIndex: 1, boxShadow: "0 3px 10px rgba(45,43,43,0.16)" }
      }
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="text-[10px] uppercase tracking-[0.1em] text-accent">
        {platforms || "Live"}
      </div>
      <div className="font-archivo text-[17px] font-extrabold">{name}</div>
      <p className="m-0 flex-1 text-[13px] opacity-80">{description}</p>
      <div className="text-[11px] text-accent-700">Visit ↗</div>
    </motion.a>
  );
}

export default function Projects() {
  return (
    <Reveal id="projects" className="mx-auto max-w-wrap px-8 py-12">
      <h6 className="mb-2 text-[13px] font-extrabold uppercase tracking-[0.08em] text-accent-700">
        Featured Projects
      </h6>
      <p className="mb-7 text-sm opacity-60">
        All projects below are live — shipped on web, mobile, or both. Open any
        card to visit the production app, store listing, or repo.
      </p>
      <div>
        {projectGroups.map((group) => (
          <div key={group.title} className="mb-9">
            <div className="mb-3.5 text-[11px] font-bold uppercase tracking-[0.08em] opacity-55">
              {group.title}
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-0.5 border-2 border-divider bg-divider">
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
