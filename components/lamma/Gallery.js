import { features, lamma, mobileShots, shots } from "../../data/lamma";

const views = [...shots, { id: "mobile", title: "Phone", mobile: true, caption: "The same case and the same answer at phone width, in dark and light." }];

const picture = "h-auto rounded-xl border border-line/10";

export default function Gallery({ active, onSelect }) {
  const view = views.find((v) => v.id === active);

  // Picking a feature below the fold brings its screen into view.
  const show = (id) => {
    onSelect(id);
    document.getElementById("screens")?.scrollIntoView({ block: "start" });
  };

  return (
    <>
      <div id="screens" className="scroll-mt-20">
        <div className="-mx-5 flex gap-1.5 overflow-x-auto px-5 pb-3 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Choose a screen">
          {views.map((v) => (
            <button
              key={v.id}
              type="button"
              aria-pressed={v.id === active}
              onClick={() => onSelect(v.id)}
              className={`min-h-[40px] shrink-0 rounded-full px-4 text-sm transition ${
                v.id === active ? "bg-ink text-bg" : "border border-line/15 text-muted hover:text-ink"
              }`}
            >
              {v.title}
            </button>
          ))}
        </div>

        <figure className="mt-3">
          <div className="grid place-items-center rounded-2xl bg-[#0b1322] p-2 sm:p-5 lg:min-h-[640px]">
            {view.mobile ? (
              <div className="flex justify-center gap-3 py-4 sm:gap-8">
                {mobileShots.map((m) => (
                  <img key={m.src} {...m} decoding="async" className={`${picture} w-[46%] max-w-[280px]`} />
                ))}
              </div>
            ) : (
              <a href={view.src} target="_blank" rel="noopener noreferrer" className="block w-full">
                <img
                  src={view.src}
                  width={view.width}
                  height={view.height}
                  alt={view.alt}
                  loading="lazy"
                  decoding="async"
                  className={`${picture} mx-auto ${view.height > 1200 ? "w-full lg:w-[86%]" : "w-full"}`}
                />
                <span className="sr-only">Open the full-size screenshot in a new tab</span>
              </a>
            )}
          </div>
          <figcaption className="mt-4 grid gap-2 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-10">
            <span className="text-[16px] leading-relaxed" aria-live="polite">
              {view.caption}
            </span>
            <span className="text-[13px] leading-relaxed text-muted">{lamma.synthetic}</span>
          </figcaption>
        </figure>
      </div>

      <ul className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <li key={f.name} className="border-t border-line/15 py-5">
            <h3 className="font-display text-[19px] font-bold leading-snug">{f.name}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{f.text}</p>
            <button type="button" onClick={() => show(f.shot)} className="mt-2 min-h-[32px] text-[14px] text-accent-ink underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
              See it<span className="sr-only">: {f.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
