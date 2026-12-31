# Amira Mahmoud Atef · Portfolio

The personal site of a Senior Full Stack Engineer with Staff- and Lead-level frontend experience across web and mobile. It presents the work as case studies (business context, responsibilities, architecture, technical decisions, what shipped) rather than as a résumé converted to a web page.

**Live:** https://amira-atef-portfolio.vercel.app

## What the site does

| Section | What it shows |
|---|---|
| Hero | Positioning, focus areas and an interactive "system map" of which product layers were owned on each project |
| Lamma | Flagship venture summary, linking to the full case study at `/lamma`: problem, discovery, role, product screens, interactive architecture, decisions, validation and roadmap |
| Approach | Five focus areas, each linking to the case studies that back it |
| Case studies | Filterable explorer: business context, responsibilities, architecture flow, decisions, delivered features, technologies, public links |
| Timeline | Career history with concurrent roles marked; each role opens its case study |
| Stack | Technologies grouped by layer, from interface to delivery |
| Contact | Email, public résumé download and social links |

Other features:

- **Command palette:** <kbd>⌘K</kbd> / <kbd>Ctrl K</kbd> to jump to sections, copy the email, download the résumé or switch theme.
- **Light and dark themes:** follows the system setting, remembers the choice, and is applied before first paint to avoid a flash.
- **Active-section navigation:** the nav highlights the section in view.
- **Accessibility:** skip link, visible focus states, labelled controls, `prefers-reduced-motion` support.
- **SEO:** page metadata, Open Graph tags and `Person` structured data (JSON-LD).

## Architecture

```mermaid
flowchart LR
  subgraph Data["data/ (content only)"]
    site[site.js<br/>name, links, sections]
    cases[caseStudies.js<br/>case studies, more work]
    exp[experience.js<br/>timeline]
    skills[skills.js<br/>stack layers]
    lamma[lamma.js<br/>Lamma case study]
  end

  subgraph UI["components/"]
    hero[Hero + SystemMap]
    approach[Approach]
    cs[CaseStudies]
    tl[Experience]
    stack[Skills]
    shell[Nav · CommandPalette · Footer]
  end

  bus((openCase<br/>window event))

  lamma --> fl[FeaturedLamma + /lamma page]
  site --> shell
  cases --> hero & cs
  exp --> tl
  skills --> stack
  hero & approach & tl -- "open a case study" --> bus --> cs
```

Design choices:

- **Content is separate from presentation.** Everything a reader sees lives in `data/`; components only render it. Updating a role or a case study never touches JSX.
- **One small event bridge instead of global state.** The hero, Approach pillars and Timeline open a case study through `components/openCase.js`, which dispatches a window event the case-study explorer listens to. This keeps sections independent without adding a state library.
- **Theme tokens as CSS variables.** Colours are defined once in `styles/globals.css` as RGB variables and exposed to Tailwind (`rgb(var(--x) / <alpha-value>)`), so light and dark themes share every utility class.
- **Static output.** The home page and the Lamma case study are statically generated; `/about`, `/projects` and `/contact` redirect to their sections for old links.

## Tech stack

- [Next.js 13](https://nextjs.org/) (Pages Router), React 18
- Tailwind CSS 3
- Framer Motion (section reveals, panel transitions; respects reduced motion)
- Google Fonts: Bricolage Grotesque, Inter, JetBrains Mono
- Deployed on Vercel

## Project structure

```
components/   UI sections and shared pieces (Nav, CommandPalette, SystemMap, …)
data/         All site content
pages/        _app (metadata, JSON-LD), _document (fonts, theme script), index, lamma, redirects
public/       Public résumé PDF, case study images
styles/       Global styles and theme tokens
```

## Local development

Requires Node.js 18 or later.

```bash
npm ci
npm run dev       # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

## Deployment

The repository is connected to Vercel:

- Pushes to `main` deploy to production at https://amira-atef-portfolio.vercel.app.
- Pushes to other branches create preview deployments.

No environment variables are required.

## Content and privacy

Lamma screenshots show the real application with invented data only. The hosted demo address, customer data, funding terms and evidence-review results must never be added here.

Some client and employer work is confidential. Those case studies describe responsibilities and architecture without naming the client or exposing proprietary implementation details, and the downloadable résumé is a public version without private contact details.
