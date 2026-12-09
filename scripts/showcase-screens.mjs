// Takes the phone and laptop screenshots for a project's device showcase
// (src/components/DeviceShowcase.astro) from its live website, saves them in
// src/assets/portfolio and fills in the project's showcase fields. It also
// picks up the site's brand colour for the panel behind the devices, if the
// project doesn't have one yet.
//
//   npm run showcase                          projects that don't have them yet
//   npm run showcase -- kelly-residential     just this project (retakes them)
//   npm run showcase -- --all                 retake every project
//
// Needs Google Chrome, and Playwright installed once with:
//   npm install --no-save playwright-core
import { createRequire } from 'node:module';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const require = createRequire(path.join(root, 'package.json'));
const load = (name) => {
  try {
    return require(name);
  } catch {
    return null;
  }
};
const playwright = load('playwright-core');
const sharp = load('sharp');
if (!playwright || !sharp) {
  console.error('This needs Playwright. Install it once with: npm install --no-save playwright-core');
  process.exit(1);
}

const contentDir = path.join(root, 'src/content/portfolio');
const assetDir = path.join(root, 'src/assets/portfolio');

// How each device sees the site. `keep` is how much of the page to keep, in
// CSS pixels; `out` is the saved image's width. The showcase scrolls about two
// screens on the first phone, two more further down on the second, and six on
// the laptop.
const devices = {
  phone: { width: 390, height: 844, scale: 2, mobile: true, keep: 4800, out: 600 },
  laptop: { width: 1440, height: 900, scale: 1, mobile: false, keep: 6400, out: 1200 },
};

// Cookie notices, popups and chat bubbles that would sit over the screenshot
const hide = [
  '.brx-popup',
  '#cmplz-cookiebanner-container', '.cmplz-cookiebanner', '#cookie-notice', '#cookie-law-info-bar',
  '.cky-consent-container', '.cky-overlay', '#CybotCookiebotDialog', '#onetrust-banner-sdk',
  '#moove_gdpr_cookie_info_bar', '.cookie-banner', '.cookie-consent', '#wpadminbar',
  '.grecaptcha-badge', '#tidio-chat', '#hubspot-messages-iframe-container', '.wa__btn_popup',
].join(',');

const args = process.argv.slice(2);
const all = args.includes('--all');
const only = args.filter((a) => !a.startsWith('--'));

const browser = await playwright.chromium.launch({ channel: 'chrome' });
const files = (await readdir(contentDir)).filter((f) => f.endsWith('.md'));

