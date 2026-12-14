/*!
 * Resizable Panels · Motionmart · Chassis pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * Split panes for editors, inboxes and dashboards. Drag a divider and the panes follow the pointer exactly; push a pane
 * below its minimum and it resists, then folds shut with a spring, leaving a tab to pull it back. Dividers are real
 * separators: arrow keys resize, Home and End jump to the limits, Enter folds or unfolds, double-click resets.
 * Works across or down. Framework-free: the React, Vue and HTML exports all wrap this one file.
 */

export interface PanelSpec {
  /** Shown in the pane's header and announced when it folds. */
  title: string;
  /** Starting share of the space (any unit, they are normalised). Default 1. */
  size?: number;
  /** Smallest size in px before it folds. Default 120. */
  min?: number;
  /** Can this pane fold shut? Default true for the first and last pane. */
  collapsible?: boolean;
  /** Your content. Without it the pane shows a sample. */
  content?: HTMLElement | string;
}
export interface ResizablePanelsOptions {
  panels?: PanelSpec[];
  /** "horizontal" puts panes side by side (default); "vertical" stacks them. */
  direction?: 'horizontal' | 'vertical';
  /** Width in px (it never grows past its container). Default 720. */
  width?: number;
  /** Height in px. Default 320. */
  height?: number;
  dark?: boolean;
  /** Sizes in px after every change. */
  onResize?: (sizes: number[]) => void;
  /** Showcase mode: drags a divider, folds a pane and brings it back, every N ms while visible. */
  autoplay?: number | false;
}
export interface ResizablePanels {
  readonly sizes: number[];
  /** Shares of the space, like the `size` option. */
  setSizes(sizes: number[]): void;
  toggle(index: number): void;
  reset(): void;
  destroy(): void;
}

