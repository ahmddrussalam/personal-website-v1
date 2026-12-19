# Ahmad Darussalam — Portfolio (v2)

Personal portfolio of **Ahmad Darussalam** (`m7ynzla`), a full-stack web developer in progress.

The original HTML/CSS version (v1) lives in git history at commit `9a8152d`.

## Stack

- **Next.js 16** (App Router, static prerendering) + **React 19** + **TypeScript**
- **Tailwind CSS 4** with design tokens as CSS variables (`src/app/globals.css`)
- Built-in Next.js i18n: `/en` and `/id` routes with JSON dictionaries — no i18n library
- Theme (dark default / light) applied by an inline script before first paint — no theme library
- Fonts via `next/font`: Instrument Serif, Instrument Sans, JetBrains Mono
- Devlog posts in MDX via `@next/mdx` (styles in `src/mdx-components.tsx`)
- Motion: a hand-written WebGL shader (hero), Lenis smooth scroll, CSS scroll-driven reveals, React `<ViewTransition>` page transitions. All of it is off with reduced motion

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
npm run typecheck
```

## Project structure

```
src/
├─ app/[lang]/          Pages. Every route lives under the language segment.
├─ components/layout/   Header, footer, mobile menu, theme toggle, language switch
├─ components/home/     Home page sections
├─ components/ui/       Small shared pieces (Container, PageIntro)
├─ components/motion/   Ocean shader, smooth scroll, cursor, magnetic, page transitions
├─ config/              site.ts (name, email, socials), nav.ts (menu)
├─ content/             Data you edit by hand: projects, workflow, skills, challenge
├─ i18n/                Locale config + en.json / id.json dictionaries
└─ proxy.ts             Redirects "/" to the visitor's language
docs/notes/             What each milestone built, and why
```

## Editing content

| To change… | Edit |
|---|---|
| Name, email, social links | `src/config/site.ts` |
| Menu items | `src/config/nav.ts` + the `nav` keys in both dictionaries |
| Any text on the site | `src/i18n/dictionaries/en.json` and `id.json` (keep the keys identical) |
| Projects (cards, links, screenshots) | `src/content/projects.ts` — set `challenge: true` to count an app toward the 5 Apps Challenge |
| "How I work" steps | `src/content/workflow.ts` |
| Skills | `src/content/skills.ts` |
| Contact form id | `formspreeId` in `src/config/site.ts` |
| Devlog posts | `src/content/devlog/<slug>/en.mdx` + `id.mdx`, then register in `src/content/devlog/index.ts` |
| Gallery photos | put files in `public/images/gallery/`, list them in `src/content/gallery.ts` |
| Inspirations | `src/content/inspirations.ts` |
| About page story, journey, principles | `src/content/about.ts` |
| Colors | the variables at the top of `src/app/globals.css` |

## SEO & sharing

- `src/app/[lang]/opengraph-image.tsx`: the link-preview picture, one per language (fonts in `src/assets/fonts`, OFL licence included)
- `src/app/sitemap.ts`, `src/app/robots.ts`: generated `/sitemap.xml` and `/robots.txt`
- `src/i18n/alternates.ts`: canonical + hreflang links on every page
- Person JSON-LD on the home page

## Quality checks (milestone 6)

| Check | Result |
|---|---|
| Lighthouse, mobile | Performance 98–100 · Accessibility 100 · Best Practices 100 · SEO 100 |
| Lighthouse, desktop | 100 / 100 / 100 / 100 |
| axe-core (WCAG 2.1 AA + best practices), 10 pages × 2 themes × 2 sizes | 0 violations |
| Console errors, broken images, horizontal overflow, internal links | none |

## Deployment

Vercel, from the `main` branch. `vercel.json` sets the framework to Next.js, so the old "Other / static" project setting doesn't matter.

When a custom domain is connected:
1. Add the domain in the Vercel project → Settings → Domains.
2. Set `NEXT_PUBLIC_SITE_URL=https://your-domain` in Vercel → Settings → Environment Variables (Production).
3. Redeploy. Canonical links, the sitemap and social previews switch to the new domain.
