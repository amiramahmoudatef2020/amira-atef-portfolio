import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { openCase } from "./openCase";

const pillars = [
  {
    n: "01",
    title: "Senior Full Stack Engineering",
    body: "Next.js frontends together with the Node.js/Express APIs behind them, integrated with commerce, search, payment and real-time services.",
    proof: [
      { label: "E-commerce marketplace", id: "commerce" },
      { label: "Mobili Lusso", id: "mobililusso" },
    ],
  },
  {
    n: "02",
    title: "Staff & Lead Frontend",
    body: "Owning frontend architecture and technical direction, and leading teams through planning, architecture reviews, code reviews and mentoring.",
    proof: [
      { label: "Study in Saudi · team of 4", id: "studyinsaudi" },
      { label: "Mazeed", id: "mazeed" },
    ],
  },
  {
    n: "03",
    title: "Web & Mobile Engineering",
    body: "React Native apps on Android and iOS alongside the web: mobile architecture, real-time features, push and deep linking, and store releases.",
    proof: [
      { label: "ViuLive", id: "viulive" },
      { label: "Ooredoo", id: "ooredoo" },
    ],
  },
  {
    n: "04",
    title: "Architecture & Technical Leadership",
    body: "Micro Frontend platforms that several teams build and deploy independently, with shared libraries, integration contracts and agreed standards.",
    proof: [
      { label: "Entopia · Micro Frontends", id: "entopia" },
      { label: "Lamma · deterministic engine", id: "lamma" },
      { label: "Ooredoo · TypeScript migration", id: "ooredoo" },
    ],
  },
  {
    n: "05",
    title: "Product Strategy & Founder Ownership",
    body: "Problem discovery, strategy, scope and acceptance criteria through to release: as co-founder and CPTO of Lamma, for a production AI platform, and for freelance clients.",
    proof: [
      { label: "Lamma", id: "lamma" },
      { label: "Eagle Vision", id: "eaglevision" },
      { label: "Saqya Al-Maa", id: "saqya" },
    ],
  },
];

export default function Approach() {
  return (
    <Reveal id="approach" className="mx-auto max-w-wrap px-5 py-24 sm:px-8">
      <SectionHead index="01" eyebrow="Approach" title="Five things I bring to a product team.">
        Each one is backed by real work. Follow a link to read the case study.
      </SectionHead>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {pillars.map((p, i) => (
          <article
            key={p.n}
            className={`group relative flex flex-col overflow-hidden rounded-2xl border border-line/10 bg-surface p-7 transition duration-300 hover:border-accent/40 ${
              i < 3 ? "lg:col-span-2" : "lg:col-span-3"
            }`}
          >
            <span className="font-mono text-xs text-accent-ink">{p.n}</span>
            <h3 className="mt-8 font-display text-[24px] font-bold leading-tight">{p.title}</h3>
            <p className="mt-3 flex-1 text-[15px] text-muted">{p.body}</p>
            <div className="mt-6 flex flex-wrap gap-1.5 border-t border-line/10 pt-4">
              {p.proof.map((x) => (
                <button
                  key={x.label}
                  type="button"
                  onClick={() => openCase(x.id)}
                  className="rounded-full bg-bg px-3 py-1 font-mono text-[11px] text-ink transition hover:bg-accent hover:text-white"
                >
                  {x.label} →
                </button>
              ))}
            </div>
            <span
              aria-hidden
              className="pointer-events-none absolute -right-5 -top-6 font-display text-[110px] font-extrabold leading-none text-line/[0.04] transition group-hover:text-accent/10"
            >
              {p.n}
            </span>
          </article>
        ))}
      </div>
    </Reveal>
  );
}
