import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "../components/Icons";
import Architecture from "../components/lamma/Architecture";
import Gallery from "../components/lamma/Gallery";
import Roadmap from "../components/lamma/Roadmap";
import StatusMark, { tone } from "../components/lamma/StatusMark";
import Layout from "../components/Layout";
import SectionHead from "../components/SectionHead";
import { audiences, challenges, claims, credits, discovery, lamma, responsibilities, risks, shots, validation } from "../data/lamma";
import { NAME, SITE_URL } from "../data/site";

const title = `Lamma case study: engineering delivery intelligence | ${NAME}`;
const description =
  "How I co-founded and built Lamma, an early-stage engineering delivery intelligence venture, and its first product, Evidence Atlas: product discovery, deterministic engine, architecture, UX, validation and roadmap.";
const url = `${SITE_URL}${lamma.path}`;
const image = `${SITE_URL}/lamma/og.png`;

const schema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Lamma: engineering delivery intelligence",
  description,
  image,
  mainEntityOfPage: url,
  author: { "@type": "Person", name: NAME, url: SITE_URL },
};

const hero = shots[0];
const contents = [
  ["problem", "Problem"],
  ["discovery", "Discovery"],
  ["role", "My role"],
  ["product", "Product"],
  ["architecture", "Architecture"],
  ["decisions", "Decisions"],
  ["validation", "Validation"],
  ["roadmap", "Roadmap"],
];

function Section({ id, className = "", children }) {
  return (
    <section id={id} className={`mx-auto max-w-wrap px-5 pt-24 sm:px-8 sm:pt-32 ${className}`}>
      {children}
    </section>
  );
}

