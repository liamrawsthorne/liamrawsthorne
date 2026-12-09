# liamrawsthorne.com

Liam Rawsthorne's portfolio, rebuilt from the WordPress site as a fast static site with [Astro](https://astro.build). Content is edited in [Pages CMS](https://pagescms.org), the site is hosted on Cloudflare, and messages from the contact form arrive by email through [Web3Forms](https://web3forms.com). All three are free.

```
Edit in Pages CMS  →  saves to GitHub  →  Cloudflare rebuilds the site (about a minute)
```

The page addresses are the same as on the WordPress site (`/my-work/`, `/my-resume/`, `/contact/`, `/portfolio/kennedy-smith/` and so on), so existing links keep working after the switch.

## What's carried over, and what's fixed

The look carries over from the WordPress site: Instrument Serif, the dark home page with white rules, plum, the ring cursor and the green "open to roles" dot. It no longer needs WordPress, Bricks, GSAP or jQuery, and pages load with almost no JavaScript.

## The December 2026 redesign

The site positions you as a product and UX designer and is aimed at hiring managers for product and UX roles, so the work comes first:

- **Home page:** a headline that says what you do and what role you want, then every project as a large list that starts on the first screen. Hovering a project sweeps it plum and plays its phones and laptop animation beside the pointer, the same one as beside its case study (see "Showing the phones and laptop animation"). Below that, a short "about" section with your current job and degree, then a plum closing section with your email, a Copy button, your phone number and links to the contact form and resume. Work and education history now live on the My Resume page.
- **Page transitions:** in Chrome, Edge and Safari, opening a project sends plum bars rising up the screen to reveal it, while the project's name travels into its title. Other browsers, and anyone who has asked their device for reduced motion, load the page normally.
- **Project pages:** open with the project's cover image across the whole screen, with its name, summary and details over the bottom. Until you upload a cover, the page opens on black with just the name and details. A tag in the top corner says how many projects you've done across how many industries, counted from each project's Industry field.
- **Live websites:** when a project has a website link, its page shows the real site in a viewer, so visitors can scroll and click around it without leaving. Desktop and Phone buttons switch the size, so the mobile version can be seen on a laptop. See "Showing the live website".
- **Phones and laptop animation:** beside each case study, the project's website scrolls on two phones that merge into a laptop, which scrolls the desktop site, then fold back into the phones, on a panel in the client's brand colour. It's drawn live from two screenshots, so it stays sharp and light. See "Showing the phones and laptop animation".
- **Black inner pages:** My Work, My Resume, Contact and the project pages all sit on the same black as the home page. My Work uses the home page's big project list, with the same plum sweep and hover video.
- **Project details:** along the bottom of each project's hero: client, your role, industry, type of work, year, timeline, what it was built with and the website, each shown only when filled in. A button beside them jumps down to the live site, which comes before the case study (or to the case study if there's no live site). Projects without a case study say so, with a button to email you about that project.
- **Footer:** your name, the menu and your contact details, in place of the scrolling name.
- **Link previews:** sharing the site on LinkedIn, Slack or by message shows a preview image (`public/og.png`), and search engines get structured details about you.
- **Cursor ring:** easier to see on dark backgrounds, and it swells over anything clickable.

`PRODUCT.md` records who the site is for and the principles behind these choices.

Fixed along the way:

- **Mobile navigation:** there's now a menu icon (two thin bars). On the old site the menu was hidden on phones.
- **My Resume** and **Contact** were blank. They now show your history and the contact form.
- **Project pages** now show their text. The form that appeared white-on-white is gone.
- **The contact form** now has a Send button and actually sends.
- **The stock photo** on every project is replaced by a neutral placeholder until you add real screenshots. NABA and Kennedy Smith no longer show empty gaps.
- **"July 2021 -"** now reads "July 2021 – Present", and the work history has a heading.
- **Client names** on the home page now link to their project pages.
- **The "Open For Roles" line** no longer hides behind the contact bar on phones.
- **Pages have search descriptions.** The old site had none.

## 1. Run it locally

You need Node.js 22.23 or newer (24 is recommended).

```sh
npm install
npm run dev
```

Open http://localhost:4321.

## 2. Put it online with Cloudflare (free)

