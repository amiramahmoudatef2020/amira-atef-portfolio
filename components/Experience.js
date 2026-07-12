import { experience } from "../data/experience";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <Reveal id="experience" className="mx-auto max-w-wrap px-8 py-12">
      <h6 className="mb-7 text-[13px] font-extrabold uppercase tracking-[0.08em] text-accent-700">
        Experience
      </h6>
      <div>
        {experience.map((job, index) => (
          <div
            key={`${job.role}-${job.dates}`}
            className={`grid grid-cols-1 gap-6 py-7 md:grid-cols-[180px_1fr] md:gap-6 ${
              index < experience.length - 1 ? "border-b-2 border-divider" : ""
            }`}
          >
            <div className="text-[13px] font-semibold opacity-60">
              {job.dates}
            </div>
            <div>
              <h4 className="mb-1 text-base font-extrabold text-ink">
                {job.role}
              </h4>
              <div className="mb-2.5 text-sm font-semibold text-accent-700">
                {job.company}
              </div>
              {job.stack ? (
                <div className="mb-2.5 text-xs opacity-60">{job.stack}</div>
              ) : null}
              <ul className="list-disc space-y-1.5 pl-[18px] text-[14.5px] opacity-90">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
