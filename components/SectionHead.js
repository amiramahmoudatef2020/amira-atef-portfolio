export default function SectionHead({ index, eyebrow, title, children }) {
  return (
    <div className="mb-12 grid gap-4 md:grid-cols-[200px_1fr] md:gap-8">
      <div className="pt-2 font-mono text-xs uppercase tracking-[0.18em] text-muted">
        <span className="text-accent-ink">{index}</span> / {eyebrow}
      </div>
      <div>
        <h2 className="max-w-[820px] font-display text-[clamp(32px,4.6vw,56px)] font-extrabold">
          {title}
        </h2>
        {children ? (
          <p className="mt-4 max-w-[640px] text-[17px] text-muted">{children}</p>
        ) : null}
      </div>
    </div>
  );
}
