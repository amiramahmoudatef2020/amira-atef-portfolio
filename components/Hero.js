import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { EMAIL, FOUNDER_ROLE, GITHUB, HEADLINE, LINKEDIN, LOCATION, PROPOSED_TITLE, RESUME } from "../data/site";
import { ArrowUpRight, Download, GitHub, LinkedIn } from "./Icons";
import SystemMap from "./SystemMap";

const ease = [0.16, 1, 0.3, 1];

function Rise({ children, delay = 0, className }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease, delay: reduce ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}

const stats = [
  { value: "9+", label: "years building production software" },
  { value: "4", label: "frontend engineers led on web and mobile" },
  { value: "3", label: "platforms shipped: Web, Android and iOS" },
  { value: "8", label: "industries, from telecom to AI video" },
];

export default function Hero() {
  return (
    <header id="top" className="relative overflow-hidden">
      <div aria-hidden className="grid-paper pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-wrap grid-cols-[minmax(0,1fr)] items-center gap-14 px-5 pb-16 pt-12 sm:px-8 md:pt-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div>
          <Rise>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-line/15 bg-surface/70 px-3 py-1.5 text-[13px] text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
              </span>
              Open to Senior Full Stack &amp; Lead Frontend roles
            </div>
          </Rise>

          <Rise delay={0.06}>
            <p className="mb-3 text-[17px] font-semibold text-accent-ink">
              {HEADLINE}
            </p>
          </Rise>

          <Rise delay={0.12}>
            <h1 className="font-display text-[clamp(44px,7.4vw,92px)] font-extrabold leading-[0.95]">
              Amira
              <br />
              Mahmoud Atef<span className="text-accent">.</span>
            </h1>
            <p className="mt-6 border-l-2 border-accent pl-4 font-display text-[clamp(19px,2vw,23px)] font-bold leading-snug">
              {FOUNDER_ROLE},{" "}
              <Link href="/lamma" className="text-accent-ink underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
                Lamma
              </Link>
              <span className="mt-1 block font-sans text-[15px] font-normal text-muted">{PROPOSED_TITLE}</span>
            </p>
          </Rise>

          <Rise delay={0.2}>
            <p className="mt-7 max-w-[580px] text-[18px] leading-relaxed text-muted">
              9+ years of hands-on engineering across <span className="font-semibold text-ink">web and mobile</span>, with
              Staff- and Lead-level technical leadership. I design architectures teams can build on, lead the engineers who
              build them, and take products from problem discovery and strategy to a deployed, tested release.
            </p>
            <ul className="mt-6 flex max-w-[600px] flex-wrap gap-1.5" aria-label="Focus areas">
              {["Full Stack", "Staff / Lead Frontend", "React Native & Mobile", "Micro Frontends", "Product Strategy & Ownership"].map((t) => (
                <li key={t} className="rounded-full border border-line/15 px-3 py-1 text-[12.5px] text-ink">
                  {t}
                </li>
              ))}
            </ul>
          </Rise>

          <Rise delay={0.28}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={RESUME}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-semibold text-bg no-underline transition hover:-translate-y-0.5 hover:bg-accent hover:text-white"
              >
                <Download /> Download résumé
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line/20 px-6 text-[15px] font-semibold text-ink no-underline transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                Get in touch <ArrowUpRight width={16} height={16} />
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid h-12 w-12 place-items-center rounded-full border border-line/20 text-ink transition hover:border-accent hover:text-accent"
              >
                <LinkedIn />
              </a>
              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="grid h-12 w-12 place-items-center rounded-full border border-line/20 text-ink transition hover:border-accent hover:text-accent"
              >
                <GitHub />
              </a>
            </div>
            <p className="mt-6 text-sm text-muted">{LOCATION}</p>
          </Rise>
        </div>

        <Rise delay={0.3}>
          <SystemMap />
        </Rise>
      </div>

      <div className="relative border-y border-line/10 bg-surface/60">
        <dl className="mx-auto grid max-w-wrap grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-7 pr-4 ${i % 2 === 1 ? "pl-5" : ""} ${i > 0 ? "lg:border-l lg:border-line/10 lg:pl-6" : ""} ${
                i % 2 === 1 ? "border-l border-line/10 lg:border-l" : ""
              } ${i > 1 ? "border-t border-line/10 lg:border-t-0" : ""}`}
            >
              <dt className="font-display text-[40px] font-extrabold leading-none text-ink">
                {s.value}
                <span className="text-accent">.</span>
              </dt>
              <dd className="mt-2 text-[13px] leading-snug text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
