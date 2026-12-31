import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { caseStudies } from "../data/caseStudies";
import { openCase } from "./openCase";

// Which layers of a product each case study touched. Derived from the case studies themselves.
const LAYERS = ["Product ownership", "Team leadership", "Architecture", "Mobile apps", "Web apps", "APIs & real-time"];

const MAP = {
  lamma: { short: "Lamma", layers: ["Product ownership", "Architecture", "Web apps", "APIs & real-time"] },
  commerce: { short: "E-commerce", layers: ["Architecture", "Web apps", "APIs & real-time"] },
  eaglevision: { short: "Eagle Vision", layers: ["Product ownership", "Team leadership", "Architecture", "Web apps", "APIs & real-time"] },
  studyinsaudi: { short: "Study in Saudi", layers: ["Team leadership", "Architecture", "Mobile apps", "Web apps"] },
  entopia: { short: "Entopia", layers: ["Team leadership", "Architecture", "Web apps"] },
  viulive: { short: "ViuLive", layers: ["Team leadership", "Architecture", "Mobile apps", "Web apps", "APIs & real-time"] },
  mobililusso: { short: "Mobili Lusso", layers: ["Product ownership", "Web apps", "APIs & real-time"] },
};

const order = Object.keys(MAP);

export default function SystemMap() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const id = order[index];
  const study = caseStudies.find((c) => c.id === id);
  const lit = MAP[id].layers;

  useEffect(() => {
    if (paused || reduce) return undefined;
    const t = setInterval(() => setIndex((i) => (i + 1) % order.length), 3200);
    return () => clearInterval(t);
  }, [paused, reduce]);

  return (
    <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div aria-hidden className="absolute -inset-6 -z-10 rounded-[32px] bg-accent/10 blur-3xl" />
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1016] text-[#d7dae0] shadow-2xl">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 truncate font-mono text-[11px] text-white/45">system map · the layers each product needed</span>
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Choose a product">
            {order.map((key, i) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={i === index}
                onClick={() => {
                  setIndex(i);
                  setPaused(true);
                }}
                className={`rounded-full px-3 py-1 font-mono text-[11px] transition ${
                  i === index ? "bg-[#f6f4ef] text-[#111318]" : "bg-white/[0.06] text-white/60 hover:text-white"
                }`}
              >
                {MAP[key].short}
              </button>
            ))}
          </div>

          <ul className="mt-5 space-y-2" aria-live="polite">
            {LAYERS.map((layer) => {
              const on = lit.includes(layer);
              return (
                <li key={layer} className="grid grid-cols-[132px_1fr] items-center gap-3 sm:grid-cols-[150px_1fr]">
                  <span className={`font-mono text-[11.5px] transition-colors ${on ? "text-white" : "text-white/55"}`}>
                    {layer}
                  </span>
                  <span className="relative h-2 overflow-hidden rounded-full bg-white/[0.06]">
                    <motion.span
                      className="absolute inset-y-0 left-0 rounded-full"
                      style={{ background: "linear-gradient(90deg, rgb(var(--accent)), #fcd34d)" }}
                      initial={false}
                      animate={{ width: on ? "100%" : "0%" }}
                      transition={{ duration: reduce ? 0 : 0.5, ease: "easeOut" }}
                    />
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-t border-white/10 pt-4">
            <div className="min-w-0">
              <p className="truncate font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/45">{study.client}</p>
              <p className="mt-0.5 text-[14px] font-semibold text-white">{study.role}</p>
            </div>
            <button
              type="button"
              onClick={() => openCase(id)}
              className="shrink-0 rounded-full border border-white/20 px-3 py-1.5 font-mono text-[11px] text-white/80 transition hover:border-white/60 hover:text-white"
            >
              Read case study →
            </button>
          </div>
        </div>
      </div>
      <p className="mt-3 text-center font-mono text-[10.5px] text-muted">
        Pick a product to see which layers I owned · hover to pause
      </p>
    </div>
  );
}
