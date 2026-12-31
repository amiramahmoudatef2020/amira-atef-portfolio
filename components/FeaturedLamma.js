import Link from "next/link";
import { lamma, shots } from "../data/lamma";
import { ArrowUpRight } from "./Icons";
import Reveal from "./Reveal";

const hero = shots.find((s) => s.id === "workspace-dark");
const phone = { src: "/lamma/mobile-light.webp", width: 600, height: 1299, alt: "Lamma at phone width in light mode, showing another case" };

export default function FeaturedLamma() {
  return (
    <Reveal id="lamma" className="mx-auto max-w-wrap px-3 pt-16 sm:px-8 sm:pt-24">
      <div className="overflow-hidden rounded-3xl bg-[#0b1322] text-[#f6f4ef] dark:border dark:border-white/10">
        <div className="grid gap-x-14 gap-y-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:p-14 lg:pb-12">
          <div>
            <p className="text-[14px] text-white/70">Flagship venture, co-founded</p>
            <h2 className="mt-4 font-display text-[clamp(44px,6.4vw,80px)] font-extrabold leading-[0.95]">
              {lamma.name}
              <span className="sr-only">, </span>
              <span className="mt-3 block text-[clamp(20px,2.3vw,28px)] font-bold leading-tight text-[#ff8c70]">{lamma.category}</span>
            </h2>
            <p className="mt-7 max-w-[600px] text-[18px] leading-relaxed text-white/85">{lamma.lead}</p>
            <p className="mt-4 max-w-[600px] text-[16px] leading-relaxed text-white/70">{lamma.principle}</p>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:border-l lg:border-white/10 lg:pl-10">
            <dl className="space-y-5 text-[15px] leading-relaxed">
              <div>
                <dt className="text-[13px] text-white/60">My role</dt>
                <dd className="mt-1 font-semibold text-white">{lamma.role}</dd>
              </div>
              <div>
                <dt className="text-[13px] text-white/60">Status</dt>
                <dd className="mt-1 text-white/85">{lamma.status}</dd>
              </div>
              <div>
                <dt className="text-[13px] text-white/60">Scope</dt>
                <dd className="mt-1 text-white/85">{lamma.now}</dd>
                <dd className="mt-2 text-white/70">{lamma.vision}</dd>
              </div>
            </dl>
            <div className="flex flex-wrap gap-3">
              <Link
                href={lamma.path}
                className="inline-flex min-h-[48px] items-center rounded-full bg-[#f6f4ef] px-6 py-2 text-[15px] font-semibold text-[#111318] no-underline transition hover:-translate-y-0.5 hover:bg-white"
              >
                Read the case study
              </Link>
              <a
                href={lamma.demoMailto}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/30 px-6 py-2 text-[15px] font-semibold text-white no-underline transition hover:-translate-y-0.5 hover:border-white"
              >
                Request a private demo <ArrowUpRight width={16} height={16} />
              </a>
            </div>
          </div>
        </div>

        <figure className="px-6 pb-8 sm:px-10 lg:px-14 lg:pb-12">
          <div className="relative pb-8 sm:pr-14">
            <img src={hero.src} width={hero.width} height={hero.height} alt={hero.alt} loading="lazy" decoding="async" className="h-auto w-full rounded-xl border border-white/10" />
            <img {...phone} loading="lazy" decoding="async" className="absolute bottom-0 right-0 hidden h-auto w-[19%] rounded-xl border-4 border-[#0b1322] sm:block" />
          </div>
          <figcaption className="mt-3 text-[13px] text-white/60">{lamma.synthetic}</figcaption>
        </figure>
      </div>
    </Reveal>
  );
}