1. Put this folder in a new GitHub repository and push it.
2. Sign up at [dash.cloudflare.com](https://dash.cloudflare.com) (free).
3. Go to **Workers & Pages**, select **Create application**, then **Import a repository**. Pick your repository.
4. Use these settings:
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
5. Select **Save and Deploy**. A minute later the site is live at `https://liamrawsthorne.<your-subdomain>.workers.dev`. Check it there before moving the domain.

### Moving liamrawsthorne.com

1. In Cloudflare, **add your domain** (`liamrawsthorne.com`). Cloudflare copies your existing DNS records and gives you two nameservers.
2. **Check your email records before you switch.** In Cloudflare's DNS list, make sure the MX records (and any TXT records for SPF or DKIM) match the ones at your current host. If they're missing, add them, or email to hello@liamrawsthorne.com will stop arriving.
3. At the company you bought the domain from, **replace the nameservers** with Cloudflare's. This can take a few hours to take effect.
4. Open your Worker, go to **Settings > Domains & Routes > Add > Custom domain**, and add both `www.liamrawsthorne.com` and `liamrawsthorne.com`. HTTPS is set up for you.
5. Once the new site is working on your domain, you can cancel the WordPress hosting.

## 3. Edit content in Pages CMS (free)

1. Go to [app.pagescms.org](https://app.pagescms.org) and sign in with GitHub.
2. Install the Pages CMS GitHub App and give it access to this repository.
3. Open the repository. You'll see:
   - **Portfolio**: one entry per project
   - **Site details**: homepage headline and introduction, the "about me" section, the closing contact section, job title, the "open to roles" status, contact details, work and education history, CV, form key
4. Edit and save. The site updates about a minute later.

### Adding a screenshot and case study

Open a project, upload an image to **Cover image**, describe it in **Cover image description**, and save. It fills the top of the project page, and follows the cursor over the project list on the home page and My Work when the project has no preview video.

For the project page, use a landscape image at least 2400 pixels wide. The name and details sit over the bottom-left, under a dark shade that keeps them readable even on a white screenshot, so keep the important part of the image in the upper and right-hand areas.

Fill in **My role** too (for example "UX research, design and build"). Hiring managers look for it first: it shows at the top of the project page and beside the project on the home page.

**Industry**, **Year**, **Timeline** and **Built with** fill in the rest of the details at the bottom of the project's hero; any left empty are simply not shown. Industry, Built with and the website link are already filled in where the client's live site confirmed them. Year, Timeline and My role are yours to add.

Then build the case study from sections, in any order:

| Section | Use it for |
| ------- | ---------- |
| Text    | The brief, your process, the outcome. Bold, links and lists work. |
| Image   | A full-width or text-width image, with an optional caption. |
| Gallery | Two or three images side by side, such as mobile screens. |
| Quote   | A testimonial from the client. |
| Results | Outcomes as big numbers, such as "40%" and "more enquiries". |
| Video   | A YouTube or Vimeo link, or a link to an .mp4 file. |

A project with no sections shows "Case study coming soon" and a button to email you about it. Kennedy Smith already has its text from the old site. The other ten had placeholder text on the old site, so they start empty.

For design roles, a case study that covers the problem, your role, your process and what changed will do more than anything else on the site. Even three short Text sections ("The problem", "What I did", "The outcome") are a big step up.

### Adding a preview video

On the home page and My Work, hovering a project plays its phones and laptop animation beside the pointer. Moving to another project swaps it with the same rising plum bars as opening a project. A project without the animation's screenshots plays its **Preview video** there instead, or shows its cover image, or a placeholder clip. So a preview video only shows for projects without the animation, and is cropped to the same upright shape.

Projects without any of these take turns with five placeholder clips, so neighbouring projects always differ. They are in `public/videos/` (`placeholder-1.mp4` to `placeholder-5.mp4`, each with a still frame `.jpg`). All five are from Mixkit, under the Mixkit Stock Video Free License (free for commercial use, no credit needed):

1. [Hand of a man browsing the internet on a tablet](https://mixkit.co/free-stock-video/hand-of-a-man-browsing-the-internet-on-a-tablet-41204/)
2. [HTML code on a dark background](https://mixkit.co/free-stock-video/html-code-on-a-dark-background-45378/)
3. [Design team review prototype in modern minimalist office](https://mixkit.co/free-stock-video/design-team-review-prototype-in-modern-minimalist-office-13325/)
4. [Woman browsing a fashion website, back view](https://mixkit.co/free-stock-video/woman-browsing-a-fashion-website-back-view-6070/)
5. [Creative man works on web design in modern office](https://mixkit.co/free-stock-video/creative-man-works-on-web-design-in-modern-office-13229/)

To add your own, open the project in Pages CMS and upload a clip to **Preview video**. A screen recording of the site being scrolled and clicked works well:

- 5 to 15 seconds, no sound (it plays muted and loops). It's shown 352 × 396 pixels, cropped from the middle, so keep the action central.
- MP4, ideally under 3 MB. Around 800 pixels wide is plenty.
- On a Mac, record with QuickTime Player (File → New Screen Recording), trim with Edit → Trim, then shrink it with File → Export As → 1080p, or a free app such as HandBrake.

The project's cover image, if it has one, is shown while the video loads. People who have asked their device for reduced motion see a still frame instead of the moving animation or video.

### Showing the live website

Fill in **Link to the live website** and the project page shows the site itself, under the heading "Explore the live site". Visitors click once to start using it; until then, scrolling moves the page past it as normal. The site can't send visitors away from yours, and there's always an "Open in a new tab" link.

- National Pest Control Network links to its staging address for now. Change it to the real address when the site launches.
- A few sites refuse to be shown inside another site, and some change after you've handed them over. If the viewer comes up blank or the site no longer shows your work, untick **Show the live website on the project page**. The website link stays in the project's details.
- The site in the viewer is the real thing: forms on it really send.

### Showing the phones and laptop animation

Beside the case study, on wide screens, the site scrolls on two phones that turn into a laptop and back, in an 18-second loop. It stays in view as visitors read, and follows the write-up on phones. It needs two tall screenshots, **Showcase phone screenshot** and **Showcase laptop screenshot**, and shows once both are added. **Showcase colour** sets the panel behind them (plum if empty).

The easiest way to get the screenshots is to let your computer take them from the live site. Install Playwright once (it isn't part of the site, so it's not installed with it):

```sh
npm install --no-save playwright-core
```

Then:

- `npm run showcase` takes them for every project that has a website link but no screenshots yet.
- `npm run showcase -- kelly-residential` retakes them for one project, for example after the site changes.
- `npm run showcase -- --all` retakes them all.

It saves them in `src/assets/portfolio`, fills in the two fields, and, if **Showcase colour** is empty, sets it to the site's brand colour (Automatic.css's primary colour). It needs Google Chrome. Commit and push the changes for them to go live. Cookie notices, popups and buttons pinned to the bottom of the screen are left out, and sections that fade in as you scroll are shown; if something else gets in the way, take the screenshots by hand and upload them in Pages CMS.

**Type of work:** every project is set to Website Design for now. Change each one in Pages CMS. When more than one type is in use, filter buttons appear on the My Work page. To add a new type, edit the list under `categories` in `.pages.yml`.

**Other settings:** **Show in the homepage client list** controls the big list of names, **Order** sets the sequence, and **Draft** hides a project. Set a **Year** and it appears beside the project.

## 4. Turn on the contact form (free)

1. Go to [web3forms.com](https://web3forms.com), enter `hello@liamrawsthorne.com`, and they'll email you an access key. No account is needed.
2. In Pages CMS, open **Site details** and paste the key into **Contact form key**. Save.

Messages then arrive in your inbox. Until a key is set, pressing Send opens the visitor's own email app with their message filled in, so nothing is lost.

## Editing files by hand

Everything Pages CMS edits is a plain file:

- `src/data/site.json`: your details
- `src/content/portfolio/*.md`: one file per project (the file name is the URL)
- `src/assets/portfolio/`: project images
- `public/files/`: your CV

Run `npm run check` before pushing to catch mistakes.

## Changing the design

- **Colours, fonts, spacing and page transitions:** the top and bottom of `src/styles/global.css`.
- **Home page:** `src/pages/index.astro`.
- **Header and menu:** `src/components/Header.astro`.
- **Footer:** `src/components/Footer.astro`.
- **Project list (home page and My Work):** `src/components/ProjectIndex.astro`.
- **Project page hero (full-screen image with details over it):** `src/components/ProjectHero.astro`.
- **Live site viewer on project pages:** `src/components/LiveSite.astro`.
- **Phones and laptop animation:** `src/components/DeviceShowcase.astro`; its screenshots are taken by `scripts/showcase-screens.mjs`.
- **Rising bars transition:** the end of `src/styles/global.css`; the speed is set by `animation-duration` and `animation-delay` there.
- **Ring cursor, mobile contact bar and link previews:** `src/layouts/Base.astro`.
- **Link preview image:** `public/og.png` (1200 × 630). It shows your name, "Product and UX designer who also builds" and your MSc, so update it if those change.

## Commands

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Start the local dev server at localhost:4321  |
| `npm run build`   | Build the site into `dist/`                   |
| `npm run preview` | Serve the built site locally to check it      |
| `npm run check`   | Check content and code for mistakes           |
| `npm run showcase` | Take the phone and laptop screenshots for the animation (see above) |
