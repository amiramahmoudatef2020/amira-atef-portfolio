import { skillCategories } from "../data/skills";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <Reveal id="skills" className="mx-auto max-w-wrap px-8 py-12">
      <h6 className="mb-2 text-[13px] font-extrabold uppercase tracking-[0.08em] text-accent-700">
        Core Skills
      </h6>
      <p className="mb-7 max-w-[640px] text-sm opacity-60">
        Frontend, mobile, architecture, and delivery — grouped by what I work
        with day to day.
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {skillCategories.map((cat) => (
          <article
            key={cat.title}
            className="flex flex-col gap-3 border border-divider/25 bg-surface/70 p-5 transition-shadow duration-200 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="h-[3px] w-8 shrink-0 bg-accent" aria-hidden />
              <h3 className="font-archivo text-[14px] font-bold uppercase tracking-[0.05em] text-ink">
                {cat.title}
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {cat.items.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center border border-divider/20 bg-bg px-2.5 py-1 text-[11px] tracking-[0.02em] text-neutral-800 transition-colors duration-150 hover:border-accent/30 hover:bg-accent-100 hover:text-accent-800"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Reveal>
  );
}
