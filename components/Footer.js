import { EMAIL, GITHUB, LINKEDIN, PHONE } from "../data/site";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="mx-auto flex max-w-wrap flex-wrap items-center justify-between gap-5 px-8 pb-14 pt-12"
    >
      <div>
        <div className="mb-1.5 font-archivo text-base font-bold text-ink">
          Let&apos;s work together
        </div>
        <div className="text-sm opacity-[0.65]">
          <a
            href={`mailto:${EMAIL}`}
            className="text-accent no-underline hover:underline"
          >
            {EMAIL}
          </a>
          {" · "}
          <a
            href={`tel:${PHONE.replace(/\s/g, "")}`}
            className="text-ink no-underline hover:text-accent"
          >
            {PHONE}
          </a>
        </div>
      </div>
      <div className="flex gap-5 text-sm">
        <a
          href={LINKEDIN}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent no-underline hover:underline"
        >
          LinkedIn
        </a>
        <a
          href={GITHUB}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent no-underline hover:underline"
        >
          GitHub
        </a>
      </div>
    </footer>
  );
}