const CSS = `
.mmctr{max-width:100%}
.mmctr .mmctr__box{position:relative;display:flex;width:100%;border-radius:12px;background:var(--mmct-card);box-shadow:0 0 0 1px var(--mmct-line2);overflow:hidden}
.mmctr.is-v .mmctr__box{flex-direction:column}
.mmctr .mmctr__pane{position:relative;flex:none;min-width:0;min-height:0;overflow:hidden}
.mmctr .mmctr__in{position:absolute;inset:0;display:flex;flex-direction:column;min-width:0}
.mmctr .mmctr__hd{flex:none;display:flex;align-items:center;height:36px;padding:0 12px;font-size:12.5px;color:var(--mmct-soft);border-bottom:1px solid var(--mmct-line);white-space:nowrap}
.mmctr .mmctr__bd{flex:1;min-height:0;overflow:auto;padding:10px 12px;font-size:13.5px;scrollbar-width:thin}
.mmctr .mmctr__sep{position:relative;flex:none;width:9px;margin:0 -4px;z-index:2;cursor:col-resize;touch-action:none;border-radius:4px}
.mmctr.is-v .mmctr__sep{width:auto;height:9px;margin:-4px 0;cursor:row-resize}
.mmctr .mmctr__sep::before{content:"";position:absolute;inset:0 4px;background:var(--mmct-line2);transition:background .15s,inset .15s}
.mmctr.is-v .mmctr__sep::before{inset:4px 0}
.mmctr .mmctr__sep:hover::before,.mmctr .mmctr__sep.is-drag::before,.mmctr .mmctr__sep:focus-visible::before{background:var(--mmct-a);inset:0 3px}
.mmctr.is-v .mmctr__sep:hover::before,.mmctr.is-v .mmctr__sep.is-drag::before,.mmctr.is-v .mmctr__sep:focus-visible::before{inset:3px 0}
.mmctr .mmctr__sep:focus-visible{outline:none}
.mmctr .mmctr__tab{position:absolute;left:50%;top:50%;width:16px;height:34px;margin:-17px 0 0 -8px;border-radius:8px;display:grid;place-items:center;background:var(--mmct-card);color:var(--mmct-soft);box-shadow:0 0 0 1px var(--mmct-line2),var(--mmct-lift);opacity:0;transform:scale(.6);transition:opacity .18s,transform .22s cubic-bezier(.2,.8,.2,1);pointer-events:none}
.mmctr.is-v .mmctr__tab{width:34px;height:16px;margin:-8px 0 0 -17px}
.mmctr .mmctr__sep.is-shut .mmctr__tab{opacity:1;transform:translateX(var(--mmctr-o,0px))}
.mmctr.is-v .mmctr__sep.is-shut .mmctr__tab{transform:translateY(var(--mmctr-o,0px))}
.mmctr .mmctr__tab svg{transition:transform .2s}
.mmctr .mmctr__row{display:flex;align-items:center;gap:8px;height:30px;padding:0 6px;border-radius:6px;white-space:nowrap}
.mmctr .mmctr__row.is-on{background:var(--mmct-aw);color:var(--mmct-at)}
.mmctr .mmctr__dot{flex:none;width:6px;height:6px;border-radius:50%;background:var(--mmct-faint)}
.mmctr .mmctr__p{margin:0 0 9px;color:var(--mmct-soft);text-wrap:pretty}
.mmctr .mmctr__p b{font-weight:500;color:var(--mmct-tx)}
.mmctr .mmctr__kv{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;font-size:12.5px;color:var(--mmct-soft)}
.mmctr .mmctr__kv b{font-weight:400;color:var(--mmct-tx);text-align:right;font-variant-numeric:tabular-nums}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmctr-css')) return;
  const s = document.createElement('style');
  s.id = 'mmctr-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

const SAMPLE: PanelSpec[] = [
  { title: 'Projects', size: 22, min: 130, content: ['Website refresh', 'Mobile onboarding', 'Billing v2', 'Help centre', 'Design tokens'].map((t, i) => `<div class="mmctr__row${i === 1 ? ' is-on' : ''}"><span class="mmctr__dot"></span>${t}</div>`).join('') },
  { title: 'Mobile onboarding', size: 50, min: 180, collapsible: false, content: '<p class="mmctr__p"><b>Goal:</b> a new user reaches their first saved item in under a minute, without a tour.</p><p class="mmctr__p"><b>This week:</b> replace the three intro screens with one question, and move the account step to after the first save.</p><p class="mmctr__p"><b>Open question:</b> do we ask for notifications before or after the first reminder is set?</p>' },
  { title: 'Details', size: 28, min: 140, content: '<div class="mmctr__kv"><span>Owner</span><b>Amara</b><span>Status</span><b>In review</b><span>Due</span><b>12 Dec</b><span>Tasks</span><b>7 of 12</b><span>Updated</span><b>2 h ago</b></div>' },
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
export function createResizablePanels(host: HTMLElement, opts: ResizablePanelsOptions = {}): ResizablePanels {
  chassisInjectCss();
  injectCss();
  const specs = opts.panels?.length ? opts.panels : SAMPLE, n = specs.length, vertical = opts.direction === 'vertical', reduced = ctReduced();
  const root = ctRoot(`mmctr${vertical ? ' is-v' : ''}`, opts.dark);
  root.style.width = `${ctClamp(opts.width ?? 720, 240, 2400)}px`;
  const box = ctEl('div', 'mmctr__box');
  box.style.height = `${ctClamp(opts.height ?? 320, 160, 900)}px`;
  const say = ctAnnouncer(root);
  const panes = specs.map((s) => {
    const p = ctEl('div', 'mmctr__pane');
    const inner = ctEl('div', 'mmctr__in');
    const hd = ctEl('div', 'mmctr__hd', {}, s.title);
    const bd = ctEl('div', 'mmctr__bd');
    if (s.content instanceof HTMLElement) bd.appendChild(s.content);
    else if (typeof s.content === 'string') bd.innerHTML = s.content;
    inner.append(hd, bd);
    p.appendChild(inner);
    return p;
  });
  const seps = specs.slice(0, -1).map((_, i) => {
    const s = ctEl('div', 'mmctr__sep', { role: 'separator', tabindex: '0', 'aria-orientation': vertical ? 'horizontal' : 'vertical', 'aria-label': `Resize ${specs[i]!.title} and ${specs[i + 1]!.title}` });
    const tab = ctEl('span', 'mmctr__tab', { 'aria-hidden': 'true' });
    tab.innerHTML = ctIcon('chev', 12);
    s.appendChild(tab);
    return s;
  });
  panes.forEach((p, i) => {
    box.appendChild(p);
    if (seps[i]) box.appendChild(seps[i]!);
  });
  root.appendChild(box);
  host.appendChild(root);

  const canFold = (i: number) => specs[i]!.collapsible ?? (i === 0 || i === n - 1);
  const minOf = (i: number) => specs[i]!.min ?? 120;
  // each divider takes 1 px of layout (its 9 px grab area overlaps the panes)
  const total = () => ((vertical ? box.clientHeight : box.clientWidth) || 600) - (n - 1);
  const shares = () => {
    const sum = specs.reduce((a, s) => a + (s.size ?? 1), 0);
    return specs.map((s) => (s.size ?? 1) / sum);
  };
  // live sizes in px, their spring targets, and which panes are folded
  let T = total();
  let target = shares().map((f) => f * T);
  const size: CtSpring[] = target.map((x) => ({ x, v: 0 }));
  const shut = specs.map(() => false), before = specs.map(() => 0);

  const apply = () => {
    panes.forEach((p, i) => {
      const v = Math.max(0, size[i]!.x);
      p.style[vertical ? 'height' : 'width'] = `${v.toFixed(2)}px`;
      // the content keeps its last comfortable width while the pane closes over it
      (p.firstChild as HTMLElement).style[vertical ? 'minHeight' : 'minWidth'] = `${Math.max(v, shut[i] ? before[i]! : 0).toFixed(0)}px`;
    });
    seps.forEach((s, i) => {
      const a = shut[i] ? i : shut[i + 1] ? i + 1 : -1;
      s.classList.toggle('is-shut', a >= 0);
      // the pull tab sits just inside the pane that is still open
      s.style.setProperty('--mmctr-o', a === i ? '8px' : a === i + 1 ? '-8px' : '0px');
      const arrow = s.querySelector('svg') as SVGElement | null;
      if (arrow) arrow.style.transform = `rotate(${(vertical ? 90 : 0) + (a === i + 1 ? 180 : 0)}deg)`;
      s.setAttribute('aria-valuenow', String(Math.round((size[i]!.x / T) * 100)));
      s.setAttribute('aria-valuemin', String(Math.round(((canFold(i) ? 0 : minOf(i)) / T) * 100)));
      s.setAttribute('aria-valuemax', String(Math.round(((size[i]!.x + size[i + 1]!.x - (canFold(i + 1) ? 0 : minOf(i + 1))) / T) * 100)));
    });
  };
  const loop = ctLoop(root, (dt) => {
    let live = false;
    size.forEach((s, i) => {
      if (dragging) (s.x = target[i]!), (s.v = 0);
      else if (reduced) s.x = target[i]!;
      else if (ctSpring(s, target[i]!, dt, 300, 28)) live = true;
    });
    apply();
    return live || dragging;
  });
  const emit = () => opts.onResize?.(target.map((v) => Math.round(v)));

  /** Moves divider i by d px, within the two panes' limits; returns what could not be moved (the push against a limit). */
  const move = (i: number, d: number) => {
    const a = target[i]!, b = target[i + 1]!;
    const loA = shut[i] ? 0 : minOf(i), loB = shut[i + 1] ? 0 : minOf(i + 1);
    const na = ctClamp(a + d, loA, a + b - loB);
    target[i] = na;
    target[i + 1] = a + b - na;
    return a + d - na;
  };
  const fold = (i: number, announce = true) => {
    if (shut[i] || !canFold(i)) return;
    const j = i === 0 ? 1 : i === n - 1 ? n - 2 : target[i - 1]! >= target[i + 1]! ? i - 1 : i + 1;
    before[i] = Math.max(target[i]!, minOf(i));
    target[j] = target[j]! + target[i]!;
    target[i] = 0;
    shut[i] = true;
    if (announce) say(`${specs[i]!.title} folded`);
    emit();
    loop.kick();
  };
  const unfold = (i: number, announce = true) => {
    if (!shut[i]) return;
    const want = before[i] || minOf(i);
    // take the room from the largest open neighbour
    const j = [i - 1, i + 1].filter((k) => k >= 0 && k < n && !shut[k]).sort((p, q) => target[q]! - target[p]!)[0];
    if (j === undefined) return;
    const give = Math.min(want, target[j]! - minOf(j));
    target[j] = target[j]! - give;
    target[i] = give;
    shut[i] = false;
    if (announce) say(`${specs[i]!.title} open`);
    emit();
    loop.kick();
  };
  const toggle = (i: number) => (shut[i] ? unfold(i) : fold(i));

  let dragging = false;
  seps.forEach((sep, i) => {
    let start = 0, push = 0, moved = false;
    const pos = (e: PointerEvent) => {
      const r = box.getBoundingClientRect(), k = (vertical ? r.height : r.width) / T || 1;
      return (vertical ? e.clientY - r.top : e.clientX - r.left) / k;
    };
    sep.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      start = pos(e);
      push = 0;
      moved = false;
      dragging = true;
      sep.classList.add('is-drag');
      sep.setPointerCapture(e.pointerId);
      loop.kick();
    });
    sep.addEventListener('pointermove', (e) => {
      if (!dragging || !sep.classList.contains('is-drag')) return;
      const at = pos(e), d = at - start;
      if (Math.abs(d) > 2) moved = true;
      start = at;
      // a folded pane opens again as soon as you pull its divider away
      if (d > 0 && shut[i]) unfold(i, false);
      if (d < 0 && shut[i + 1]) unfold(i + 1, false);
      const over = move(i, d);
      // pushing past a pane's minimum builds up; far enough and it folds
      push = over === 0 ? 0 : push + over;
      if (push < -46 && canFold(i)) (fold(i), (push = 0));
      else if (push > 46 && canFold(i + 1)) (fold(i + 1), (push = 0));
    });
    const end = () => {
      if (!sep.classList.contains('is-drag')) return;
      sep.classList.remove('is-drag');
      dragging = false;
      if (!moved) {
        // a plain click on a folded pane's tab opens it
        if (shut[i]) unfold(i);
        else if (shut[i + 1]) unfold(i + 1);
      }
      emit();
      loop.kick();
    };
    sep.addEventListener('pointerup', end);
    sep.addEventListener('pointercancel', end);
    sep.addEventListener('dblclick', () => reset());
    sep.addEventListener('keydown', (e) => {
      const fwd = vertical ? 'ArrowDown' : 'ArrowRight', back = vertical ? 'ArrowUp' : 'ArrowLeft';
      const step = e.shiftKey ? 48 : 12;
      if (e.key === fwd || e.key === back) {
        e.preventDefault();
        const d = e.key === fwd ? step : -step;
        if (d > 0 && shut[i]) return unfold(i);
        if (d < 0 && shut[i + 1]) return unfold(i + 1);
        const over = move(i, d);
        if (over < 0 && canFold(i)) fold(i);
        else if (over > 0 && canFold(i + 1)) fold(i + 1);
        emit();
        loop.kick();
      } else if (e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        move(i, e.key === 'Home' ? -T : T);
        emit();
        loop.kick();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        toggle(canFold(i) ? i : i + 1);
      }
    });
  });

  const reset = () => {
    shut.fill(false);
    target = shares().map((f) => f * T);
    emit();
    loop.kick();
  };
  const ro =
    typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
          const now = total();
          if (!now || Math.abs(now - T) < 0.5) return;
          const k = now / T;
          T = now;
          target = target.map((v) => v * k);
          size.forEach((s, i) => (s.x = target[i]!));
          apply();
        })
      : null;
  ro?.observe(box);

  // showcase: pull a divider, fold the first pane, open it again
  let step = 0;
  const stopAuto = ctAutoplay(root, opts.autoplay, () => {
    const phase = step++ % 4;
    if (phase === 0) (move(0, 70), loop.kick());
    else if (phase === 1) fold(0, false);
    else if (phase === 2) unfold(0, false);
    else reset();
  });
  // too narrow for every pane at its minimum: start with side panes folded (their tabs bring them back)
  for (const i of [n - 1, 0]) {
    const need = specs.reduce((sum, _, k) => sum + (shut[k] ? 0 : minOf(k)), 0);
    if (need > T && canFold(i) && !shut[i]) {
      fold(i, false);
      size.forEach((sp, k) => (sp.x = target[k]!));
    }
  }
  apply();
  return {
    get sizes() {
      return target.map((v) => Math.round(v));
    },
    setSizes(s: number[]) {
      const sum = s.reduce((a, b) => a + b, 0) || 1;
      shut.fill(false);
      target = specs.map((_, i) => ((s[i] ?? 0) / sum) * T);
      emit();
      loop.kick();
    },
    toggle,
    reset,
    destroy() {
      stopAuto();
      loop.stop();
      ro?.disconnect();
      root.remove();
    },
  };
}
