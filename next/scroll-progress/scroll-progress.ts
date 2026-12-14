/*!
 * Scroll Progress · Motionmart · Chassis pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * Reading progress with a table of contents that knows where you are. It builds the contents from the article's own
 * headings, and a rail beside them fills exactly as far as you have read: through each section at that section's pace,
 * so a long section fills slowly and a short one quickly. The current heading is marked, a bar across the top shows the
 * whole article, and "4 min left" is worked out from the words still below you. Click a heading to go there.
 * Framework-free: the React, Vue and HTML exports all wrap this one file.
 */

export interface ScrollProgressOptions {
  /** The article to follow: an element or a selector. Without it, a sample article is shown in its own scroll area. */
  article?: HTMLElement | string;
  /** What scrolls: an element, or the window when the article lives in the page. Default: the window. */
  scroller?: HTMLElement;
  /** Heading levels to list. Default "h2, h3". */
  headings?: string;
  /** Reading speed in words per minute, for the time left. Default 220. */
  wpm?: number;
  /** Heading of the contents. Default "On this page". */
  title?: string;
  /** Width in px (it never grows past its container). Default 720. */
  width?: number;
  /** Height in px of the sample article's scroll area. Default 340. */
  height?: number;
  dark?: boolean;
  /** Called as the reader moves: 0–1 through the article and the index of the current heading. */
  onProgress?: (progress: number, index: number) => void;
  /** Showcase mode: reads down the sample article and back, a step every N ms while visible. */
  autoplay?: number | false;
}
export interface ScrollProgress {
  readonly progress: number;
  /** Re-read the headings (after the article changes). */
  refresh(): void;
  destroy(): void;
}

