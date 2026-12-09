// The phones-and-laptop animation drawn by ShowcaseStage.astro: two phones
// scroll the mobile site, merge into a laptop that scrolls the desktop site,
// then fold back into the phones. An 18-second loop; timing and device shapes
// follow the Accountants Plus hero video made for Soapbox Digital Media.
//
//   0–6 s      two phones scroll the mobile site (the second further down)
//   6–7.6 s    the second phone slides behind the first, which grows into a
//              laptop lid; the base unfolds and the screen fades to desktop
//   7.6–16.4 s the laptop scrolls the desktop site and returns to the top
//   16.4–18 s  it folds back into the phones, matching the first frame
//
// Used beside the case study (DeviceShowcase.astro) and in the hover preview
// on the project lists (ProjectIndex.astro).

export const LOOP = 18;

// Everything is placed in stage units: the stage is 800 × 900 units, and
// 8 units are 1cqw, so the whole scene scales with its box.
const cq = (units: number) => `${units / 8}cqw`;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, m: number) => a + (b - a) * m;
const smooth = (a: number, b: number, v: number) => {
  const x = clamp((v - a) / (b - a));
  return x * x * (3 - 2 * x);
};

type Keys = [number, number][];
// The value at time t, easing between keyframes
function at(keys: Keys, t: number) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [a, va] = keys[i];
    const [b, vb] = keys[i + 1];
    if (t >= a && t <= b) return va + (vb - va) * ease((t - a) / (b - a || 1));
  }
  return keys[keys.length - 1][1];
}

// Device shapes: [x, y, width, height, radius, bezel top, bezel side, bezel bottom, screen radius]
type Shape = number[];
const PHONE_1: Shape = [171, 150, 238, 496, 38, 8, 8, 8, 30];
const PHONE_2: Shape = [431, 250, 238, 496, 38, 8, 8, 8, 30];
const LID: Shape = [60, 214, 680, 442, 18, 18, 14, 16, 4];
const BASE = { x: 22, y: 656, w: 756, h: 26 };
// A screen's height in multiples of its width
const PHONE_SCREEN = 480 / 222;
const LAPTOP_SCREEN = 408 / 652;

// 0 = two phones, 1 = laptop
const morph = (t: number) =>
  t < 6 ? 0 : t < 7.6 ? ease((t - 6) / 1.6) : t < 16.4 ? 1 : ease(1 - (t - 16.4) / 1.6);

// Scroll positions, in screens, turned into multiples of the image's width
// and kept within the screenshot
function scrollKeys(keys: Keys, screen: number, ratio: number, from = 0): Keys {
  const max = Math.max(0, ratio - screen);
  return keys.map(([t, s]) => [t, Math.min((from + s) * screen, max)]);
}

function place(device: HTMLElement, screen: HTMLElement, g: Shape) {
  const [x, y, w, h, r, top, side, bottom, sr] = g;
  Object.assign(device.style, { left: cq(x), top: cq(y), width: cq(w), height: cq(h), borderRadius: cq(r) });
  const sw = w - 2 * side;
  Object.assign(screen.style, { left: cq(side), top: cq(top), width: cq(sw), height: cq(h - top - bottom), borderRadius: cq(sr) });
  return sw;
}

// Returns a function that draws the stage at time t (in seconds)
export function drawer(stage: HTMLElement) {
  const get = (name: string) => stage.querySelector<HTMLElement>(`[data-${name}]`)!;
  const [d1, s1, m1, k1, cam, d2, s2, m2, base] = ['d1', 's1', 'm1', 'k1', 'cam', 'd2', 's2', 'm2', 'base'].map(get);
  const phoneRatio = Number(stage.dataset.phoneRatio);
  const laptopRatio = Number(stage.dataset.laptopRatio);

  // The first phone scrolls from the top, the second from further down
  const phoneScreens = phoneRatio / PHONE_SCREEN;
  const second = Math.max(0, Math.min(phoneScreens - 1 - 1.8, (phoneScreens - 1) * 0.5));
  const P1 = scrollKeys([[0, 0], [1, 0], [2, 0.9], [3, 0.9], [4, 1.85], [4.8, 1.85], [5.8, 0], [18, 0]], PHONE_SCREEN, phoneRatio);
  const P2 = scrollKeys([[0, 0], [1.3, 0], [2.3, 0.9], [3.3, 0.9], [4.3, 1.8], [5.2, 1.8], [6, 0], [18, 0]], PHONE_SCREEN, phoneRatio, second);
  const LP = scrollKeys(
    [[0, 0], [8.4, 0], [9.4, 1.85], [10.4, 1.85], [11.4, 3.8], [12.4, 3.8], [13.4, 5.85], [14.6, 5.85], [15.8, 0], [18, 0]],
    LAPTOP_SCREEN,
    laptopRatio,
  );

  return (t: number) => {
    const m = morph(t);
    // The first phone grows into the laptop lid
    const g = PHONE_1.map((v, i) => lerp(v, LID[i], m));
    const sw = place(d1, s1, g);
    m1.style.width = cq(sw);
    k1.style.width = cq(sw);
    m1.style.transform = `translateY(${cq(-at(P1, t) * sw)})`;
    k1.style.transform = `translateY(${cq(-at(LP, t) * sw)})`;
    m1.style.opacity = String(1 - smooth(0.25, 0.65, m));
    k1.style.opacity = String(smooth(0.35, 0.75, m));
    Object.assign(cam.style, { left: cq(g[2] / 2 - 3), top: cq(g[5] / 2 - 3), opacity: String(smooth(0.6, 1, m)) });

    // The second phone slides in behind the first and fades
    const m2Amount = smooth(0, 0.55, m);
    const g2 = PHONE_2.slice();
    g2[0] = lerp(PHONE_2[0], 300, m2Amount);
    g2[1] = lerp(PHONE_2[1], 230, m2Amount);
    const sw2 = place(d2, s2, g2);
    m2.style.width = cq(sw2);
    m2.style.transform = `translateY(${cq(-at(P2, t) * sw2)})`;
    d2.style.opacity = String(1 - m2Amount);
    d2.style.transform = `scale(${lerp(1, 0.86, m2Amount)})`;

    // The laptop base unfolds under the lid
    const mb = smooth(0.45, 1, m);
    Object.assign(base.style, {
      left: cq(BASE.x),
      top: cq(BASE.y - (1 - mb) * 10),
      width: cq(BASE.w),
      height: cq(BASE.h),
      opacity: String(mb),
      transform: `scaleX(${lerp(0.55, 1, mb)})`,
    });
  };
}

// Plays a stage's loop on animation frames. `pause` keeps the place;
// `restart` goes back to the first frame.
export function player(stage: HTMLElement) {
  const draw = drawer(stage);
  let t = 0;
  let last: number | null = null;
  let raf = 0;
  const frame = (now: number) => {
    if (last !== null) t = (t + Math.min(0.1, (now - last) / 1000)) % LOOP;
    last = now;
    draw(t);
    raf = requestAnimationFrame(frame);
  };
  draw(0);
  return {
    play() {
      if (raf) return;
      last = null;
      raf = requestAnimationFrame(frame);
    },
    pause() {
      cancelAnimationFrame(raf);
      raf = 0;
    },
    restart() {
      t = 0;
      last = null;
      draw(0);
    },
  };
}

// Gives a stage made with `deferred` its screenshots
export function load(stage: HTMLElement) {
  stage.querySelectorAll<HTMLImageElement>('img[data-src]').forEach((img) => {
    if (!img.getAttribute('src')) img.src = img.dataset.src!;
  });
}
