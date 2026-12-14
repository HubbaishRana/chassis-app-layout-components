/*!
 * Navbar · Motionmart · Chassis pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A top navigation bar that does the four things a good one does. A pill slides to the current link and stretches as it
 * travels. The current link follows the section you are reading. The bar tucks away as you scroll down and comes back
 * the moment you scroll up. And when the links stop fitting they fold into a "More" menu one at a time, measured, so
 * there is never a wrapped or clipped link. Framework-free: the React, Vue and HTML exports all wrap this one file.
 */

export interface NavLink {
  label: string;
  /** "#pricing" links are followed by the scroll spy; anything else is a normal link. */
  href: string;
}
export interface NavbarOptions {
  brand?: string;
  links?: NavLink[];
  /** Label of the button on the right. Empty hides it. Default "Get started". */
  cta?: string;
  /** What scrolls. Default: a sample page inside the component (for docs); pass `window` behaviour with `page: true`. */
  scroller?: HTMLElement;
  /** true: follow the real page (window scroll, sections found by the links' # targets). Default false. */
  page?: boolean;
  /** Tuck the bar away on the way down. Default true. */
  hideOnScroll?: boolean;
  /** Width in px (it never grows past its container). Default 720. */
  width?: number;
  /** Height in px of the sample page. Default 360. */
  height?: number;
  dark?: boolean;
  onNavigate?: (link: NavLink) => void;
  /** Showcase mode: reads down the sample page section by section every N ms while visible. */
  autoplay?: number | false;
}
export interface Navbar {
  readonly active: number;
  setActive(index: number): void;
  destroy(): void;
}

