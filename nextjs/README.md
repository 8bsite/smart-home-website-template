# Kelvin House: smart home website template for Next.js

A one-page website for a smart-home installation firm that designs, wires and looks after homes, as a Next.js project: App Router, TypeScript, React 19, no UI or animation libraries. The scroll motion is CSS scroll-driven animations plus a small motion kit. It looks and behaves like the pure HTML and CSS version of the template: the two were compared screenshot by screenshot at desktop and phone widths, and click by click for the menu, the plan tabs and the survey form.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

`next.config.mjs` sets `output: 'export'`, so the build is plain HTML, CSS and JS in `out/`: upload it to any static host (Netlify, Cloudflare Pages, GitHub Pages, S3) or deploy the project to Vercel. To add server features (a form handler, API routes), remove `output: 'export'` and deploy to a Node host or Vercel.

## Where things are

| Path | What |
|---|---|
| `app/layout.tsx` | Title, description, Open Graph, fonts, the motion switch |
| `app/page.tsx` | The page: sections in order |
| `components/sections/` | One component per section: `Navigation`, `Opening`, `Systems`, `Houses`, `Scenes`, `Process`, `Care`, `Plans`, `Stories`, `Faq`, `Contact`, `Footer` |
| `components/ui/` | The interactive parts: `NavigationMenu` (bar, hide on scroll, full-screen menu), `PlanTabs` (the three plans), `SurveyForm`, `PausedSection` (pauses the opening glow off screen) |
| `styles/tokens.css` | Colours, fonts, sizes: start here to restyle |
| `styles/sections/`, `styles/scenes/` | Each section's layout and its scroll animation |
| `lib/motion/` | The motion kit and the per-section scene measurements |

Text lives in the section components as plain JSX: edit it there. The three plans are a list at the top of `components/ui/PlanTabs.tsx`. To drop a section, remove it from `app/page.tsx` (and its menu link in `NavigationMenu`).

## Motion

Scroll motion runs where the browser supports CSS scroll-driven animations (Chrome, Edge, Safari 26+) and the visitor has not asked for reduced motion; elsewhere the page shows its finished static layout. The pinned systems scene works from 1024 px wide; on phones each photo gets a lighter reveal.

The motion kit changes the DOM after the page loads: it adds `is-in` to revealed elements, splits `data-8b-split` text into letters and numbers `data-8b-items` groups. Keep those elements in server components or in parts that do not re-render their text.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-surface`, `font-stack-sans-headline`, `font-stack-sans-text`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish

Replace the demo facts (prices, promises, houses, customers, hours, workshop address), the contact details and the Open Graph image (`data-8b-placeholder` marks them), and connect the form in `components/ui/SurveyForm.tsx` (it checks the fields and shows a thank-you line, but sends nothing). See AGENTS.md for the full list.

## License

MIT (see LICENSE). Photos: Unsplash License (see CREDITS.md). Design: [8B](https://8b.com/).
