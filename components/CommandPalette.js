import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { EMAIL, GITHUB, LINKEDIN, RESUME, sections } from "../data/site";
import { toggleTheme } from "./ThemeToggle";

function buildCommands(close, notify) {
  const go = (id) => () => {
    close();
    const el = window.location.pathname === "/" ? document.getElementById(id) : null;
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else window.location.href = `/#${id}`;
  };
  const open = (url) => () => {
    close();
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return [
    ...sections.map((s) => ({ group: "Jump to", label: s.label, hint: `#${s.id}`, run: go(s.id) })),
    { group: "Jump to", label: "Lamma case study", hint: "/lamma", run: () => { close(); window.location.href = "/lamma"; } },
    { group: "Jump to", label: "AI-Driven Digital Growth", hint: "#growth", run: go("growth") },
    {
      group: "Actions",
      label: "Copy email address",
      hint: EMAIL,
      run: async () => {
        try {
          await navigator.clipboard.writeText(EMAIL);
          notify("Email copied");
        } catch (e) {
          window.location.href = `mailto:${EMAIL}`;
        }
        close();
      },
    },
    { group: "Actions", label: "Download résumé (PDF)", hint: "PDF", run: open(RESUME) },
    { group: "Actions", label: "Toggle light / dark theme", hint: "theme", run: () => { toggleTheme(); close(); } },
    { group: "Elsewhere", label: "LinkedIn", hint: "linkedin.com", run: open(LINKEDIN) },
    { group: "Elsewhere", label: "GitHub", hint: "github.com", run: open(GITHUB) },
  ];
}

export default function CommandPalette({ open, onClose, notify }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);

  const commands = useMemo(() => buildCommands(onClose, notify), [onClose, notify]);
  const results = commands.filter((c) =>
    `${c.group} ${c.label} ${c.hint}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  const onKeyDown = (e) => {
    if (e.key === "Escape") onClose();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    }
    if (e.key === "Enter" && results[active]) results[active].run();
  };

  let lastGroup = null;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/40 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            className="w-full max-w-[560px] overflow-hidden rounded-2xl border border-line/15 bg-surface shadow-2xl"
            initial={{ y: -12, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: -12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-line/10 px-4">
              <span className="font-mono text-sm text-accent">›</span>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search…"
                aria-label="Search commands"
                className="h-14 w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-muted focus-visible:outline-none"
              />
              <kbd className="rounded border border-line/15 px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
            </div>
            <ul className="max-h-[50vh] overflow-y-auto p-2" role="listbox">
              {results.length === 0 ? (
                <li className="px-3 py-6 text-center text-sm text-muted">No matches. Try “email” or “work”.</li>
              ) : null}
              {results.map((c, i) => {
                const header = c.group !== lastGroup ? c.group : null;
                lastGroup = c.group;
                return (
                  <li key={c.label}>
                    {header ? (
                      <div className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                        {header}
                      </div>
                    ) : null}
                    <button
                      type="button"
                      role="option"
                      aria-selected={i === active}
                      onMouseEnter={() => setActive(i)}
                      onClick={c.run}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition ${
                        i === active ? "bg-accent-ink text-bg" : "text-ink"
                      }`}
                    >
                      <span>{c.label}</span>
                      <span className={`truncate pl-4 font-mono text-[11px] ${i === active ? "text-bg" : "text-muted"}`}>
                        {c.hint}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
