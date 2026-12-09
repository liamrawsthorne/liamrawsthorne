---
name: Liam Rawsthorne
description: Portfolio of a product and UX designer who also builds. Ink ground, plum fields, Coconat headings over Commissioner.
colors:
  primary: "#800040"
  plum-deep: "#19000c"
  plum-mid: "#4d0027"
  plum-tint: "#e9b3cd"
  plum-bright: "#93265c"
  ink: "#111111"
  white: "#ffffff"
  muted: "#a6a6a6"
  muted-on-light: "#6b6b6b"
  on-plum-muted: "rgb(255 255 255 / 0.75)"
  line-on-dark: "rgb(255 255 255 / 0.25)"
  line-on-light: "rgb(17 17 17 / 0.15)"
  status-green: "#22c55e"
typography:
  hero:
    fontFamily: "Coconat, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.25rem, 3vw + 1.1rem, 4rem)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  display:
    fontFamily: "Coconat, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.75rem, 4.6vw + 1.1rem, 5.75rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.015em"
  index:
    fontFamily: "Coconat, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.6rem, 1.6vw + 1.1rem, 3rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  page-title:
    fontFamily: "Coconat, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.6rem, 3.2vw + 1.6rem, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.1
  headline:
    fontFamily: "Commissioner Variable, Commissioner, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 1.6vw + 1.7rem, 3.25rem)"
    fontWeight: 400
    lineHeight: 1.2
  title:
    fontFamily: "Coconat, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.7rem, 1vw + 1.45rem, 2.4rem)"
    fontWeight: 400
    lineHeight: 1.2
  subtitle:
    fontFamily: "Commissioner Variable, Commissioner, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 0.5vw + 1.28rem, 1.75rem)"
    fontWeight: 400
    lineHeight: 1.3
  lead:
    fontFamily: "Commissioner Variable, Commissioner, system-ui, sans-serif"
    fontSize: "clamp(1.2rem, 0.2vw + 1.15rem, 1.35rem)"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "Commissioner Variable, Commissioner, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  ui:
    fontFamily: "Commissioner Variable, Commissioner, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Commissioner Variable, Commissioner, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: "4px"
  xl: "11.25px"
  pill: "999px"
spacing:
  gutter: "clamp(1.25rem, 3.9vw, 3.5rem)"
  space-m: "clamp(1.5rem, 1.2vw + 1.2rem, 2.4rem)"
  section: "clamp(4rem, 5.89vw + 2.674rem, 8.4375rem)"
components:
  button:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    typography: "{typography.ui}"
    rounded: "{rounded.xl}"
    padding: "0.6rem 1.5rem"
    height: "3rem"
  button-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
  button-solid:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
    rounded: "{rounded.xl}"
    padding: "0.6rem 1.5rem"
    height: "3rem"
  button-solid-hover:
    backgroundColor: "{colors.plum-bright}"
    textColor: "{colors.white}"
  button-on-plum:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  pill-control:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.4rem 1rem"
  index-row:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.index}"
  index-row-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
  page-hero:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
    typography: "{typography.page-title}"
  input:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "0"
    padding: "0.35rem 0 0.6rem"
---

# Design System: Liam Rawsthorne

## Overview

**Creative North Star: "The Ruled Index"**

The site reads like a printed index of shipped work: an ink-black page divided by hairline white rules, headings set large in Coconat over a tightly set, softly flared sans, and plum used as a field of colour rather than a detail. The project list is the page. Client names are set at display size in ruled rows, and plum wipes across a row when it is hovered, rises in bars to open a project, and fills the footer.

Density is low and the scale is high. There are two faces, each at one weight; hierarchy comes only from size, tone (white, muted grey, plum-white) and the rules between things. Inner pages, their headers included, stay on the same ink; plum is reserved for the row sweep, the rising bars and the footer. Motion is slow and eased: words rise into place, plum sweeps, a project name travels from the index into its page title, and a plum ring trails the pointer.