for (const file of files) {
  const slug = file.replace(/\.md$/, '');
  const source = await readFile(path.join(contentDir, file), 'utf8');
  const field = (name) => source.match(new RegExp(`^${name}:[ \\t]*(.*)$`, 'm'))?.[1].trim().replace(/^["']|["']$/g, '');
  const url = field('liveUrl');
  if (!url) continue;
  if (only.length ? !only.includes(slug) : !all && field('showcasePhone') && field('showcaseLaptop')) continue;

  process.stdout.write(`${slug}: `);
  try {
    let colour;
    for (const [name, device] of Object.entries(devices)) {
      const { buffer, primary } = await capture(url, device);
      colour ??= primary;
      await sharp(buffer)
        .resize({ width: device.out })
        .webp({ quality: 80, effort: 6 })
        .toFile(path.join(assetDir, `${slug}-showcase-${name}.webp`));
      process.stdout.write(`${name} `);
    }
    let text = source;
    text = setField(text, 'showcasePhone', `/src/assets/portfolio/${slug}-showcase-phone.webp`);
    text = setField(text, 'showcaseLaptop', `/src/assets/portfolio/${slug}-showcase-laptop.webp`);
    if (!field('brandColour') && colour) text = setField(text, 'brandColour', `"${colour}"`);
    await writeFile(path.join(contentDir, file), text);
    console.log(colour ? `(colour ${field('brandColour') || colour})` : '');
  } catch (error) {
    console.log(`failed: ${error.message.split('\n')[0]}`);
  }
}

await browser.close();

async function capture(url, device) {
  const context = await browser.newContext({
    viewport: { width: device.width, height: device.height },
    deviceScaleFactor: device.scale,
    isMobile: device.mobile,
    hasTouch: device.mobile,
  });
  const page = await context.newPage();
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 45000 });
    await page.addStyleTag({ content: `${hide} { display: none !important; } html { scroll-behavior: auto !important; }` });
    // Scroll down through the part that's kept, so lazy images load and
    // scroll-triggered animations play, then back to the top. Some sites fade
    // sections out again once they leave the screen, so note how everything
    // looked while it was on screen and put that back afterwards.
    await page.evaluate(async (keep) => {
      document.querySelectorAll('img[loading="lazy"]').forEach((img) => (img.loading = 'eager'));
      const wait = (ms) => new Promise((done) => setTimeout(done, ms));
      const seen = new Map();
      for (let y = 0; y < keep; y += innerHeight * 0.6) {
        scrollTo(0, y);
        await wait(700);
        for (const el of document.querySelectorAll('body *')) {
          const box = el.getBoundingClientRect();
          if (!box.width || box.bottom < 0 || box.top > innerHeight) continue;
          const style = getComputedStyle(el);
          const opacity = parseFloat(style.opacity);
          if (opacity > (seen.get(el)?.opacity ?? -1)) {
            seen.set(el, { opacity, transform: style.transform, filter: style.filter, clipPath: style.clipPath });
          }
        }
      }
      scrollTo(0, 0);
      await wait(800);
      for (const [el, was] of seen) {
        if (parseFloat(getComputedStyle(el).opacity) >= was.opacity - 0.05) continue;
        el.style.setProperty('transition', 'none', 'important');
        el.style.setProperty('opacity', String(was.opacity), 'important');
        el.style.setProperty('transform', was.transform, 'important');
        el.style.setProperty('filter', was.filter, 'important');
        el.style.setProperty('clip-path', was.clipPath, 'important');
      }
    }, device.keep);
    await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(1500);
    const { height, primary } = await page.evaluate(() => {
      // Bars and buttons pinned to the bottom of the screen would otherwise
      // float in the middle of the screenshot
      for (const el of document.querySelectorAll('body *')) {
        if (getComputedStyle(el).position === 'fixed' && el.getBoundingClientRect().top > innerHeight / 2) {
          el.style.setProperty('display', 'none', 'important');
        }
      }
      return { height: document.documentElement.scrollHeight, primary: brandColour() };

      // The site's brand colour as a hex code: Automatic.css's --primary, or
      // the theme colour. Drawn on a canvas so any colour format (hex, rgb,
      // oklch) comes out the same way.
      function brandColour() {
        const css = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
        const meta = document.querySelector('meta[name="theme-color"]')?.getAttribute('content');
        if (!css && !meta) return undefined;
        const probe = document.createElement('i');
        probe.style.color = css ? 'var(--primary)' : meta;
        document.body.append(probe);
        const colour = getComputedStyle(probe).color;
        probe.remove();
        const ctx = document.createElement('canvas').getContext('2d');
        ctx.fillStyle = '#010203';
        ctx.fillStyle = colour;
        if (ctx.fillStyle === '#010203') return undefined;
        ctx.fillRect(0, 0, 1, 1);
        const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
        return `#${[r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('')}`;
      }
    });
    const buffer = await page.screenshot({
      fullPage: true,
      clip: { x: 0, y: 0, width: device.width, height: Math.min(device.keep, height) },
    });
    return { buffer, primary };
  } finally {
    await context.close();
  }
}

// Sets a front-matter field. A new one goes after the showcase fields already
// there, or after the cover fields.
function setField(text, name, value) {
  const line = new RegExp(`^${name}:.*$`, 'm');
  if (line.test(text)) return text.replace(line, `${name}: ${value}`);
  for (const after of ['showcaseLaptop', 'showcasePhone', 'coverAlt', 'cover', 'title']) {
    const anchor = new RegExp(`^${after}:.*$`, 'm');
    if (anchor.test(text)) return text.replace(anchor, (m) => `${m}\n${name}: ${value}`);
  }
  return text;
}
