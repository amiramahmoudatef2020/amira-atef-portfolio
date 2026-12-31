import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { RESUME, sections } from "../data/site";
import { Download, Search } from "./Icons";
import ThemeToggle from "./ThemeToggle";

export default function Nav({ onOpenPalette }) {
  // Section links work from the case study page as well.
  const home = useRouter().pathname === "/" ? "" : "/";
  const [activeId, setActiveId] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [mac, setMac] = useState(true);

  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      if (window.scrollY < 300) setActiveId(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActiveId(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-line/10 bg-bg/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-wrap items-center gap-6 px-5 sm:px-8">
        <a href={home || "#top"} className="mr-auto flex items-center gap-2.5 no-underline" aria-label={home ? "Amira Atef, portfolio home" : "Back to top"}>
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink font-display text-sm font-extrabold text-bg">
            AA
          </span>
          <span className="hidden whitespace-nowrap font-display text-[17px] font-bold text-ink sm:inline">Amira Atef</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`${home}#${s.id}`}
                className={`whitespace-nowrap rounded-full px-2 py-1.5 text-sm no-underline transition xl:px-3 ${
                  activeId === s.id ? "bg-ink text-bg" : "text-muted hover:text-ink"
                }`}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onOpenPalette}
          className="flex h-9 items-center gap-2 rounded-full border border-line/15 px-3 text-sm text-muted transition hover:border-accent hover:text-ink"
          aria-label="Open command menu"
        >
          <Search width={15} height={15} />
          <span className="lg:hidden">Menu</span>
          <kbd className="hidden whitespace-nowrap font-mono text-[11px] lg:inline">{mac ? "⌘K" : "Ctrl K"}</kbd>
        </button>
        <ThemeToggle />
        <a
          href={RESUME}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden h-9 items-center gap-2 rounded-full bg-accent-ink px-4 text-sm font-semibold text-bg no-underline transition hover:-translate-y-0.5 sm:flex"
        >
          <Download width={15} height={15} /> Résumé
        </a>
      </div>
    </nav>
  );
}