const CSS = `
.mmctn{max-width:100%}
.mmctn.is-page{width:100%}
.mmctn .mmctn__frame{position:relative;border-radius:12px;background:var(--mmct-well);box-shadow:0 0 0 1px var(--mmct-line2);overflow:hidden}
.mmctn .mmctn__bar{position:absolute;left:0;right:0;top:0;z-index:3;display:flex;align-items:center;gap:14px;height:56px;padding:0 14px 0 16px;background:color-mix(in srgb,var(--mmct-card) 92%,transparent);will-change:transform;transition:height .25s cubic-bezier(.2,.8,.2,1),box-shadow .25s}
.mmctn.is-page .mmctn__bar{position:sticky}
.mmctn .mmctn__bar.is-small{height:46px;box-shadow:0 1px 0 var(--mmct-line2)}
.mmctn .mmctn__brand{flex:none;display:flex;align-items:center;gap:8px;font-weight:500;font-size:15px;color:var(--mmct-tx);text-decoration:none}
.mmctn .mmctn__mark{width:18px;height:18px;border-radius:5px;background:var(--mmct-a)}
.mmctn .mmctn__links{position:relative;flex:1;min-width:0;display:flex;align-items:center;gap:2px;overflow:hidden;height:100%}
.mmctn .mmctn__pill{position:absolute;left:0;top:50%;height:30px;margin-top:-15px;border-radius:15px;background:var(--mmct-aw);will-change:transform,width;pointer-events:none}
.mmctn .mmctn__a{position:relative;flex:none;height:30px;padding:0 12px;border-radius:15px;display:grid;place-items:center;font-size:13.5px;color:var(--mmct-soft);text-decoration:none;white-space:nowrap;transition:color .18s}
.mmctn .mmctn__a:hover{color:var(--mmct-tx)}
.mmctn .mmctn__a[aria-current]{color:var(--mmct-at)}
.mmctn .mmctn__a.is-gone{visibility:hidden;position:absolute;pointer-events:none}
.mmctn .mmctn__morew{position:relative;flex:none}
.mmctn .mmctn__more{display:flex;align-items:center;gap:4px;height:30px;padding:0 10px;border-radius:15px;font-size:13.5px;color:var(--mmct-soft)}
.mmctn .mmctn__more:hover,.mmctn .mmctn__more[aria-expanded=true]{color:var(--mmct-tx);background:var(--mmct-hover)}
.mmctn .mmctn__menu{right:0;top:calc(100% + 8px)}
.mmctn .mmctn__cta{flex:none;height:32px;padding:0 14px;border-radius:16px;background:var(--mmct-a);color:var(--mmct-ink);font-size:13.5px;font-weight:500;white-space:nowrap}
.mmctn .mmctn__scroll{overflow-y:auto;padding:72px 22px 24px;scrollbar-width:thin;overscroll-behavior:contain}
.mmctn .mmctn__sec{padding:6px 0 26px;min-height:190px}
.mmctn .mmctn__sec h2{margin:0 0 8px;font:500 20px/1.2 var(--mm-font-display,var(--mm-font-body,system-ui,sans-serif));letter-spacing:-.01em}
.mmctn .mmctn__sec p{margin:0 0 8px;max-width:56ch;color:var(--mmct-soft);text-wrap:pretty}
@media (prefers-reduced-motion:reduce){.mmctn .mmctn__bar{transition:none}}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmctn-css')) return;
  const s = document.createElement('style');
  s.id = 'mmctn-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

const PAGE: [string, string, string][] = [
  ['Product', 'One inbox for every customer conversation', 'Email, chat and forms land in one queue. Assign a conversation, leave a private note for a teammate, and reply from the same place.'],
  ['Pricing', 'Pay for the seats you use', 'Each seat is billed monthly and can be removed at any time. Viewers who only read reports are free.'],
  ['Customers', 'Used by support teams of five to five hundred', 'Small teams use the shared inbox on its own. Larger ones add routing rules, working hours and a second line for escalations.'],
  ['Docs', 'Set up in an afternoon', 'Connect an address, invite the team and import the last ninety days of mail. The guides cover each step with screenshots.'],
  ['Changelog', 'What changed this month', 'Saved replies now take variables, the mobile app shows private notes, and exports include the first response time.'],
  ['Company', 'A small team that answers its own support', 'We are twelve people in three time zones. Everyone takes a support shift, including the founders.'],
];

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
export function createNavbar(host: HTMLElement, opts: NavbarOptions = {}): Navbar {
  chassisInjectCss();
  injectCss();
  const reduced = ctReduced(), page = !!opts.page, demo = !page && !opts.scroller;
  const links: NavLink[] = opts.links?.length ? opts.links : PAGE.map(([l]) => ({ label: l, href: `#${l.toLowerCase()}` }));
  const root = ctRoot(`mmctn${page ? ' is-page' : ''}`, opts.dark);
  if (!page) root.style.width = `${ctClamp(opts.width ?? 720, 240, 2400)}px`;
  const bar = ctEl('header', 'mmctn__bar');
  const brand = ctEl('a', 'mmctn__brand', { href: '#' });
  brand.append(ctEl('span', 'mmctn__mark', { 'aria-hidden': 'true' }), document.createTextNode(opts.brand ?? 'Relay'));
  const nav = ctEl('nav', 'mmctn__links', { 'aria-label': 'Main' });
  const pill = ctEl('span', 'mmctn__pill', { 'aria-hidden': 'true' });
  nav.appendChild(pill);
  const as = links.map((l, i) => {
    const a = ctEl('a', 'mmctn__a', { href: l.href }, l.label);
    a.addEventListener('click', (e) => go(i, e));
    nav.appendChild(a);
    return a;
  });
  const moreW = ctEl('div', 'mmctn__morew', { hidden: '' });
  const more = ctEl('button', 'mmctn__more', { type: 'button', 'aria-haspopup': 'menu', 'aria-expanded': 'false' });
  more.innerHTML = `More${ctIcon('down', 14)}`;
  const menu = ctEl('div', 'mmct__pop mmctn__menu', { role: 'menu', hidden: '' });
  moreW.append(more, menu);
  bar.append(brand, nav, moreW);
  if (opts.cta !== '') bar.appendChild(ctEl('button', 'mmctn__cta', { type: 'button' }, opts.cta ?? 'Get started'));

  let scroller: HTMLElement | null = opts.scroller ?? null;
  const targets: (HTMLElement | null)[] = [];
  if (demo) {
    const frame = ctEl('div', 'mmctn__frame');
    const sc = ctEl('div', 'mmctn__scroll', { tabindex: '0', role: 'region', 'aria-label': 'Sample page' });
    sc.style.height = `${ctClamp(opts.height ?? 360, 220, 900)}px`;
    PAGE.forEach(([l, h, p]) => {
      const s = ctEl('section', 'mmctn__sec');
      s.append(ctEl('h2', '', {}, h), ctEl('p', '', {}, p));
      sc.appendChild(s);
      targets.push(links.some((x) => x.label === l) ? s : null);
    });
    frame.append(bar, sc);
    root.appendChild(frame);
    scroller = sc;
  } else root.appendChild(bar);
  host.appendChild(root);
  if (!demo) links.forEach((l) => targets.push(l.href.startsWith('#') && l.href.length > 1 ? document.getElementById(l.href.slice(1)) : null));

  let active = 0, shownCount = links.length, menuUndo: (() => void) | null = null;
  const px: CtSpring = { x: 0, v: 0 }, pw: CtSpring = { x: 0, v: 0 }, hide: CtSpring = { x: 0, v: 0 };
  let pxTo = 0, pwTo = 0, hideTo = 0, pillOn = false;

  const scrollTop = () => (scroller ? scroller.scrollTop : window.scrollY);
  const topOf = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    return scroller ? r.top - scroller.getBoundingClientRect().top + scroller.scrollTop : r.top + window.scrollY;
  };
  const aimPill = (snap = false) => {
    const a = as[active];
    const vis = !!a && active < shownCount;
    if (vis) {
      pxTo = a!.offsetLeft;
      pwTo = a!.offsetWidth;
    }
    if (snap || reduced || !pillOn) (px.x = pxTo), (pw.x = pwTo);
    pillOn = vis;
    pill.style.opacity = vis ? '1' : '0';
    paintPill();
    loop.kick();
  };
  const paintPill = () => {
    pill.style.transform = `translate3d(${px.x.toFixed(2)}px,0,0)`;
    pill.style.width = `${Math.max(0, pw.x).toFixed(2)}px`;
  };
  const loop = ctLoop(root, (dt) => {
    // the pill's position trails its width a little, so it stretches toward where it is going
    const a = ctSpring(px, pxTo, dt, 240, 26), b = ctSpring(pw, pwTo, dt, 420, 34), c = ctSpring(hide, hideTo, dt, 300, 30);
    paintPill();
    bar.style.transform = `translate3d(0,${(-hide.x * (bar.offsetHeight + 2)).toFixed(2)}px,0)`;
    return a || b || c;
  });
  const mark = (i: number) => {
    if (i === active) return;
    active = i;
    as.forEach((a, k) => (k === i ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')));
    [...menu.children].forEach((m, k) => m.classList.toggle('is-act', shownCount + k === i));
    aimPill();
  };
  const go = (i: number, e?: Event) => {
    const t = targets[i];
    if (t) {
      e?.preventDefault();
      (scroller ?? window).scrollTo({ top: Math.max(0, topOf(t) - 64), behavior: reduced ? 'auto' : 'smooth' });
    }
    mark(i);
    closeMenu(false);
    opts.onNavigate?.(links[i]!);
  };

  // priority+: measure, then fold the last links into "More" until the rest fit
  const fit = () => {
    as.forEach((a) => a.classList.remove('is-gone'));
    moreW.hidden = true;
    let n = links.length;
    const room = () => nav.clientWidth;
    const used = (k: number) => (k ? as[k - 1]!.offsetLeft + as[k - 1]!.offsetWidth : 0);
    if (used(n) > room() + 0.5) {
      moreW.hidden = false; // the menu button takes room itself, so measure again with it shown
      while (n > 1 && used(n) > room() + 0.5) n--;
    }
    shownCount = n;
    as.forEach((a, k) => a.classList.toggle('is-gone', k >= n));
    menu.textContent = '';
    links.slice(n).forEach((l, k) => {
      const m = ctEl('a', `mmct__opt${n + k === active ? ' is-act' : ''}`, { role: 'menuitem', href: l.href, tabindex: '-1' }, l.label);
      m.addEventListener('click', (e) => go(n + k, e));
      menu.appendChild(m);
    });
    aimPill(true);
  };
  const closeMenu = (focus: boolean) => {
    if (menu.hidden) return;
    menu.hidden = true;
    more.setAttribute('aria-expanded', 'false');
    menuUndo?.();
    menuUndo = null;
    if (focus) more.focus();
  };
  const openMenu = () => {
    menu.hidden = false;
    more.setAttribute('aria-expanded', 'true');
    menuUndo = ctDismiss(moreW, () => closeMenu(true));
    (menu.firstElementChild as HTMLElement | null)?.focus();
  };
  more.addEventListener('click', () => (menu.hidden ? openMenu() : closeMenu(true)));
  menu.addEventListener('keydown', (e) => {
    const items = [...menu.children] as HTMLElement[], k = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      items[(k + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length]?.focus();
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      items[e.key === 'Home' ? 0 : items.length - 1]?.focus();
    } else if (e.key === 'Tab') closeMenu(false);
  });

  let lastY = 0, upRun = 0;
  const onScroll = () => {
    const y = scrollTop(), d = y - lastY;
    lastY = y;
    bar.classList.toggle('is-small', y > 24);
    if (opts.hideOnScroll !== false) {
      // down: tuck away once past the bar; up: come back after a few pixels of real intent
      upRun = d < 0 ? upRun - d : 0;
      if (y < 60 || upRun > 12) hideTo = 0;
      else if (d > 0 && menu.hidden) hideTo = 1;
      if (reduced) hide.x = hideTo;
    }
    // spy: the last section whose top has passed under the bar
    let cur = -1;
    targets.forEach((t, i) => t && topOf(t) - 80 <= y && (cur = i));
    const max = scroller ? scroller.scrollHeight - scroller.clientHeight : document.documentElement.scrollHeight - window.innerHeight;
    if (y >= max - 2) for (let i = targets.length - 1; i >= 0; i--) if (targets[i]) { cur = i; break; }
    if (cur >= 0) mark(cur);
    loop.kick();
  };
  (scroller ?? window).addEventListener('scroll', onScroll, { passive: true });
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => fit()) : null;
  ro?.observe(bar);

  let step = 0;
  const stopAuto = ctAutoplay(root, opts.autoplay, () => {
    if (!demo || !scroller) return;
    const stops = targets.filter(Boolean) as HTMLElement[];
    step = (step + 1) % (stops.length + 1);
    scroller.scrollTo({ top: step === stops.length ? 0 : Math.max(0, topOf(stops[step]!) - 64), behavior: reduced ? 'auto' : 'smooth' });
  });
  as[0]?.setAttribute('aria-current', 'location');
  fit();
  return {
    get active() {
      return active;
    },
    setActive: (i: number) => mark(ctClamp(i, 0, links.length - 1)),
    destroy() {
      stopAuto();
      loop.stop();
      ro?.disconnect();
      menuUndo?.();
      (scroller ?? window).removeEventListener('scroll', onScroll);
      root.remove();
    },
  };
}