**Key Characteristics:**
- Coconat Regular for headings and project names (up to a 5.75rem display line); Commissioner at weight 400, tracked -0.015em with its flare at 40, for everything else.
- Ink #111 ground with 1px rules; white paper sections on inner pages.
- Plum arrives as a full-bleed field: row sweep, rising bars, footer.
- Flat surfaces; no cards, no shadows at rest.
- One easing curve (`cubic-bezier(0.16, 1, 0.3, 1)`) for everything that travels.

## Colors

A near-black and white world with a single saturated plum and a family of plum shades derived from it.

### Primary
- **Plum** (`primary`): the only accent. Fills the index-row hover sweep, the footer, the "Click to explore" label, text selection, and solid buttons on hover on the home page's white About section.
- **Plum Shadow** (`plum-mid`): the scrollbar thumb.
- **Plum Night** (`plum-deep`): the ground behind case-study media and preview videos while they load.
- **Plum Blush** (`plum-tint`): plum for use on ink, where full plum lacks contrast: the cursor ring, the caret, the solid-button hover on dark ground, and in case studies the quote marks, result figures and the "next project" arrow.

### Neutral
- **Ink** (`ink`): the page ground, mobile menu, and text on white sections.
- **White** (`white`): text on ink and plum, the paper ground of the home page's About section (`.light`), focus outlines on dark.
- **Ash** (`muted`): secondary text on ink (row meta, intro text).
- **Graphite** (`muted-on-light`): secondary text on white (the About section's fact labels, the viewer's loading line).
- **Plum Veil** (`on-plum-muted`): secondary text on plum (header nav at rest, ledes, back link, row meta while hovered).
- **Rules** (`line-on-dark`, `line-on-light`): 1px dividers between index rows, facts and sections.
- **Status Green** (`status-green`): the "open for roles" dot only.

### Named Rules
**The Field Not Dot Rule.** Plum is applied as an edge-to-edge surface or as a single meaningful mark (quote marks, a result figure, an arrow). It is not scattered as small decorative accents.

**The Blush On Ink Rule.** On the ink ground, plum that must read as a line or as text uses Plum Blush; full Plum on ink is reserved for fills.

**The One Green Rule.** Green appears only as the availability dot. It is not a success colour, link colour or second accent.

## Typography

**Display Font:** Coconat Regular by Collletttivo (with Georgia, Times New Roman, serif; SIL Open Font License, files in `src/assets/fonts/coconat/`), for h1–h4 and the project names in the index (`--font-heading`)
**Body Font:** Commissioner (`--font`, from `@fontsource-variable/commissioner`, SIL Open Font License), with its flare axis at 40 (`--font-flare`) so stroke ends flare slightly like Coconat's, and letter-spacing -0.015em (`--tracking`)
**Label Font:** Commissioner

