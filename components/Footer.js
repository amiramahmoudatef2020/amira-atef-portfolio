import { useState } from "react";
import { EMAIL, GITHUB, LINKEDIN, RESUME } from "../data/site";
import { Check, Copy, Download, GitHub, LinkedIn, Mail } from "./Icons";
import Reveal from "./Reveal";

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer>
    <Reveal id="contact" className="mx-auto max-w-wrap px-5 pb-10 pt-24 sm:px-8">
      <div className="relative overflow-hidden rounded-[32px] bg-[#111318] px-7 py-14 text-[#f6f4ef] dark:border dark:border-white/10 sm:px-12 sm:py-20">
        <span aria-hidden className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-accent/50 blur-3xl" />
        <p className="relative font-mono text-xs uppercase tracking-[0.18em] text-white/55">
          <span className="text-accent">05</span> / Contact
        </p>
        <h2 className="relative mt-6 max-w-[820px] font-display text-[clamp(40px,6.5vw,84px)] font-extrabold leading-[0.95]">
          Have a product that needs every layer built right?
        </h2>
        <p className="relative mt-6 max-w-[540px] text-[17px] text-white/70">
          I&apos;m open to Senior Full Stack, Staff Frontend, Lead Frontend and technical product roles, remote worldwide. A detailed résumé with full employer information is available on request.
        </p>

        <div className="relative mt-10 flex flex-wrap gap-3">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-accent-ink px-6 text-[15px] font-semibold text-bg no-underline transition hover:-translate-y-0.5"
          >
            <Mail /> Email me
          </a>
          <button
            type="button"
            onClick={copy}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-5 font-mono text-[13px] text-[#f6f4ef] transition hover:border-white/60"
            aria-live="polite"
          >
            {copied ? <Check /> : <Copy />}
            {copied ? "Copied!" : EMAIL}
          </button>
          <a
            href={RESUME}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-5 text-[15px] text-[#f6f4ef] no-underline transition hover:border-white/60"
          >
            <Download /> Résumé
          </a>
        </div>
      </div>

      <div className="mt-10 grid gap-8 border-b border-line/10 pb-10 text-sm md:grid-cols-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Education</p>
          <p className="mt-2 font-semibold text-ink">B.Sc. Computer and Information Science</p>
          <p className="text-muted">Ain Shams University, Cairo · 2013 — 2017 · Grade: Excellent</p>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Languages</p>
          <p className="mt-2 text-ink">Arabic (native) · English (fluent)</p>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Elsewhere</p>
          <div className="mt-2 flex gap-2">
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-9 w-9 place-items-center rounded-full border border-line/15 text-ink transition hover:border-accent hover:text-accent">
              <LinkedIn width={16} height={16} />
            </a>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-9 w-9 place-items-center rounded-full border border-line/15 text-ink transition hover:border-accent hover:text-accent">
              <GitHub width={16} height={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-6 font-mono text-[11px] text-muted">
        <span>© {new Date().getFullYear()} Amira Mahmoud Atef</span>
        <span>Built with Next.js, Tailwind CSS &amp; Framer Motion · press ⌘K / Ctrl K</span>
      </div>
    </Reveal>
    </footer>
  );
}
