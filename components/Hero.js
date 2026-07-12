import { motion, useReducedMotion } from "framer-motion";
import { EMAIL, GITHUB, LINKEDIN } from "../data/site";

const ease = [0.16, 1, 0.3, 1];

function FadeItem({ children, delay, className }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease, delay: reduceMotion ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  return (
    <header id="top" className="mx-auto max-w-wrap overflow-hidden px-8 pb-14 pt-20">
      <FadeItem delay={0}>
        <div className="mb-[18px] text-xs font-semibold uppercase tracking-[0.1em] text-accent-700">
          Lead React Native &amp; Staff Frontend Engineer
        </div>
      </FadeItem>

      <FadeItem delay={0.08}>
        <h1 className="mb-6 max-w-[900px] text-[clamp(38px,6vw,64px)] font-extrabold leading-[1.12] tracking-[-0.015em] text-ink">
          Amira Mahmoud Atef
        </h1>
      </FadeItem>

      <FadeItem delay={0.16}>
        <p className="mb-8 max-w-[680px] text-lg opacity-[0.85]">
          10 years building React, Next.js &amp; React Native products across
          fintech, telecom, SaaS, streaming and blockchain — from mobile
          architecture to production release.
        </p>
      </FadeItem>

      <FadeItem delay={0.24}>
        <div className="mb-7 text-sm opacity-70">
          Cairo, Egypt — Open to Remote, Worldwide
        </div>
      </FadeItem>

      <FadeItem delay={0.32}>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center justify-center gap-1.5 border border-transparent bg-accent px-4 py-2.5 font-archivo text-[13px] font-extrabold text-bg no-underline transition duration-150 hover:-translate-y-0.5 hover:bg-[#dd2b0f]"
          >
            Email Me
          </a>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 border border-divider px-4 py-2.5 font-archivo text-[13px] font-extrabold text-ink no-underline transition duration-150 hover:-translate-y-0.5 hover:bg-black/[0.07]"
          >
            LinkedIn
          </a>
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 border border-divider px-4 py-2.5 font-archivo text-[13px] font-extrabold text-ink no-underline transition duration-150 hover:-translate-y-0.5 hover:bg-black/[0.07]"
          >
            GitHub
          </a>
        </div>
      </FadeItem>
    </header>
  );
}
