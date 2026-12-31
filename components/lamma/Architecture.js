import { useRef, useState } from "react";
import { architecture, delivery } from "../../data/lamma";

// Follows the evidence through the system. Arrow keys move between layers.
export default function Architecture() {
  const [index, setIndex] = useState(architecture.findIndex((l) => l.core));
  const tabs = useRef([]);
  const layer = architecture[index];

  const onKeyDown = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    const next = step ? (index + step + architecture.length) % architecture.length : { Home: 0, End: architecture.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="overflow-hidden rounded-3xl bg-[#0b1322] text-[#f6f4ef] dark:border dark:border-white/10">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div role="tablist" aria-label="Architecture layers" aria-orientation="vertical" onKeyDown={onKeyDown} className="p-5 sm:p-8 lg:p-10">
          {architecture.map((l, i) => {
            const on = i === index;
            return (
              <div key={l.id} role="presentation">
                {i > 0 ? (
                  <svg aria-hidden width="20" height="22" viewBox="0 0 20 22" className="ml-6 block text-[#40d6b4]">
                    <path d="M10 0v17m-4-4 4 5 4-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : null}
                <button
                  ref={(el) => (tabs.current[i] = el)}
                  type="button"
                  role="tab"
                  id={`layer-${l.id}`}
                  aria-selected={on}
                  aria-controls="layer-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setIndex(i)}
                  className={`flex w-full items-center justify-between gap-4 rounded-xl border px-4 text-left transition ${l.core ? "py-5" : "py-3"} ${
                    on ? "border-[#ff8c70] bg-white/10" : "border-white/15 hover:border-white/40"
                  }`}
                >
                  <span className={`font-semibold ${l.core ? "text-[17px]" : "text-[15px]"}`}>{l.name}</span>
                  <span className="hidden shrink-0 font-mono text-[11px] text-white/60 sm:inline">{l.tech.length > 2 ? `${l.tech[0]} + ${l.tech.length - 1}` : l.tech.join(", ")}</span>
                </button>
              </div>
            );
          })}
        </div>

        <div
          id="layer-panel"
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={`layer-${layer.id}`}
          className="border-t border-white/10 bg-white/[0.04] p-6 sm:p-10 lg:border-l lg:border-t-0 lg:p-12"
        >
          <div className="lg:sticky lg:top-24">
            <h3 className="font-display text-[clamp(26px,3vw,36px)] font-extrabold">{layer.name}</h3>
            <p className="mt-5 text-[17px] leading-relaxed text-white/85">{layer.does}</p>
            <p className="mt-6 text-[13px] text-white/60">Decision</p>
            <p className="mt-1 text-[16px] leading-relaxed text-white/85">{layer.decision}</p>
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technologies in this layer">
              {layer.tech.map((t) => (
                <li key={t} className="rounded-md border border-white/20 px-2.5 py-1 font-mono text-[12px] text-white/80">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="grid gap-4 border-t border-white/10 p-6 text-[14px] leading-relaxed text-white/75 sm:grid-cols-2 sm:gap-10 sm:p-8 lg:px-10">
        <p>
          <span className="font-semibold text-white">Around it.</span> {delivery}
        </p>
        <p className="border-white/25 sm:border-l sm:border-dashed sm:pl-10">
          <span className="font-semibold text-white">Not in it.</span> There is no AI model anywhere in this path. AI assistance belongs to a later, conditional phase, and it would read the engine’s evidence rather than replace it.
        </p>
      </div>
    </div>
  );
}