**Character:** Coconat, a high-contrast display serif with flared terminals and dynamic stress, for headings, against Commissioner, a dynamic sans with optional flared terminals, for everything else. Headings carry the personality; body and UI text stay quiet because weight never changes. Case-study quotes are not headings and use Commissioner. The logo is the name in Coconat, tracked -0.02em and signed off with a full stop in Plum Tint (#e9b3cd): "Liam Rawsthorne." (header at 1.25rem, footer at Headline size; the full stop is hidden from screen readers). The full stop hangs outside the name's box (margin-right -0.188em), so the letters themselves sit dead centre in the header. On the plum footer the full stop is Ink. On the first page of a visit, a preloader builds the name large in the middle of an ink screen from the transition's five columns (each rising from below, 0.75s, 0.05s apart, cubic-bezier(0.76, 0, 0.24, 1)), then the name glides up and shrinks into its place in the header (0.8s, same easing) while the ink fades to show the page. Page intros wait until the name has landed (`--intro-delay`, 2s), so nothing in the hero moves while the preloader is on screen; on later pages, with no preloader, they start straight away. It plays once per visit (sessionStorage), and not at all under reduced motion; a 4s CSS failsafe clears it if its script never runs. Hovering the name or any header link (page links, email, phone) rolls its letters: each slides up out of a one-line window while a copy rolls in from below (0.6s, 25ms after the letter before), copied over the text at its exact kerned positions. Mouse and trackpad only, and not under reduced motion. On the home page, clicking the name scrolls to the top instead of reloading. The phone menu's page links are set in Coconat too.

### Hierarchy
- **Hero** (400, 2.25rem on phones, about 3.8rem on a laptop, 4rem at most, 1.2): the home statement; the closing title uses the same size at 1.04. Max 21ch.
- **Display** (400, up to 5.75rem, 1.04): the closing "Hiring for…" line and project titles. Max about 14–21ch.
- **Index** (400, about 1.6rem on phones, 2.5rem on a laptop, 3rem at most, 1.08): client names in the home project index, in Coconat so they match the page title they travel into. On My Work, phones get a compact list (`compact`): names at 1.375rem and arrows at 20px in full white instead of 55% opacity.
- **Page title** (400, up to 4.5rem, 1.1): the title inside each page header; the project name lands here from the index.
- **Headline** (400, up to 3.25rem, 1.2): footer name (in Coconat), case-study quotes, "coming soon" heading, phone menu links (in Coconat).
- **Title** (400, up to 2.4rem, 1.2): section headings such as "Education History". "Selected work" on the home page is deliberately a small UI-size label in Commissioner, not a Title.
- **Subtitle** (400, up to 1.75rem, 1.3): project card titles, project summaries, contact links.
- **Lead** (400, up to 1.35rem, 1.4): page header ledes (max 40ch), history rows, closing text, and the summary on project pages (max 40ch).
- **Body** (400, 1.125rem, 1.55): long-form case-study prose, max 34rem.
- **UI** (400, 1.0625rem): navigation, buttons, meta lines, form fields.
- **Label** (400, 0.9375rem): legal line, captions, form labels.

### Named Rules
**The Two Face Rule.** Coconat Regular for headings and project names, Commissioner for everything else (an owner decision). No third face, no mono, no system display face.

**The No Bold Rule.** Every role is weight 400 and `font-synthesis` is off. Emphasis comes from size, tone or plum. The one exception is bold written into case-study text (`<strong>`), which Commissioner shows in its real bold.

**The Tight At Scale Rule.** Display and index sizes take negative tracking (-0.015em and -0.01em) and line-heights near 1; text at UI size and below keeps default tracking.

## Layout

Full-width sections with a fluid side gutter (`gutter`, 1.25rem to 3.5rem); no max-width container on the page itself, so rules and plum fields run edge to edge. Section rhythm comes from `section` (4rem to about 8.4rem) and inside-section rhythm from `space-m`.

The home page opens with a 8fr / 4fr grid from 64rem: the "open to roles" status line over the hero statement on the left, the role line and actions bottom-aligned right. On phones the hero stacks with an even rhythm: 1.75rem from statement to intro text and from intro text to buttons. The project index follows immediately under a full-width white rule, one row per project with name, meta and arrow. The meta is the project's industry, then its role (or type of work, when projects differ) and year where set, in Ash at 1.0625rem: under the name on phones, a right-aligned column beside the arrow from 48rem. Under the list, a short note in Ash on the left (editable as "Selected work note" in Pages CMS) balances the View all work button on the right, mirroring the label and count above the list; on phones the note sits above the button. Inner pages are a header (in Ink, with the title at exactly the height of a project page's title: 7.5rem, plus the room the "All work" link takes, plus `clamp(4rem, 12vh, 8rem)`) over an ink section that starts 2–3.5rem below it (`clamp(2rem, 4vw, 3.5rem)`, the same on My Work, My Resume and Contact), with full section space only at the bottom; project pages open with their own hero instead. Text measures are capped by `ch` or rem (prose 34rem, case-study text 40rem). Two-column layouts (about, contact) use 5/7 or 4/8 splits from 64rem; on the home About section the text and facts fill the whole 7 column rather than the 34rem prose measure.

Breakpoints in use: 40rem, 48rem, 60rem (header switches to the three-part bar), and 64rem.

## Elevation & Depth

Flat. Depth comes from ground changes (ink, white, plum) and from layering during motion, not from shadows. The one shadow is on the hover preview image that floats beside the cursor over the project index, where an image genuinely sits above the page. The availability dot carries a pulsing green halo, which is a signal, not elevation.

