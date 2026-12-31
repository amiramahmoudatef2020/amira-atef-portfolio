import { roadmap } from "../../data/lamma";
import StatusMark, { tone } from "./StatusMark";

// Drawn like Lamma's own evidence graph: a solid line is established, a dashed line is not.
export default function Roadmap() {
  return (
    <ol className="grid lg:grid-cols-5">
      {roadmap.map((p, i) => (
        <li key={p.n} className="relative grid grid-cols-[28px_minmax(0,1fr)] gap-x-4 pb-9 last:pb-0 lg:block lg:pb-0 lg:pr-5">
          {i < roadmap.length - 1 ? (
            <span
              aria-hidden
              className={`absolute bottom-0 left-[13px] top-8 border-l-2 lg:bottom-auto lg:left-9 lg:right-1 lg:top-[13px] lg:border-l-0 lg:border-t-2 ${
                p.state === "conditional" ? "border-dotted border-line/30" : "border-dashed border-amber"
              }`}
            />
          ) : null}
          <StatusMark state={p.state} size={28} />
          <div className="lg:mt-5">
            <p className="text-[13px] text-muted">
              Phase {p.n} · <span className={`font-semibold ${tone[p.state]}`}>{p.label}</span>
            </p>
            <h3 className="mt-1.5 font-display text-[20px] font-bold leading-tight">{p.name}</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed">{p.text}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-muted">{p.gate}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
