import { earlier, experience } from "../data/experience";
import { openCase } from "./openCase";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

function Tag({ children, tone = "muted" }) {
  const tones = {
    signal: "bg-signal/15 text-signal",
    accent: "bg-accent/10 text-accent-ink",
    muted: "border border-line/15 text-muted",
  };
  return (
    <span className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${tones[tone]}`}>{children}</span>
  );
}

export default function Experience() {
  return (
    <Reveal id="experience" className="mx-auto max-w-wrap px-5 py-24 sm:px-8">
      <SectionHead index="03" eyebrow="Timeline" title="Nine years, in order.">
        Where I worked and when. Concurrent roles are marked, and each role links to its case study.
      </SectionHead>

      <ol className="relative border-l border-line/15">
        {experience.map((job) => (
          <li key={`${job.company}-${job.dates}`} className="relative pb-8 pl-7 last:pb-0">
            <span
              aria-hidden
              className={`absolute -left-[5px] top-[7px] h-[9px] w-[9px] rounded-full border-2 ${
                job.current ? "border-signal bg-signal" : "border-line/30 bg-bg"
              }`}
            />
            <div className="grid gap-2 md:grid-cols-[170px_minmax(0,1fr)_auto] md:items-baseline md:gap-6">
              <span className="font-mono text-[12px] text-muted">{job.dates}</span>
              <div className="min-w-0">
                <p className="font-display text-[19px] font-bold leading-snug text-ink">{job.role}</p>
                <p className="mt-0.5 text-[14px] text-muted">{job.company}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {job.current ? <Tag tone="signal">Current</Tag> : null}
                  {job.concurrent ? <Tag tone="accent">Concurrent</Tag> : null}
                  <Tag>{job.type}</Tag>
                </div>
              </div>
              {job.caseId ? (
                <button
                  type="button"
                  onClick={() => openCase(job.caseId)}
                  className="justify-self-start rounded-full border border-line/15 px-3 py-1.5 font-mono text-[11px] text-ink transition hover:border-accent hover:text-accent md:justify-self-end"
                >
                  Case study →
                </button>
              ) : null}
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-12 rounded-2xl border border-dashed border-line/20 p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Earlier · 2017 — 2019</p>
        <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {earlier.map((e) => (
            <li key={e.company} className="text-sm">
              <span className="font-semibold text-ink">{e.role}</span>
              <span className="text-muted">
                {" "}
                · {e.company} · {e.dates} · {e.type}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