const CSS = `
.mmctp{max-width:100%}
.mmctp .mmctp__wrap{display:grid;grid-template-columns:minmax(0,1fr) 190px;gap:0;border-radius:12px;background:var(--mmct-card);box-shadow:0 0 0 1px var(--mmct-line2);overflow:hidden}
.mmctp .mmctp__main{position:relative;min-width:0}
.mmctp .mmctp__bar{position:absolute;left:0;right:0;top:0;height:3px;z-index:2;background:var(--mmct-line);pointer-events:none}
.mmctp .mmctp__bar i{display:block;height:100%;background:var(--mmct-a);transform-origin:0 50%;will-change:transform}
.mmctp .mmctp__bar.is-fixed{position:fixed;z-index:50}
.mmctp .mmctp__scroll{overflow-y:auto;padding:22px 24px 26px;scrollbar-width:thin;overscroll-behavior:contain}
.mmctp .mmctp__scroll h1{margin:0 0 8px;font:500 24px/1.15 var(--mm-font-display,var(--mm-font-body,system-ui,sans-serif));letter-spacing:-.015em;text-wrap:balance}
.mmctp .mmctp__scroll h2{margin:26px 0 8px;font:500 17px/1.25 var(--mm-font-display,var(--mm-font-body,system-ui,sans-serif));letter-spacing:-.01em}
.mmctp .mmctp__scroll h3{margin:18px 0 6px;font-weight:500;font-size:14.5px;line-height:1.3}
.mmctp .mmctp__scroll p{margin:0 0 10px;color:var(--mmct-soft);text-wrap:pretty}
.mmctp .mmctp__lede{font-size:15px}
.mmctp .mmctp__toc{position:relative;padding:18px 14px 16px 16px;border-left:1px solid var(--mmct-line);font-size:13px;min-width:0}
.mmctp.is-solo .mmctp__toc{border:0;padding:0}
.mmctp .mmctp__tt{margin:0 0 10px;font-size:12px;color:var(--mmct-faint)}
.mmctp .mmctp__list{position:relative;display:grid;gap:1px;margin:0;padding:0 0 0 13px;list-style:none}
.mmctp .mmctp__rail{position:absolute;left:0;top:0;bottom:0;width:2px;border-radius:1px;background:var(--mmct-line2);overflow:hidden}
.mmctp .mmctp__rail i{position:absolute;left:0;top:0;width:100%;height:100%;background:var(--mmct-a);transform-origin:50% 0;will-change:transform}
.mmctp .mmctp__dot{position:absolute;left:-3px;top:0;width:8px;height:8px;border-radius:50%;background:var(--mmct-a);box-shadow:0 0 0 3px var(--mmct-card);will-change:transform}
.mmctp.is-solo .mmctp__dot{box-shadow:0 0 0 3px var(--mmct-ring,transparent)}
.mmctp .mmctp__a{display:block;padding:5px 6px;border-radius:6px;color:var(--mmct-soft);text-decoration:none;line-height:1.3;transition:color .18s,background .15s}
.mmctp .mmctp__a:hover{background:var(--mmct-hover);color:var(--mmct-tx)}
.mmctp .mmctp__a.is-sub{padding-left:16px;font-size:12.5px}
.mmctp .mmctp__a.is-read{color:var(--mmct-tx)}
.mmctp .mmctp__a[aria-current]{color:var(--mmct-at)}
.mmctp .mmctp__ft{display:flex;justify-content:space-between;gap:8px;margin-top:12px;padding-top:10px;border-top:1px solid var(--mmct-line);font:400 12px/1.2 var(--mmct-num);font-variant-numeric:tabular-nums;color:var(--mmct-soft)}
.mmctp.is-narrow .mmctp__wrap{grid-template-columns:1fr}
.mmctp.is-narrow .mmctp__toc{order:-1;border-left:0;border-bottom:1px solid var(--mmct-line);padding:12px 14px 10px}
.mmctp.is-narrow .mmctp__list{grid-auto-flow:column;grid-auto-columns:max-content;overflow-x:auto;padding:0 0 8px;scrollbar-width:none}
.mmctp.is-narrow .mmctp__rail,.mmctp.is-narrow .mmctp__dot,.mmctp.is-narrow .mmctp__tt{display:none}
.mmctp.is-narrow .mmctp__a.is-sub{display:none}
.mmctp.is-narrow .mmctp__ft{margin-top:2px;padding-top:8px}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmctp-css')) return;
  const s = document.createElement('style');
  s.id = 'mmctp-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

const SAMPLE = `
<h1>Choosing a typeface for an interface</h1>
<p class="mmctp__lede">Interface type is read in glances, at small sizes, by people who came to do something else. That changes what a good typeface is.</p>
<h2>Start with the smallest size</h2>
<p>Most interface text sits between 12 and 14 pixels. Set a paragraph, a table row and a button label at those sizes before looking at anything larger. A face that is handsome at 48 pixels can close up or thin out when it is small.</p>
<p>Look at the letters that get confused: capital I, lowercase l and the figure 1; the letter O and the zero. If they can be told apart in a serial number, the face will survive real data.</p>
<h2>Check the numbers</h2>
<p>Interfaces are full of figures. Prices, counts, times and dates line up in columns, so the face needs tabular figures that share one width, or the columns will shimmer as values change.</p>
<h3>Lining and old-style figures</h3>
<p>Old-style figures dip below the baseline and suit running text. In tables and on buttons they look uneven. Choose a face where lining figures are the default or easy to switch on.</p>
<h2>Weights you will really use</h2>
<p>Three weights carry most products: regular for reading, medium for labels and emphasis, and one heavier weight used rarely. A family with nine weights is not better if the middle ones are too close to tell apart on screen.</p>
<p>Test the medium weight on a dark background. Light text on dark looks heavier than the same weight in dark on light, so a medium can read as bold.</p>
<h2>Language coverage</h2>
<p>If the product may ship in another script, check now. Adding Greek, Cyrillic or Vietnamese later with a second family rarely matches in weight and height, and the mismatch shows in every mixed line.</p>
<h2>Decide with real screens</h2>
<p>Set the busiest screen you have in each candidate: the settings page, the invoice, the table with twelve columns. The right face is usually the one you stop noticing first.</p>
`;

// ---- Chassis kit (app shell pieces: theme, springs, FLIP moves, a live announcer, menus and autoplay) ----
const CHASSIS_CSS = `
.mmct,.mmct *,.mmct *::before,.mmct *::after{box-sizing:border-box}
.mmct{--mmct-a:var(--chassis-accent,#347231);--mmct-ink:var(--chassis-ink,#ffffff);--mmct-tx:#ececef;--mmct-soft:rgb(236 236 239/.6);--mmct-faint:rgb(236 236 239/.38);
--mmct-line:rgb(255 255 255/.1);--mmct-line2:rgb(255 255 255/.18);--mmct-card:#202125;--mmct-well:#17181b;--mmct-hover:rgb(255 255 255/.05);
--mmct-at:color-mix(in srgb,var(--mmct-a) 50%,#fff);--mmct-aw:color-mix(in srgb,var(--mmct-a) 16%,transparent);--mmct-lift:0 1px 2px rgb(0 0 0/.4),0 12px 28px -10px rgb(0 0 0/.6);
--mmct-num:"SF Pro Display","Segoe UI Variable Display","Segoe UI",Roboto,system-ui,sans-serif;
position:relative;display:block;max-width:100%;-webkit-tap-highlight-color:transparent;font:400 14px/1.4 var(--mm-font-body,system-ui,sans-serif);color:var(--mmct-tx);text-wrap:pretty}
:where([data-theme=light]) .mmct:not(.mmct--dark):not(:where([data-theme=dark]) .mmct),.mmct.mmct--light{--mmct-tx:#1a1b1f;--mmct-soft:rgb(26 27 31/.62);--mmct-faint:rgb(26 27 31/.4);--mmct-line:rgb(20 20 30/.1);--mmct-line2:rgb(20 20 30/.18);
--mmct-card:#ffffff;--mmct-well:#f3f3f5;--mmct-hover:rgb(20 20 30/.045);--mmct-at:color-mix(in srgb,var(--mmct-a) 72%,#000);--mmct-aw:color-mix(in srgb,var(--mmct-a) 13%,transparent);
--mmct-lift:0 1px 2px rgb(20 20 40/.1),0 14px 30px -12px rgb(20 20 40/.28)}
:where(.mmct) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}
.mmct [hidden]{display:none!important}
.mmct :focus-visible{outline:2px solid var(--mmct-at);outline-offset:2px}
.mmct-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmct .mmct__pop{position:absolute;z-index:20;min-width:180px;padding:5px;border-radius:10px;background:var(--mmct-card);box-shadow:0 0 0 1px var(--mmct-line2),var(--mmct-lift);
transform-origin:var(--mmct-o,50% 0);animation:mmct-pop .16s cubic-bezier(.2,.8,.2,1)}
.mmct .mmct__opt{display:flex;align-items:center;gap:8px;width:100%;min-height:34px;padding:6px 10px;border-radius:7px;text-align:left;color:var(--mmct-tx);text-decoration:none;cursor:pointer}
.mmct .mmct__opt:hover,.mmct .mmct__opt[aria-selected=true],.mmct .mmct__opt.is-act{background:var(--mmct-hover)}
@keyframes mmct-pop{from{opacity:0;transform:translateY(-4px) scale(.97)}}
@media (prefers-reduced-motion:reduce){.mmct .mmct__pop{animation-duration:.01s}}
`;
export function chassisInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmct-css')) return;
  const s = document.createElement('style');
  s.id = 'mmct-css';
  s.textContent = CHASSIS_CSS;
  document.head.appendChild(s);
}
export const ctReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const ctClamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
let ctN = 0;
/** A page-unique id for ARIA wiring. */
export const ctId = (p: string) => `${p}-${(++ctN).toString(36)}${Math.random().toString(36).slice(2, 6)}`;
export function ctRoot(cls: string, dark?: boolean) {
  const r = document.createElement('div');
  r.className = `mmct ${cls}${dark === true ? ' mmct--dark' : dark === false ? ' mmct--light' : ''}`;
  return r;
}
/** Builds an element: ctEl('button', 'cls', { type: 'button' }, 'text'). */
export function ctEl<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', attrs: Record<string, string> = {}, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  return e;
}
/** A polite live region: say() announces a sentence to screen readers. */
export function ctAnnouncer(root: HTMLElement) {
  const r = ctEl('div', 'mmct-sr', { 'aria-live': 'polite', 'aria-atomic': 'true' });
  root.appendChild(r);
  let t = 0;
  return (msg: string) => {
    r.textContent = '';
    clearTimeout(t);
    t = window.setTimeout(() => (r.textContent = msg), 40);
  };
}
/** Damped spring step (x toward `to`), 240 Hz substeps; returns true while still moving. */
export interface CtSpring {
  x: number;
  v: number;
}
export function ctSpring(s: CtSpring, to: number, dt: number, k = 320, c = 28) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-(s.x - to) * k - s.v * c) * h;
    s.x += s.v * h;
  }
  return Math.abs(s.x - to) > 1e-3 || Math.abs(s.v) > 1e-2;
}
/** rAF loop that sleeps off screen; frame() returns false to stop until kick(). */
export function ctLoop(el: Element, frame: (dt: number) => boolean) {
  let raf = 0, last = 0, seen = true;
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => ((seen = !!e?.isIntersecting), seen && kick())) : null;
  io?.observe(el);
  function tick(now: number) {
    const dt = ctClamp((now - last) / 1000, 0, 1 / 30);
    last = now;
    raf = seen && frame(dt) ? requestAnimationFrame(tick) : 0;
  }
  function kick() {
    if (raf || !seen) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  return { kick, stop: () => (cancelAnimationFrame(raf), (raf = 0), io?.disconnect()) };
}
/**
 * FLIP: records where `els` are, runs `change`, then animates each from its old place to its new one
 * (transform only, a spring-like curve). Scale is divided out so it works inside a scaled preview.
 */
export function ctFlip(els: HTMLElement[], change: () => void, ms = 320) {
  const before = new Map(els.map((e) => [e, e.getBoundingClientRect()]));
  change();
  if (ctReduced()) return;
  for (const [e, a] of before) {
    if (!e.isConnected) continue;
    const b = e.getBoundingClientRect(), k = b.width / (e.offsetWidth || b.width || 1) || 1;
    const dx = (a.left - b.left) / k, dy = (a.top - b.top) / k;
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) continue;
    e.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: ms, easing: 'cubic-bezier(.2,.9,.25,1.12)' });
  }
}
/** Box of `el` in `stage` coordinates (host scale divided out). */
export function ctBox(stage: HTMLElement, el: Element) {
  const s = stage.getBoundingClientRect(), r = el.getBoundingClientRect(), k = s.width / (stage.offsetWidth || s.width || 1) || 1;
  return { x: (r.left - s.left) / k, y: (r.top - s.top) / k, w: r.width / k, h: r.height / k, k };
}
/** Showcase mode: runs fn(n) every `ms` while visible; it pauses under a hovering mouse, and a press or key stops it for good. */
export function ctAutoplay(el: HTMLElement, ms: number | false | undefined, fn: (n: number) => void) {
  if (!ms) return () => {};
  let seen = true, over = false, n = 0;
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting)) : null;
  io?.observe(el);
  const t = window.setInterval(() => seen && !over && fn(n++), ms);
  const enter = (e: PointerEvent) => e.pointerType === 'mouse' && (over = true);
  const leave = () => (over = false);
  const stop = () => {
    clearInterval(t);
    io?.disconnect();
    el.removeEventListener('pointerdown', stop, true);
    el.removeEventListener('keydown', stop, true);
    el.removeEventListener('pointerenter', enter);
    el.removeEventListener('pointerleave', leave);
  };
  el.addEventListener('pointerdown', stop, true);
  el.addEventListener('keydown', stop, true);
  el.addEventListener('pointerenter', enter);
  el.addEventListener('pointerleave', leave);
  return stop;
}
/** Grow-only height: call after each change in a showcase, so a demo never shifts the page below it. */
export function ctHold(el: HTMLElement) {
  let h = 0;
  return () => {
    const c = el.offsetHeight;
    if (c > h) (h = c), (el.style.minHeight = `${h}px`);
  };
}
/** Closes a popup on outside press or Escape; returns the remover. */
export function ctDismiss(root: HTMLElement, close: (byKey: boolean) => void) {
  const down = (e: PointerEvent) => !root.contains(e.target as Node) && close(false);
  const key = (e: KeyboardEvent) => e.key === 'Escape' && (e.stopPropagation(), close(true));
  document.addEventListener('pointerdown', down, true);
  root.addEventListener('keydown', key);
  return () => (document.removeEventListener('pointerdown', down, true), root.removeEventListener('keydown', key));
}
/** Small line icons drawn for this kit (24 grid, 1.6 stroke). */
export const CT_ICON: Record<string, string> = {
  chev: '<path d="M9 6l6 6-6 6"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  x: '<path d="M7 7l10 10M17 7L7 17"/>',
  plus: '<path d="M12 6v12M6 12h12"/>',
  grip: '<path d="M9 7h.01M15 7h.01M9 12h.01M15 12h.01M9 17h.01M15 17h.01" stroke-width="2.6"/>',
  home: '<path d="M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>',
  dots: '<path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="2.6"/>',
  lr: '<path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/>',
  ud: '<path d="M7 9l5-5 5 5M7 15l5 5 5-5"/>',
};
export const ctIcon = (name: string, size = 16) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CT_ICON[name] ?? ''}</svg>`;
/**
 * Recolor: every Chassis component reads --chassis-accent / --chassis-ink, so set them on the component or any
 * parent (even :root). accentStyle('#4a7dff') gives both with readable ink.
 */
export function accentStyle(accent: string): Record<string, string> {
  return { '--chassis-accent': accent, '--chassis-ink': ctInk(accent) };
}
export function ctInk(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#ffffff';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#0c1f0b' : '#ffffff';
}
// ---- end Chassis kit ----
export function createScrollProgress(host: HTMLElement, opts: ScrollProgressOptions = {}): ScrollProgress {
  chassisInjectCss();
  injectCss();
  const reduced = ctReduced(), wpm = Math.max(60, opts.wpm ?? 220);
  const root = ctRoot('mmctp', opts.dark);
  if (!opts.article) root.style.width = `${ctClamp(opts.width ?? 720, 240, 2400)}px`;
  const given = typeof opts.article === 'string' ? (document.querySelector(opts.article) as HTMLElement | null) : opts.article ?? null;
  const bar = ctEl('div', 'mmctp__bar', { role: 'progressbar', 'aria-label': 'Reading progress', 'aria-valuemin': '0', 'aria-valuemax': '100' });
  bar.innerHTML = '<i></i>';
  const fill = bar.firstChild as HTMLElement;
  const toc = ctEl('nav', 'mmctp__toc', { 'aria-label': opts.title ?? 'On this page' });
  const tt = ctEl('p', 'mmctp__tt', {}, opts.title ?? 'On this page');
  const list = ctEl('ol', 'mmctp__list');
  const rail = ctEl('span', 'mmctp__rail', { 'aria-hidden': 'true' });
  rail.innerHTML = '<i></i>';
  const railFill = rail.firstChild as HTMLElement;
  const dot = ctEl('span', 'mmctp__dot', { 'aria-hidden': 'true' });
  const ft = ctEl('div', 'mmctp__ft');
  const pct = ctEl('span'), left = ctEl('span', '', { 'aria-live': 'off' });
  ft.append(pct, left);
  toc.append(tt, list, ft);

  let article: HTMLElement, scroller: HTMLElement | null;
  if (given) {
    // follow an article that is already in the page: the component is the contents, the bar pins to the viewport
    article = given;
    scroller = opts.scroller ?? null;
    root.classList.add('is-solo');
    root.appendChild(toc);
    host.appendChild(root);
    if (scroller) (scroller.style.position ||= 'relative'), scroller.prepend(bar);
    else (bar.classList.add('is-fixed'), root.appendChild(bar));
  } else {
    const wrap = ctEl('div', 'mmctp__wrap');
    const main = ctEl('div', 'mmctp__main');
    const sc = ctEl('div', 'mmctp__scroll', { tabindex: '0', role: 'region', 'aria-label': 'Article' });
    sc.style.height = `${ctClamp(opts.height ?? 340, 200, 900)}px`;
    sc.innerHTML = SAMPLE;
    main.append(bar, sc);
    wrap.append(main, toc);
    root.appendChild(wrap);
    host.appendChild(root);
    article = sc;
    scroller = sc;
    if ((root.clientWidth || 600) < 520) root.classList.add('is-narrow');
  }

  interface Entry {
    h: HTMLElement;
    a: HTMLAnchorElement;
    /** scroll offset at which this heading reaches the reading line */
    at: number;
  }
  let entries: Entry[] = [], progress = 0, current = -1, words: { at: number; n: number }[] = [], totalWords = 0;
  const railY: CtSpring = { x: 0, v: 0 }, dotY: CtSpring = { x: 0, v: 0 };
  let railTo = 0, dotTo = 0;

  const scrollTop = () => (scroller ? scroller.scrollTop : window.scrollY);
  const viewH = () => (scroller ? scroller.clientHeight : window.innerHeight);
  const maxScroll = () => Math.max(1, scroller ? scroller.scrollHeight - scroller.clientHeight : document.documentElement.scrollHeight - window.innerHeight);
  /** an element's top inside the scrolling content */
  const topOf = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    return scroller ? r.top - scroller.getBoundingClientRect().top + scroller.scrollTop : r.top + window.scrollY;
  };
  const LINE = 0.28; // the reading line: a heading is "current" once it passes 28% down the view

  const measure = () => {
    entries.forEach((e) => (e.at = Math.max(0, topOf(e.h) - viewH() * LINE)));
    // word counts per block, to tell the time left
    words = [];
    totalWords = 0;
    article.querySelectorAll<HTMLElement>('p, li, h1, h2, h3, blockquote').forEach((b) => {
      const n = (b.textContent ?? '').trim().split(/\s+/).filter(Boolean).length;
      if (!n) return;
      words.push({ at: topOf(b), n });
      totalWords += n;
    });
  };
  const build = () => {
    list.textContent = '';
    list.append(rail, dot);
    const hs = [...article.querySelectorAll<HTMLElement>(opts.headings ?? 'h2, h3')];
    entries = hs.map((h, i) => {
      if (!h.id) h.id = `${ctId('sec')}-${i}`;
      const li = ctEl('li');
      const a = ctEl('a', `mmctp__a${h.tagName === 'H3' ? ' is-sub' : ''}`, { href: `#${h.id}` }, h.textContent ?? '');
      a.addEventListener('click', (ev) => {
        ev.preventDefault();
        const to = Math.min(maxScroll(), topOf(h) - viewH() * LINE + 2);
        (scroller ?? window).scrollTo({ top: to, behavior: reduced ? 'auto' : 'smooth' });
      });
      li.appendChild(a);
      list.appendChild(li);
      return { h, a, at: 0 };
    });
    measure();
    update(true);
  };

  const update = (snap = false) => {
    const st = scrollTop(), max = maxScroll();
    progress = ctClamp(st / max, 0, 1);
    fill.style.transform = `scaleX(${progress.toFixed(4)})`;
    bar.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
    let idx = -1;
    entries.forEach((e, i) => st >= e.at - 1 && (idx = i));
    // at the very end the last section is current, even when it is too short to reach the reading line
    const atEnd = progress > 0.995 && entries.length > 0;
    if (atEnd) idx = entries.length - 1;
    if (idx !== current) {
      current = idx;
      entries.forEach((e, i) => {
        if (i === idx) e.a.setAttribute('aria-current', 'location');
        else e.a.removeAttribute('aria-current');
        e.a.classList.toggle('is-read', i < idx);
      });
    }
    // the rail fills to the current entry, plus the read share of that section toward the next entry
    if (entries.length && !root.classList.contains('is-narrow')) {
      const box = list.getBoundingClientRect(), k = box.height / (list.offsetHeight || 1) || 1;
      const mid = (i: number) => {
        const r = entries[i]!.a.getBoundingClientRect();
        return (r.top - box.top + r.height / 2) / k;
      };
      const H = list.offsetHeight || 1;
      if (idx < 0) railTo = (st / Math.max(1, entries[0]!.at)) * mid(0);
      else {
        const from = entries[idx]!.at, to = idx + 1 < entries.length ? entries[idx + 1]!.at : max;
        const share = ctClamp((st - from) / Math.max(1, to - from), 0, 1);
        const y0 = mid(idx), y1 = idx + 1 < entries.length ? mid(idx + 1) : H;
        railTo = y0 + (y1 - y0) * share;
      }
      if (atEnd) railTo = H;
      dotTo = railTo;
      if (snap || reduced) (railY.x = railTo), (dotY.x = dotTo);
      railFill.style.transform = `scaleY(${(railY.x / H).toFixed(4)})`;
      dot.style.transform = `translate3d(0,${(dotY.x - 4).toFixed(2)}px,0)`;
    }
    // time left: the words below the reading line
    const lineAt = st + viewH() * LINE;
    let remain = 0;
    for (const w of words) if (w.at >= lineAt) remain += w.n;
    if (progress > 0.995) remain = 0;
    const mins = remain / wpm;
    pct.textContent = `${Math.round(progress * 100)}%`;
    left.textContent = remain === 0 ? 'Done' : mins < 1 ? 'Under 1 min left' : `${Math.round(mins)} min left`;
    opts.onProgress?.(progress, current);
  };
  const loop = ctLoop(root, (dt) => {
    const a = ctSpring(railY, railTo, dt, 260, 30), b = ctSpring(dotY, dotTo, dt, 190, 20);
    const H = list.offsetHeight || 1;
    railFill.style.transform = `scaleY(${(railY.x / H).toFixed(4)})`;
    dot.style.transform = `translate3d(0,${(dotY.x - 4).toFixed(2)}px,0)`;
    return a || b;
  });
  const onScroll = () => {
    update();
    loop.kick();
  };
  (scroller ?? window).addEventListener('scroll', onScroll, { passive: true });
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => (measure(), update(true))) : null;
  ro?.observe(article);

  // showcase: read down in steps, then back to the top (only ever scrolls its own area)
  let step = 0;
  const stopAuto = ctAutoplay(root, opts.autoplay, () => {
    if (!scroller || given) return;
    const stops = [0, ...entries.map((e) => e.at + 40), maxScroll()];
    step = (step + 1) % stops.length;
    scroller.scrollTo({ top: Math.min(maxScroll(), stops[step]!), behavior: reduced ? 'auto' : 'smooth' });
  });
  build();
  return {
    get progress() {
      return progress;
    },
    refresh: build,
    destroy() {
      stopAuto();
      loop.stop();
      ro?.disconnect();
      (scroller ?? window).removeEventListener('scroll', onScroll);
      bar.remove();
      root.remove();
    },
  };
}