export default function LammaCaseStudy() {
  const [shot, setShot] = useState("graph");

  return (
    <Layout skipTo="#problem">
      <Head>
        <title>{title}</title>
        <meta key="description" name="description" content={description} />
        <link key="canonical" rel="canonical" href={url} />
        <meta key="og:type" property="og:type" content="article" />
        <meta key="og:title" property="og:title" content={title} />
        <meta key="og:description" property="og:description" content={description} />
        <meta key="og:url" property="og:url" content={url} />
        <meta key="og:image" property="og:image" content={image} />
        <meta key="og:image:alt" property="og:image:alt" content="Lamma, engineering delivery intelligence, with a real screen of the application" />
        <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
        <meta key="twitter:title" name="twitter:title" content={title} />
        <meta key="twitter:description" name="twitter:description" content={description} />
        <script key="schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Head>

      <header className="mx-auto max-w-wrap px-5 pt-10 sm:px-8 md:pt-16">
        <Link href="/#lamma" className="text-[14px] text-muted underline decoration-line/30 underline-offset-4 hover:text-ink">
          Back to portfolio
        </Link>
        <p className="mt-10 text-[17px] font-semibold text-accent-ink">
          {lamma.name}, {lamma.category}
        </p>
        <h1 className="mt-4 max-w-[980px] font-display text-[clamp(40px,7vw,86px)] font-extrabold leading-[0.98]">{lamma.question}</h1>
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16">
          <div>
            <p className="max-w-[660px] text-[20px] leading-relaxed">{lamma.lead}</p>
            <p className="mt-4 max-w-[660px] text-[17px] leading-relaxed text-muted">{lamma.principle}</p>
            <a
              href={lamma.demoMailto}
              className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-ink px-6 py-2 text-[15px] font-semibold text-bg no-underline transition hover:-translate-y-0.5 hover:bg-accent-ink hover:text-bg"
            >
              Request a private demo <ArrowUpRight width={16} height={16} />
            </a>
          </div>
          <dl className="space-y-4 border-t border-line/15 pt-5 text-[15px] leading-relaxed lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <dt className="text-[13px] text-muted">First product</dt>
              <dd>{lamma.product}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-muted">My role</dt>
              <dd className="font-semibold">{lamma.role}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-muted">Period</dt>
              <dd>{lamma.period}, alongside my engineering roles</dd>
            </div>
            <div>
              <dt className="text-[13px] text-muted">Status</dt>
              <dd>{lamma.status}</dd>
            </div>
          </dl>
        </div>
        <figure className="mt-14">
          <div className="rounded-2xl bg-[#0b1322] p-2 sm:p-5">
            <img src={hero.src} width={hero.width} height={hero.height} alt={hero.alt} fetchpriority="high" decoding="async" className="h-auto w-full rounded-xl" />
          </div>
          <figcaption className="mt-3 text-[13px] text-muted">{lamma.synthetic}</figcaption>
        </figure>
        <nav aria-label="Case study contents" className="mt-10 border-y border-line/15 py-3">
          <ul className="flex flex-wrap gap-x-6">
            {contents.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-flex min-h-[40px] items-center text-[15px] text-muted no-underline hover:text-ink hover:underline hover:underline-offset-4">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <Section id="problem">
        <SectionHead index="01" eyebrow="Problem" title="“Done” is five different facts.">
          Tickets, pull requests, release notes, deployment records and customer replies each hold part of the story. People fill the gaps between them with assumptions.
        </SectionHead>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-[15px] leading-relaxed">
            <caption className="sr-only">What each delivery signal suggests, and what would prove it</caption>
            <thead className="hidden text-[13px] text-muted md:table-header-group">
              <tr>
                <th scope="col" className="w-[15%] pb-3 pr-6 font-normal">Claim</th>
                <th scope="col" className="w-[25%] pb-3 pr-6 font-normal">What people see</th>
                <th scope="col" className="w-[24%] pb-3 pr-6 font-normal">What they assume</th>
                <th scope="col" className="pb-3 font-normal">What Lamma asks for</th>
              </tr>
            </thead>
            <tbody>
              {claims.map((c) => (
                <tr key={c.id} className="block border-t border-line/15 py-5 md:table-row md:py-0">
                  <th scope="row" className="block font-display text-[22px] font-bold md:table-cell md:py-5 md:pr-6 md:align-top">{c.step}</th>
                  <td className="mt-1 block md:table-cell md:py-5 md:pr-6 md:align-top">{c.signal}</td>
                  <td className="block text-muted md:table-cell md:py-5 md:pr-6 md:align-top">
                    <span className="md:hidden">Assumed: </span>“{c.assumed}”
                  </td>
                  <td className="mt-2 block font-medium md:table-cell md:py-5 md:align-top">
                    <span className="font-normal text-muted md:hidden">Proof: </span>
                    {c.proof}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="mt-16 font-display text-[26px] font-bold">Who has to answer for it</h3>
        <dl className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {audiences.map((a) => (
            <div key={a.who}>
              <dt className="font-semibold">{a.who}</dt>
              <dd className="mt-1 max-w-[460px] text-[16px] leading-relaxed text-muted">{a.need}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="discovery">
        <SectionHead index="02" eyebrow="Discovery" title="Prove it is worth paying for, then build more.">
          I plan the product with the discovery principles in Marty Cagan’s INSPIRED. This work is under way, and most of it is still a set of hypotheses.
        </SectionHead>
        <div className="grid gap-10 md:grid-cols-3">
          {discovery.map((d) => (
            <div key={d.title}>
              <h3 className="font-display text-[22px] font-bold leading-tight">{d.title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">{d.text}</p>
            </div>
          ))}
        </div>
        <h3 className="mt-16 font-display text-[26px] font-bold">The four product risks, today</h3>
        <ul className="mt-6">
          {risks.map((r) => (
            <li key={r.risk} className="grid gap-2 border-t border-line/15 py-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,0.65fr)_minmax(0,1.4fr)] md:gap-8">
              <p>
                <span className="font-semibold">{r.risk}.</span> <span className="text-muted">{r.question}</span>
              </p>
              <p className={`flex items-start gap-2 text-[15px] font-semibold ${tone[r.state]}`}>
                <StatusMark state={r.state} size={22} /> {r.label}
              </p>
              <p className="text-[15px] leading-relaxed">{r.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="role">
        <SectionHead index="03" eyebrow="My role" title="Product and technology, owned end to end.">
          I lead product and technology: what Lamma should be, how it is built, and when it is good enough to show someone.
        </SectionHead>
        <div className="grid gap-10 md:grid-cols-3">
          {responsibilities.map((r) => (
            <div key={r.title}>
              <h3 className="font-display text-[24px] font-bold">{r.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {r.items.map((i) => (
                  <li key={i} className="grid grid-cols-[16px_1fr] text-[15.5px] leading-relaxed">
                    <span className="mt-[9px] h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 rounded-2xl border border-line/15 bg-surface p-6 sm:p-9">
          <h3 className="font-display text-[22px] font-bold">Who did what</h3>
          <dl className="mt-5 grid gap-7 md:grid-cols-3 md:gap-10">
            {credits.map((c) => (
              <div key={c.who}>
                <dt className="font-semibold">{c.who}</dt>
                <dd className="mt-1.5 text-[15px] leading-relaxed text-muted">{c.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section id="product">
        <SectionHead index="04" eyebrow="Product" title="The working product: Evidence Atlas.">
          Twelve capabilities that work today. Each one was checked against the running application before being listed here.
        </SectionHead>
        <Gallery active={shot} onSelect={setShot} />
      </Section>

      <Section id="architecture">
        <SectionHead index="05" eyebrow="Architecture" title="The rules live in one place.">
          Evidence flows one way, from source to screen. Choose a layer to see what it is responsible for and the decision behind it.
        </SectionHead>
        <Architecture />
      </Section>

      <Section id="decisions">
        <SectionHead index="06" eyebrow="Decisions" title="Seven decisions that shaped the engine.">
          Each one fixed a way the product could have been confidently wrong, and each one cost something.
        </SectionHead>
        <div>
          {challenges.map((c) => (
            <article key={c.title} className="grid gap-4 border-t border-line/15 py-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-12">
              <h3 className="font-display text-[24px] font-bold leading-tight">{c.title}</h3>
              <div className="space-y-3 text-[16px] leading-relaxed">
                <p className="text-muted">{c.problem}</p>
                <p>{c.decision}</p>
                <p className="text-[15px]">
                  <span className="font-semibold">Trade-off:</span> <span className="text-muted">{c.tradeoff}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="validation">
        <SectionHead index="07" eyebrow="Validation" title="What has been tested, and what hasn’t.">
          {validation.intro}
        </SectionHead>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
          <dl>
            {validation.metrics.map((m) => (
              <div key={m.value} className="grid grid-cols-[minmax(104px,0.45fr)_minmax(0,1fr)] items-start gap-5 border-t border-line/15 py-4">
                <dt>
                  <span className="font-semibold">{m.label}</span>
                  <span className="mt-0.5 block text-[14.5px] leading-relaxed text-muted">{m.note}</span>
                </dt>
                <dd className="order-first font-display text-[clamp(26px,3.4vw,38px)] font-extrabold leading-[26px] tabular-nums">{m.value}</dd>
              </div>
            ))}
          </dl>
          <div className="self-start rounded-2xl border border-dashed border-amber p-6 sm:p-8">
            <h3 className="font-display text-[22px] font-bold">Still open</h3>
            <ul className="mt-5 space-y-4">
              {validation.limits.map((l) => (
                <li key={l} className="grid grid-cols-[22px_1fr] gap-3 text-[15.5px] leading-relaxed">
                  <span className="mt-0.5">
                    <StatusMark state="unknown" size={22} />
                  </span>
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="roadmap">
        <SectionHead index="08" eyebrow="Roadmap" title="One phase built. The rest has to earn it.">
          The roadmap uses the same marks as the product. Only Phase 1 exists. The rest is planned or conditional, with no dates promised.
        </SectionHead>
        <Roadmap />
      </Section>

      <Section id="demo">
        <div className="flex flex-col items-start justify-between gap-8 border-y border-line/15 py-12 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-[clamp(28px,3.6vw,44px)] font-extrabold">See it answer a real kind of question.</h2>
            <p className="mt-3 max-w-[600px] text-[17px] text-muted">The hosted demo is private. I walk people through it on a call, using the invented company shown above.</p>
          </div>
          <a
            href={lamma.demoMailto}
            className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-ink px-6 py-2 text-[15px] font-semibold text-bg no-underline transition hover:-translate-y-0.5 hover:bg-accent-ink"
          >
            Request a private demo <ArrowUpRight width={16} height={16} />
          </a>
        </div>
      </Section>
    </Layout>
  );
}
