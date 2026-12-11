# AGENTS.md: smart home website template (Next.js)

One-page website for a smart-home installation firm, as a Next.js 16 App Router project with TypeScript and static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-off`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint, only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className. This is why `PlanTabs` only changes the `hidden` attribute of the panels.
- Selectors the scene scripts use:
  - systems: `.sys-stage` `.sys-row` `.sys-col` `.sys-col__photo` `.sys-col__title` `.sys-col__haze` `.sys-col__text` `.sys-col__tags`
  - scenes: `.sc-stage` `.sc-list` `.sc-item` `.sc-grade--` `.sc-marker`
  - process: `.pr-stair` `.pr-cell`
  - care: `.care-log` `.care-rail` `.care-entry`
  - stories: `.st-stage` `.st-viewport` `.st-track` `.st-card` `.m-reeds` `.st-quote`
  - footer: `data-8b-motion`
- Selectors the interactive parts use: `NavigationMenu` sets `--navigation-h` from `.nav__bar`, and `data-hidden` on the header drives the hide on scroll; `PlanTabs` keeps the tab and panel ids (`plan-tab-N`, `plan-essentials`, `plan-whole`, `plan-newbuild`) and `data-tabs` on `#plans`; `PausedSection` sets `data-paused` on `#opening`.
- `style={{ '--len': ... }}` on the footer wordmark = characters in that line, spaces included: `Kelvin_House` is 12. Keep the length in step with a new name.
- The five systems sit side by side in a CSS grid and the systems scene reads the columns to build the pinned scene; keep the same markup if you add or remove a system, and the pin length follows the count (0.72 of the screen height each).
- The scenes script reads the four scene items and four colour layers (`.sc-grade--1` to `4`) over the photo; the layers are CSS backgrounds with blend modes that use the palette variables, so recolour them through the variables, not by editing the image.
- The reeded glass over the photos is a CSS layer (backdrop blur and stripes, driven by `--pane`), not a second image.
- Colours and fonts are variables in `styles/tokens.css`; body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (phone, email, form) and the Open Graph image and favicon in `app/layout.tsx` and `app/icon.svg`: real value in, attribute out; no value, remove the row.
- Book a survey button in the top bar, Book a home survey in the opening, the plan buttons, and Ask about aftercare and Book a survey in the footer: now `#contact`; owner's target: a booking calendar URL if surveys are booked there, or keep them pointing to the survey form.
- Call Ravi button in `components/sections/Faq.tsx`: now a `tel:` link to the demo number; owner's target: the real phone number and the name of the person who answers.
- The form in `components/ui/SurveyForm.tsx` (fields `name`, `email`, `phone`, `postcode`, `plan`, `message`) sends nothing: it checks the fields, shows the thank-you line and clears itself. To receive messages, post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()`, or delete the form.
- The plan texts and prices are the `PLANS` list in `components/ui/PlanTabs.tsx`.
- The name Kelvin House (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (28, Unsplash: opening 2, systems 5, houses 4, scenes 1, process 4, care 1, plans 3, stories 5, faq 1, contact 1, footer 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Speed and promises in the opening and process: "Wired in six to ten working days", "Ten years of aftercare, included", a survey of 90 minutes, a quote within five working days.
- Count of finished jobs: "Four of the 320" (houses).
- Plan prices: Essentials £4,800, Whole house £14,500, New build £9,200, all "from, fitted"; the time on site and the payment parts (plans, FAQ).
- Aftercare terms: ten years of parts and labour, a same-week call-out, a named engineer, a nightly remote check, an annual visit, two years on Essentials, and the optional plan at £14 a month from year eleven (care, plans, FAQ).
- Houses: Mill House (Ilkley), Larch Rise (Harrogate), Cardigan Road (Headingley), The Old Dairy (Otley) with years and systems fitted. They are invented; the photos are stock.
- Scene times and what the house does in them: 06:45, 08:30, 18:40, 23:15, heating down to seventeen at night.
- Customers: Hannah Bell, Marcus Odell, Pat and Ian Firth, Sofia Varga, Tom Reyes with districts and their claims; the portraits are stock photos.
- Claims in the FAQ: no chasing of walls in most homes, everything keeps working without internet, no lock-in, drawings and device list handed over, own engineers and no subcontractors.
- The person who answers: "Ravi" and "Ravi takes calls on weekdays from eight till six".
- Area and hours: "anywhere in West Yorkshire", Mon-Fri 8:00-18:00, Sat by appointment, workshop "1 Example Street, Leeds LS1 0ZZ".
- Survey promise: free, about 90 minutes, a call "within one working day" (contact, the thank-you line).
- Footer: "© 2026 Kelvin House Ltd. Smart-home installers, Leeds.": put in your legal name.

## Known limits
- The house stack is built for exactly four cards: each covered card steps back in CSS `:nth-of-type` rules, so a fifth card needs a fifth rule.
- Without scroll-driven animation support (Firefox today) the page shows its finished layout: no entrance, no pins, the stories as a grid; only the opening glow blobs still drift. With reduced motion on, the blobs stop too, but the bar still hides on scroll down.
- The pinned systems scene works only from 1024 px wide; on phones it is replaced by a lighter reveal per photo.
- The colour layers over the scenes photo use `mix-blend-mode` and the reeded glass uses `backdrop-filter`, which can cost frames on weak phones.
- Screenshots of the scroll scenes can differ by a few percent from the pure HTML and CSS version when taken mid-animation; the scene scripts are the same code.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Kelvin House left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` or `on-surface` #121316, `neutral` #f4f4f4, `caption` #5b5d62, `tertiary` #ff5a1f, `hairline` #e2e2e2, `secondary` #45464b, `glow-teal` #0d6a74, `glow-blue` #1f47a3, `glow-pink` #e6a8c6, `glow-amber` #f3b866, `night` #121630, `plum` #57224f. Fonts: `font-stack-sans-headline`, `font-stack-sans-text`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Care.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn__lamp`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`, `.m-surface-2`;
  - badges and tags: `.m-badge`, `.m-badge-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
