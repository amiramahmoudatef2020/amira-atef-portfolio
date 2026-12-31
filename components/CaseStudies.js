import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { caseStudies, moreWork, pillars, productPractice } from "../data/caseStudies";
import { ArrowUpRight } from "./Icons";
import { OPEN_CASE } from "./openCase";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const isExternal = (href) => href.startsWith("http");

function Block({ label, children }) {
  return (
    <div>
      <h4 className="font-mono text-[11px] font-normal uppercase tracking-[0.16em] text-muted">{label}</h4>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function Bullets({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((b) => (
        <li key={b} className="grid grid-cols-[16px_1fr] text-[15px] leading-relaxed">
          <span className="mt-[9px] h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

function Study({ c }) {
  return (
    <article className="space-y-8">
      <header>
        <div className="flex flex-wrap items-center gap-2">
          {c.pillars.map((p) => (
            <span key={p} className="rounded-full bg-accent/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-accent-ink">
              {pillars.find((x) => x.id === p).label}
            </span>
          ))}
          {c.confidential ? (
            <span className="rounded-full border border-line/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              Confidential client
            </span>
          ) : null}
        </div>
        <h3 className="mt-4 font-display text-[clamp(30px,3.4vw,44px)] font-extrabold">{c.name}</h3>
        <p className="mt-1 text-[15px] font-semibold text-accent-ink">{c.role}</p>
        <p className="mt-1 font-mono text-[12px] text-muted">
          {c.client} · {c.period}
        </p>
      </header>

      <Block label="Business context">
        <p className="text-[16px] leading-relaxed">{c.context}</p>
      </Block>

      <Block label="My responsibilities">
        <Bullets items={c.responsibilities} />
      </Block>

      <Block label="Architecture">
        <ol className="flex flex-wrap items-center gap-2">
          {c.architecture.map((node, i) => (
            <li key={node} className="flex items-center gap-2">
              <span className="rounded-lg border border-line/15 bg-bg px-3 py-2 text-[13px] font-medium">{node}</span>
              {i < c.architecture.length - 1 ? (
                <span aria-hidden className="font-mono text-accent">→</span>
              ) : null}
            </li>
          ))}
        </ol>
      </Block>

      <Block label="Technical decisions">
        <Bullets items={c.decisions} />
      </Block>

      <Block label="Delivered">
        <ul className="grid gap-2 sm:grid-cols-2">
          {c.delivered.map((d) => (
            <li key={d} className="rounded-lg bg-bg px-3 py-2 text-[14px]">
              {d}
            </li>
          ))}
        </ul>
      </Block>

      <Block label="Technologies">
        <div className="flex flex-wrap gap-1.5">
          {c.tech.map((t) => (
            <span key={t} className="rounded-md border border-line/10 px-2.5 py-1 font-mono text-[11px] text-muted">
              {t}
            </span>
          ))}
        </div>
      </Block>

      {c.note ? <p className="font-mono text-[11px] text-muted">{c.note}</p> : null}

      {c.links.length ? (
        <div className="flex flex-wrap gap-2 border-t border-line/10 pt-6">
          {c.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              {...(isExternal(l.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex items-center gap-1.5 rounded-full border border-line/15 px-4 py-2 text-[13px] text-ink no-underline transition hover:border-accent hover:text-accent"
            >
              {l.label}
              {isExternal(l.href) ? (
                <>
                  <ArrowUpRight width={14} height={14} />
                  <span className="sr-only">(opens in a new tab)</span>
                </>
              ) : null}
            </a>
          ))}
        </div>
      ) : (
        <p className="border-t border-line/10 pt-6 font-mono text-[11px] text-muted">
          {c.confidential ? "No public link: client details are confidential." : "Private platform: no public link."}
        </p>
      )}
    </article>
  );
}

export default function CaseStudies() {
  const [filter, setFilter] = useState("all");
  const [activeId, setActiveId] = useState(caseStudies[0].id);
  const panelRef = useRef(null);

  const visible = caseStudies.filter((c) => filter === "all" || c.pillars.includes(filter));
  const active = caseStudies.find((c) => c.id === activeId);

  useEffect(() => {
    const onOpen = (e) => {
      setFilter("all");
      setActiveId(e.detail);
    };
    window.addEventListener(OPEN_CASE, onOpen);
    return () => window.removeEventListener(OPEN_CASE, onOpen);
  }, []);

  const choose = (id) => {
    setActiveId(id);
    // on small screens the study opens inline; bring it into view
    if (window.innerWidth < 1024) {
      setTimeout(() => document.getElementById(`case-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    }
  };

  const pickFilter = (id) => {
    setFilter(id);
    const first = caseStudies.find((c) => id === "all" || c.pillars.includes(id));
    if (first && !(id === "all" || active.pillars.includes(id))) setActiveId(first.id);
  };

  return (
    <Reveal id="work" className="mx-auto max-w-wrap px-5 py-24 sm:px-8">
      <SectionHead index="02" eyebrow="Case studies" title="How the work was actually built.">
        Business context, my role, the architecture, the decisions behind it and what shipped, for each major product.
      </SectionHead>

      <div className="mb-8 flex flex-wrap gap-1.5" role="group" aria-label="Filter case studies">
        {[{ id: "all", label: "All" }, ...pillars].map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => pickFilter(p.id)}
            aria-pressed={filter === p.id}
            className={`rounded-full px-4 py-1.5 text-sm transition ${
              filter === p.id ? "bg-ink text-bg" : "border border-line/15 text-muted hover:text-ink"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-10">
        <ol className="space-y-2">
          {visible.map((c) => {
            const selected = c.id === activeId;
            return (
              <li key={c.id} id={`case-${c.id}`} className="scroll-mt-24">
                <button
                  type="button"
                  onClick={() => choose(c.id)}
                  aria-expanded={selected}
                  aria-controls="case-panel"
                  className={`w-full rounded-2xl border p-5 text-left transition ${
                    selected ? "border-accent bg-surface" : "border-line/10 hover:border-line/30"
                  }`}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">{c.period}</span>
                    <span className={`font-mono text-sm ${selected ? "text-accent" : "text-muted"}`} aria-hidden>
                      {selected ? "●" : "○"}
                    </span>
                  </span>
                  <span className="mt-1 block font-display text-[21px] font-bold text-ink">{c.name}</span>
                  <span className="mt-0.5 block text-[13px] text-muted">{c.role}</span>
                </button>
                {selected ? (
                  <div className="mt-2 rounded-2xl border border-line/10 bg-surface p-5 lg:hidden">
                    <Study c={c} />
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>

        <div className="hidden lg:block">
          <div id="case-panel" ref={panelRef} className="sticky top-24 rounded-3xl border border-line/10 bg-surface p-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
              >
                <Study c={active} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="mt-16 grid gap-6 rounded-2xl bg-[#111318] p-7 text-[#f6f4ef] dark:border dark:border-white/10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:p-9">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">Technical product engineering</p>
          <p className="mt-3 text-[17px] leading-relaxed text-white/90">{productPractice.summary}</p>
        </div>
        <ul className="space-y-3">
          {productPractice.points.map((p) => (
            <li key={p} className="grid grid-cols-[16px_1fr] text-[15px] leading-relaxed text-white/75">
              <span className="mt-[9px] h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>

      <h3 className="mt-16 font-display text-[26px] font-bold">More projects</h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {moreWork.map((w) => {
          const inner = (
            <>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">{w.kicker}</span>
              <span className="mt-4 block font-display text-[20px] font-bold text-ink">{w.name}</span>
              <span className="mt-2 block flex-1 text-[14px] text-muted">{w.description}</span>
              <span className="mt-4 flex flex-wrap items-center gap-1.5">
                {w.tags.map((t) => (
                  <span key={t} className="rounded-md border border-line/10 px-2 py-0.5 font-mono text-[10.5px] text-muted">
                    {t}
                  </span>
                ))}
                {w.link ? (
                  <span className="ml-auto text-muted transition group-hover:text-accent" aria-hidden>
                    <ArrowUpRight width={16} height={16} />
                  </span>
                ) : null}
              </span>
            </>
          );
          const cls = "group flex flex-col rounded-2xl border border-line/10 bg-surface p-5 no-underline transition hover:border-accent/40";
          return w.link ? (
            <a key={w.name} href={w.link} target="_blank" rel="noopener noreferrer" className={cls}>
              {inner}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : (
            <div key={w.name} className={cls}>
              {inner}
            </div>
          );
        })}
      </div>
    </Reveal>
  );
}
