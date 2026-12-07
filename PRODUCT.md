# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Hiring managers and recruiters filling product design and web design roles. They usually arrive from a job application, a CV or LinkedIn, often on a desktop between other tasks, and are deciding whether Liam is worth an interview. They skim first, then open one or two projects to judge Liam's thinking.

## Product Purpose

Liam Rawsthorne's personal portfolio. Its job is to get Liam interviews for product design and web design roles. Success means a hiring manager understands within seconds what kind of designer Liam is and what role Liam wants, sees real client work, can read how each project was approached, and knows how to get in touch or get the CV.

## Positioning

A product and UX designer who also builds, with UX training behind the design. Liam holds an MSc in User Experience Design (Edinburgh Napier University, 2021) and a BSc in Web Design and Development (Edinburgh Napier, 2017), and since July 2021 has designed and developed client websites at Soapbox Digital Media. The work shown is real, shipped client work, not concept pieces.

## Operating Context

- Liam edits all content in Pages CMS (`.pages.yml`), which commits to GitHub; Cloudflare rebuilds and serves the static site in about a minute.
- Contact form messages are delivered by Web3Forms once an access key is set; until then the form opens the visitor's email app.
- Page addresses are carried over from the old WordPress site and must keep working: `/`, `/my-work/`, `/my-resume/`, `/contact/`, `/portfolio/<slug>/`.

## Capabilities and Constraints

- Astro static site, hosted on Cloudflare Workers static assets. No server code; near-zero client JavaScript.
- Every piece of content must stay editable in Pages CMS. A new content field needs a matching field in `.pages.yml` and the schema in `src/content.config.ts`.
- Project covers are optional. Every page must look finished with no images, and better once Liam uploads real screenshots.
- Case studies are built from flexible sections (text, image, gallery, quote, results, video).

## Brand Commitments

- Name: Liam Rawsthorne. Confirmed with Liam (December 2026) as binding while the site evolves:
  - the plum colour and the serif typeface (Instrument Serif) stay;
  - the ring cursor that trails the pointer stays.
- The "open for roles" status with the green dot is part of the site's voice.
- Positioning: "product and UX designer", aimed at product and UX roles (Liam's own wording, December 2026). Use it for the headline, tagline, status line, hiring copy and link preview image. His experience is still described as web design and development (job titles, degrees, resume intro).
- Voice: first person, plain and direct.

## Evidence on Hand

- 11 client projects in `src/content/portfolio/` (CEG UK, Shahed's Prep, Accountants Plus, TGE Electrical, NABA, Kennedy Smith, IG Photography, Greenheat Scotland, Debbie McPhee, Sanondaf FM, Airdrie Dental Care).
- One written case study section (Kennedy Smith, "The brief").
- Work and education history in `src/data/site.json`.
- No project screenshots yet: Liam will upload them. No CV file yet. No testimonials, metrics or results. Never invent any of these.

## Product Principles

1. **The work leads.** Real projects come before claims, on every page where they fit.
2. **Show the thinking.** Design hiring managers judge process and reasoning, so case studies make problem, role, approach and outcome easy to find.
3. **Never fabricate.** No invented results, quotes or metrics. Missing content gets an honest, designed empty state.
4. **Practise what the portfolio preaches.** The site itself is evidence of UX craft: fast, accessible, clear on any device.
5. **Liam can run it alone.** Every content change happens in Pages CMS without touching code.

## Accessibility & Inclusion

Not discussed specifically. Working default: WCAG 2.2 AA, full keyboard support, and every animation respects reduced-motion settings.
