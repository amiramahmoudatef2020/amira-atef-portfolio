// Lamma's own status language: each state has a shape, so it never depends on color alone.
const shapes = {
  confirmed: (
    <>
      <circle cx="10" cy="10" r="9" fill="currentColor" />
      <path d="m6 10.4 2.7 2.7L14.2 7.5" fill="none" stroke="rgb(var(--surface))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  unknown: (
    <>
      <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3.6 2.7" />
      <path d="M8 8.2a2 2 0 1 1 2.8 1.8c-.6.3-.8.7-.8 1.3" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="10" cy="13.7" r="1.05" fill="currentColor" />
    </>
  ),
  conditional: <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="1.4 3.6" strokeLinecap="round" />,
};

export const tone = { confirmed: "text-signal", unknown: "text-amber", conditional: "text-muted" };

export default function StatusMark({ state, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden className={`shrink-0 ${tone[state]}`}>
      {shapes[state]}
    </svg>
  );
}