### Shadow Vocabulary
- **Peek lift** (`box-shadow: 0 1.5rem 3rem -1rem rgb(0 0 0 / 0.6)`): the floating project preview over the index only.

### Named Rules
**The Flat Ground Rule.** Sections, rows, cards and buttons sit flat. A shadow is allowed only on something that floats over the page under the pointer.

## Shapes

Mostly square: sections, rows, plum fields, inputs and the history table have no radius. Images and the live-site page take a small 4px corner (`sm`). Buttons, the closing contact tiles and button-like controls (the viewer's Desktop/Phone toggle and "click to explore" label) take the same 0.25rem corner (`sm`). The live-site viewer frame keeps a softer 11.25px corner (`xl`). Small utility controls (the live-site address) are full pills. Circles appear only in the status dot and the cursor ring. Lines are always 1px (2px only for a focused input underline, a hovered link underline and the menu bars).

## Components

### Buttons
Quiet outlines that fill with plum on hover.
- **Shape:** softly rounded (11.25px), minimum 3rem tall, 0.6rem by 1.5rem padding, 1px border in the current text colour.
- **Outline (default):** transparent with current-colour text and border. Hover fills Plum with white text, on ink and on `.light` alike.
- **Solid:** Plum fill with white text, hovering to Plum Bright (`#93265c`, plum 15% toward white).
- **On a plum header** (`tone="plum"`, not currently used) plum would vanish, so the solid fill and the outline hover are Ink instead, the solid hovering to #333.
- **Arrow:** an optional thin 1.5px-stroke arrow nudges 0.2rem in its direction on hover over 0.4s.
- **Focus:** 2px outline, offset 4px, white on dark and plum on light.

### Pill controls

### Project index row (signature)
- Ruled top and bottom with `line-on-dark`; name at Index size, meta in Ash, a thin arrow at 55% opacity.
- **Hover / focus:** a plum field wipes in from the left edge to edge across the gutter (clip-path, 0.65s), the name slides right up to 1.75rem, the meta turns Plum Veil, the arrow brightens and steps left. Under reduced motion the plum fades in instead.
- On a fine pointer a preview follows the cursor (22rem wide, 8:9, 4px corners, the only shadow in the system), 3rem to the right of it (to the left near the right edge), centred on it and kept on screen below the header. It shows the project's phones-and-laptop animation (the Device showcase scene, starting from its first frame each time; its screenshots load on first hover), else its silent looping preview video, else its cover, else one of five placeholder clips in turn, cropped to the 8:9 frame. It builds up with the rising Plum bars on first appearance, and moving to another project swaps it with the same bars (0.7s each, 40ms steps): the old one above the bars, the new one below. Under reduced motion the swap is instant and the animation or video holds its first frame.
- Clicking opens the project with the rising bars (see Project hero), and the name travels up with the bars into the project title.

### Page header
Ink, to match the home page (`tone="ink"`): white title bottom-aligned, ledes and facts in Plum Veil, buttons below. Used on My Work, My Resume, Contact and the 404 page. A plum version (`tone="plum"`: a radial fall-off from the top-right corner to plum 45% toward black, sweeping in from the left on arrival) remains in `PageHero.astro` but no page uses it.

### Project hero (signature)
- On Ink. With a cover, the image runs full width and a full screen tall (34–64rem) and settles from 1.06 scale over 1.8s on load. Without one, the hero is only as tall as its words, with the title set well below the back link like the home page's opening.
- Title (Display size), summary and the bottom bar are laid over the bottom-left, under Ink shading when there is a cover: 78% → 70% at 12rem → clear by 20rem at the top for the menu and back link, and 92% → 80% → 52% → clear from the bottom. This keeps every line of text at 4.5:1 or better even on an all-white screenshot.
- **Reach tag:** in the top-right corner, level with the back link, a faint tag (0.25rem corners, 8% white fill, no border, so it reads as a label rather than a button) says "13 projects across 13 industries", the numbers in white and the words in Plum Veil. Both are counted from the content: published projects, and distinct industries among those with one filled in. Below 30rem it shortens to "Across 13 industries" to stay beside the back link, and drops under it only if even that won't fit. It's left out with fewer than two industries.
- **Bottom bar:** above a 25% white rule, the project's details as label (Plum Veil) over value: Client (when it differs from the name), My role, Industry, Type of work, Year, Timeline, Built with and Website, each left out when empty. At the right end an outline button with a down arrow jumps to what follows: "Explore the live site" when the project has one, otherwise "Read the case study". On phones the details wrap and the button drops below them.
- **Rising bars:** opening a project (from the index, a card or "Next:"), five Plum bars rise from the bottom in 50ms steps to cover the page, hold, then carry on off the top to reveal the project (0.9s each, ease-in-out). The project name rides over the bars to its new place. Only navigations into a project page use it; everything else keeps the instant swap.
- **Next project:** at the foot of a case study, above a white rule, "Next:" in Ash then the next project's name, both in Coconat (2rem on phones up to 3.5rem, 1.1, -0.015em), with a Plum Blush arrow that nudges right on hover while the name underlines.

### Live site viewer
- On a project page with a website link, the client's live site runs in a panel outlined with a 25% white rule (11.25px corners) on the ink body, straight under the hero and before the case study. The heading "Explore the live site" (Headline) and an Ash lead sit above it.
- **Toolbar:** Desktop / Phone pill toggle on the left (from 48rem, with JS), the site's address in a faint white pill in the middle with a reload-to-home button, and "Open in a new tab" with an up-right arrow on the right.
- **Screen:** the site sits on a white page 84svh tall (72svh on phones). Phone narrows it to 390px with 1.5rem corners, the site reflowing as it goes (0.7s); under reduced motion it switches at once. When the screen is narrower than 390px (on phones), the site is laid out at 430px, a large phone, and scaled down to fit (about 75% on a typical phone), so its real mobile layout shows with room to breathe. In the Desktop view (from 48rem, where the Desktop / Phone switch shows), the site is laid out at 1440px, a laptop, and scaled down to fit (about 74% on a 1190px-wide window, 90% at 1440), so its real desktop layout shows rather than a squeezed one; switching from Phone back to Desktop grows it smoothly without re-flowing. A long address ends in "…" rather than spilling out of the toolbar.
- **Click to explore:** until clicked, a clear layer covers the site so scrolling passes on to the page, with a Plum label edged in 40% white ("Click to explore", "Tap to explore" on touch). Clicking hands the pointer and scrolling to the site and hides the cursor ring; moving or tapping anywhere else on the page hands them back.
- The site can't navigate this page away (no top-navigation in the sandbox). The "Show the live website" setting in Pages CMS turns the viewer off for sites that refuse to be framed.

### Device showcase
- Beside the case study (or "Case study coming soon"), the client's site plays on devices in an 8:9 panel (11.25px corners) filled with the project's **Showcase colour**, usually the client's brand colour, else Plum. From 64rem the case study splits into two equal columns with the panel on the right, sticky 6.5rem from the top and no taller than the screen allows; below that it follows the write-up, up to 34rem wide.
- **Loop (18s):** two phones scroll the mobile site, the second further down the page (0–6s); the second slides behind the first, which grows into a laptop lid as a silver base unfolds and the screen fades to the desktop site (6–7.6s); the laptop scrolls the desktop site and back (7.6–16.4s); it folds back into the phones (16.4–18s), so the loop has no jump. Scrolls ease in and out (cubic) with pauses between them. Timing and device shapes come from the Accountants Plus hero video made for Soapbox Digital Media.
- **Drawn live:** the scene is `ShowcaseStage.astro` and the animation `src/lib/showcase.ts`, shared with the hover preview on the project lists. Devices are CSS (#121214 bodies with soft black shadows, a silver gradient base), sized in container units of an 800 × 900 stage so the scene scales with the panel. The screens scroll two tall screenshots (about 600px wide for the phone, 1200px for the laptop) taken by `npm run showcase`.
- **Behind the devices:** five upright 10% white bars, rising one after another (1.1s, 70ms apart) the first time the panel is seen, echoing the rising bars that open each project.
- **Motion and control:** it plays only while on screen and the tab is visible, resuming where it left off. A pause / play button (2.5rem, 0.25rem corners, 60% ink) sits in the bottom-right corner. With reduced motion it holds on the first frame, with the bars already in place, and the button offers Play. The panel is one image to screen readers, described as the site "scrolling on two phones, then on a laptop".

### Inner pages
Every page below its header sits on Ink, like the home page: My Work, My Resume, Contact and the body of each project page. The only white ground left is the home page's About section. My Work lists every project with the same index rows and floating preview as the home page (`ProjectIndex.astro`), with the type-of-work filter above when projects differ.

### Inputs / Fields
- **Style:** underline only (1px current colour), no fill, no radius; labels sit in a 15rem column beside the field from 48rem.
- **Focus:** the underline thickens to 2px; no outline.
- **Placeholder:** current colour at 62% opacity.

### Navigation
Header sticks to the top of every page on a solid Ink backing, in white UI text: nav left, name centred, email and phone right from 60rem, on a grid of 1fr / auto / 1fr, which becomes three equal columns from 72rem, so the name sits exactly in the middle. Nav links rest in Plum Veil and turn white on hover or when current. Below 60rem a menu icon (two white bars, 24px wide, 2px tall, 4px apart, in a 44px tap target) opens a full-screen ink menu with links at Headline size; the bars cross into an X while it's open (0.4s); its page links are in Coconat. Its page and contact links are set in Coconat (0.9375rem on desktop). Once the page scrolls, the header tightens (padding 1.8rem to 1.25rem, 0.4s) and gains a 25% white hairline underneath. There is no separate floating contact bar or button on phones.

Footer is Plum on every page, with white text, Plum Veil sign-off and legal line, and a 30% white rule above the legal line. As it first scrolls into view (25% visible), five plum bars rise from its bottom edge one after another (0.7s each, 0.05s apart, cubic-bezier(0.76, 0, 0.24, 1)) to fill it from ink, the same bars as opening a project but staying put. Under reduced motion, or without scripts, it is simply plum.

### Cursor ring (signature)
A 40px ring with a 1.5px Plum Blush stroke trails the pointer; over light sections it switches to Plum. Over links it scales 1.5x and fills with 16% of its colour. It hides while the pointer is handed to an embedded site, and reappears at the pointer on the way out. Owner commitment; it stays.

### Closing section
Ink field, leading into the plum footer: the title at Hero size and Lead text in 75% white, side by side from 64rem in the hero's 8fr / 4fr split (text bottom-aligned with the title, right edge lined up with the header's contact details, max 22rem), stacked on phones. Below, the email address in Coconat (up to 3rem) with an underline that draws in on hover, then three tiles for call, message and resume. Hovering or tabbing to a tile fills it Plum with the transition's five bars, rising from the bottom 40ms apart (0.5s, cubic-bezier(0.76, 0, 0.24, 1)) and leaving off the top when the pointer goes; under reduced motion it fills at once.

## Do's and Don'ts

### Do:
- **Do** set headings and project names in Coconat Regular and everything else in Commissioner, both at weight 400, and build hierarchy from the type scale tokens.
- **Do** use Plum as a full field (row sweep, rising bars, footer) and Plum Blush for plum lines or text on ink.
- **Do** divide content with 1px rules (`line-on-dark` / `line-on-light`) rather than boxes or cards.
- **Do** move things with `cubic-bezier(0.16, 1, 0.3, 1)` and give every movement a reduced-motion fallback (fade, or no movement).
- **Do** keep inner pages on Ink, with secondary text in Ash and rules in `line-on-dark`, so the whole site reads as one dark room.

### Don't:
- **Don't** introduce a third typeface or a bold weight.
- **Don't** add shadows to sections, rows, cards or buttons; the only shadow belongs to an image floating under the pointer.
- **Don't** use green for anything but the availability dot, or add any other accent hue.
- **Don't** set full Plum text or thin plum lines on the ink ground; use Plum Blush there.
- **Don't** wrap projects in bordered or filled cards; projects are index rows.
