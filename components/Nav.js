import { EMAIL } from "../data/site";

const links = [
  { href: "#summary", label: "Summary" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
];

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 flex items-center gap-6 overflow-x-auto border-b-2 border-divider bg-bg px-8 py-3">
      <a
        href="#top"
        className="mr-auto whitespace-nowrap font-archivo text-lg font-extrabold text-ink no-underline transition-colors duration-150 hover:text-accent"
      >
        Amira Atef
      </a>
      {links.map(({ href, label }) => (
        <a
          key={href}
          href={href}
          className="whitespace-nowrap text-sm text-ink no-underline transition-colors duration-150 hover:text-accent"
        >
          {label}
        </a>
      ))}
      <a
        href={`mailto:${EMAIL}`}
        className="ml-2 inline-flex items-center justify-center gap-1.5 border border-transparent bg-accent px-4 py-2.5 font-archivo text-[13px] font-extrabold text-bg no-underline transition duration-150 hover:-translate-y-0.5 hover:bg-[#dd2b0f]"
      >
        Contact
      </a>
    </nav>
  );
}
