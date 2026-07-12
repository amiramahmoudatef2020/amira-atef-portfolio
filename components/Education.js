import Reveal from "./Reveal";

export default function Education() {
  return (
    <Reveal id="education" className="mx-auto max-w-wrap px-8 py-12">
      <h6 className="mb-7 text-[13px] font-extrabold uppercase tracking-[0.08em] text-accent-700">
        Education
      </h6>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-[180px_1fr]">
        <div className="text-[13px] font-semibold opacity-60">2013 — 2017</div>
        <div>
          <h4 className="mb-1 text-base font-extrabold text-ink">
            Bachelor of Computer and Information Science
          </h4>
          <div className="text-sm font-semibold text-accent-700">
            Ain Shams University — Cairo, Egypt
          </div>
          <div className="mt-1 text-[13px] opacity-60">GPA: Excellent</div>
        </div>
      </div>
    </Reveal>
  );
}
