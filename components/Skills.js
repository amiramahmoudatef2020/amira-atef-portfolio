import { motion, useReducedMotion } from "framer-motion";
import { layers, leadership } from "../data/skills";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Skills() {
  const reduce = useReducedMotion();

  return (
    <Reveal id="stack" className="mx-auto max-w-wrap px-5 py-24 sm:px-8">
      <SectionHead index="04" eyebrow="Stack" title="The stack, layer by layer.">
        Read it top to bottom: what users touch first, down to what keeps it shipped and fast.
      </SectionHead>

      <div className="space-y-2.5">
        {layers.map((l, i) => (
          <motion.div
            key={l.code}
            initial={reduce ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: reduce ? 0 : i * 0.06 }}
            className="group grid gap-4 rounded-2xl border border-line/10 bg-surface p-5 transition duration-300 hover:border-accent/40 md:grid-cols-[220px_1fr] md:items-center md:p-6"
            style={{ marginLeft: reduce ? 0 : undefined }}
          >
            <div className="flex items-baseline gap-3 md:block">
              <span className="font-mono text-[11px] text-accent-ink">{l.code}</span>
              <h3 className="font-display text-[22px] font-bold md:mt-1">{l.title}</h3>
              <p className="text-[13px] text-muted md:mt-1">{l.note}</p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {l.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-line/10 bg-bg px-3 py-1.5 text-[13px] text-ink transition group-hover:border-line/20"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl bg-[#111318] p-7 text-[#f6f4ef] dark:border dark:border-white/10 md:p-9">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">Beyond the code</p>
        <h3 className="mt-2 font-display text-[28px] font-bold">Leadership &amp; product</h3>
        <div className="mt-5 flex flex-wrap gap-2">
          {leadership.map((s) => (
            <span key={s} className="rounded-full bg-white/10 px-3 py-1.5 text-[13px] text-white/90">
              {s}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
