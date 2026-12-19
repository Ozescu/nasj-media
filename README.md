# NASJ MEDIA — one-page website

A single, art-directed landing page for NASJ MEDIA. Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4** and **Framer Motion**.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

Requires Node 18.18+ (Node 20 or 22 recommended).

## Before launch — replace the placeholders

Everything you need to edit lives in **`lib/content.ts`**:

| What | Where | Note |
| --- | --- | --- |
| Contact email | `site.email` | Currently `hello@yourdomain.com` |
| Social links | `site.socials` | Empty on purpose: links only render once real URLs are added |
| Production domain | `NEXT_PUBLIC_SITE_URL` env var | Used for canonical URL and Open Graph |
| Project visuals | `projects[].image` | Put files in `/public/work/` and set e.g. `image: "/work/launch.jpg"` |
| Projects | `projects` | All four are conceptual placeholders. Replace with real case studies; never add invented clients or results |

## Structure

```
app/
  layout.tsx        metadata, fonts, skip link, motion provider
  page.tsx          the one page, section by section
  globals.css       design tokens (@theme), supporting CSS animations
  icon.svg          favicon (the bronze S thread)
components/
  sections/         Nav, Hero, Marquee, About, Services, Work, Approach, Contact, Footer
  motion/           Reveal + MaskLines (scroll reveals), Magnetic (CTA pull)
  ui/               Wordmark, ButtonLink, Eyebrow/Accent, WeavePattern, Grain
  MotionProvider    honours the OS "reduce motion" setting
lib/
  content.ts        all copy and configuration
  motion.ts         one easing curve and shared durations
```

## Design system

| Token | Value | Use |
| --- | --- | --- |
| Obsidian | `#111111` | Ground |
| Warm Ivory | `#E9E5DE` | Primary type |
| Muted Bronze | `#A58C70` | The one accent, CTAs |
| Stone Grey | `#777B76` | Rules, inactive marks |
| Surface (derived) | `#1C1B19` | Services band, panels |
| Muted (derived) | `#858984` | Small secondary text (passes WCAG AA) |

Type: **Inter Tight** (display), **Instrument Serif** italic (one accent word per heading), **Inter** (body). Fonts are self-hosted via Fontsource, so no request goes to Google.

## Motion

- Hero: masked, staggered line reveal; weave background drifting (CSS) with scroll parallax; bronze light following the mouse; content lifts away on scroll.
- Sections: headings revealed line by line from behind a mask, text fades up on entering the viewport.
- Services: interactive tabs (hover, click, arrow keys); line drawings that draw themselves in.
- Work: horizontal snap gallery with arrow buttons and a scroll progress thread; clip-mask image reveal; hover zoom and caption reveal.
- Approach: sticky heading, a bronze thread that fills as you scroll, glyphs that go from one thread to a full weave.
- Magnetic CTAs (mouse only), animated mobile menu, smooth anchor scrolling.

With **reduce motion** enabled, transforms, the marquee, the weave drift and the line drawings are switched off; the page renders in its final state.

## Accessibility

Semantic landmarks, skip link, labelled navigation, ARIA tabs with keyboard support, a focus-trapped feel for the mobile menu (Escape closes, focus returns to the Menu button), visible focus rings, and colour pairs that pass WCAG AA.

## Deploy

Works on any Next.js host. On Vercel: import the repo, set `NEXT_PUBLIC_SITE_URL`, deploy.
