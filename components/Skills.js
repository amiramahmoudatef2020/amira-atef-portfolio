import { skillCategories } from "../data/skills";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <Reveal id="skills" className="mx-auto max-w-wrap px-8 py-12">
      <h6 className="mb-7 text-[13px] font-extrabold uppercase tracking-[0.08em] text-accent-700">
        Core Skills
      </h6>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-0.5 border-2 border-divider bg-divider">
        {skillCategories.map((cat) => (
          <div key={cat.title} className="bg-bg p-5">
            <div className="mb-3 font-archivo text-[15px] font-bold text-ink">
              {cat.title}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {cat.items.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center bg-neutral-100 px-2.5 py-[3px] text-[11px] tracking-[0.02em] text-neutral-800 transition-colors duration-150 hover:bg-accent-100 hover:text-accent-800"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
