import { featuredCase as f } from "../data/featuredCase";
import { EMAIL } from "../data/site";
import { ArrowUpRight, Download } from "./Icons";
import Reveal from "./Reveal";

const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent("Consultation or live demonstration")}`;

function Shot({ image, className }) {
  return <img {...image} loading="lazy" decoding="async" className={`h-auto ${className}`} />;
}

function Points({ label, items }) {
  return (
    <div>
      <h3 className="font-sans text-[15px] font-semibold tracking-normal text-[#ff8c70]">{label}</h3>
      <dl className="mt-5 space-y-5">
        {items.map((i) => (
          <div key={i.title}>
            <dt className="font-display text-[19px] font-bold leading-snug">{i.title}</dt>
            <dd className="mt-1 text-[15px] leading-relaxed text-white/75">{i.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function FeaturedCase() {
  return (
    <Reveal id="featured" className="mx-auto max-w-wrap px-3 pt-16 sm:px-8 sm:pt-24">
      <div className="overflow-hidden rounded-3xl bg-[#111318] text-[#f6f4ef] dark:border dark:border-white/10">
        <div className="grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:p-14">
          <div>
            <p className="text-[14px] text-white/70">Featured project, independent freelance work</p>
            <h2 className="mt-4 font-display text-[clamp(32px,4vw,50px)] font-extrabold">
              {f.title}
              <span className="sr-only"> — </span>
              <span className="mt-3 block text-[0.52em] font-bold text-[#ff8c70]">{f.subtitle}</span>
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed text-white/80">{f.lead}</p>
            <p className="mt-5 text-[15px] leading-relaxed text-white/70">
              <span className="font-semibold text-white">My role: AI-Driven Engineering &amp; Digital Growth Lead.</span>{" "}
              Strategy, engineering, AI and automation, from first test to working demonstration.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={mailto}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#f6f4ef] px-6 py-2 text-[15px] font-semibold text-[#111318] no-underline transition hover:-translate-y-0.5 hover:bg-white"
              >
                Request a consultation or demo <ArrowUpRight width={16} height={16} />
              </a>
              <a
                href={f.preview}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/30 px-6 py-2 text-[15px] font-semibold text-white no-underline transition hover:-translate-y-0.5 hover:border-white"
              >
                <Download /> View the preview (PDF, 4 pages)
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
          <div className="relative pb-10 pr-6 sm:pr-10">
            <Shot image={f.images.page} className="w-full rounded-xl" />
            <Shot image={f.images.phone} className="absolute bottom-0 right-0 w-[27%] rounded-xl border-4 border-[#111318]" />
          </div>
        </div>

        <dl className="grid gap-x-8 gap-y-8 border-y border-white/10 px-6 py-9 sm:grid-cols-2 sm:px-10 lg:grid-cols-4 lg:px-14">
          {f.results.map((r) => (
            <div key={r.value} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 text-[14px] leading-snug text-white/70">{r.label}</dt>
              <dd className="whitespace-nowrap font-display text-[36px] font-extrabold leading-none">{r.value}</dd>
            </div>
          ))}
        </dl>

        <div className="grid gap-10 p-6 sm:p-10 md:grid-cols-2 lg:gap-16 lg:p-14">
          <Points label="What it could mean for a clinic" items={f.opportunities} />
          <Points label="What I examined and built" items={f.insights} />
        </div>

        <figure className="px-6 sm:px-10 lg:px-14">
          <Shot image={f.images.dashboard} className="w-full rounded-xl" />
          <figcaption className="mt-3 text-[13px] text-white/60">
            The interactive dashboard, filled with real public measurements. The full version is shown in a live demonstration.
          </figcaption>
        </figure>

        <p className="max-w-[900px] px-6 pb-8 pt-8 text-[13px] leading-relaxed text-white/60 sm:px-10 lg:px-14 lg:pb-12">
          {f.disclosure}
        </p>
      </div>
    </Reveal>
  );
}
