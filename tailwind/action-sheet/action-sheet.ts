/*!
 * Action Sheet · Motionmart · Chassis pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * The bottom sheet of actions phones use, for the web. It rises on a spring, follows your finger exactly while you
 * drag, resists when pulled up past its place, and on release it reads the speed of the throw: a flick closes it, a
 * slow drag has to pass a third of the way. The backdrop fades with the drag. It is a real dialog: focus moves in and
 * is kept in, Escape and the backdrop close it, and focus returns to what opened it. On wide screens it becomes a
 * floating panel. Framework-free: the React, Vue and HTML exports all wrap this one file.
 */

export interface SheetAction {
  label: string;
  /** A second line under the label. */
  hint?: string;
  /** Red, for delete and other one-way actions. */
  destructive?: boolean;
  disabled?: boolean;
}
export interface ActionSheetOptions {
  /** Heading of the sheet. */
  title?: string;
  /** One line under the heading. */
  message?: string;
  actions?: SheetAction[];
  /** Label of the cancel button. Default "Cancel". */
  cancel?: string;
  /** Text of the button that opens the sheet. Default "More actions". */
  trigger?: string;
  /**
   * true: the sheet opens inside the component's own frame (for docs and demos). false (default): it is fixed to
   * the viewport.
   */
  inline?: boolean;
  dark?: boolean;
  onSelect?: (index: number, action: SheetAction) => void;
  onClose?: () => void;
  /** Showcase mode: opens, picks and closes every N ms while visible. */
  autoplay?: number | false;
}
export interface ActionSheet {
  readonly open: boolean;
  show(): void;
  hide(): void;
  destroy(): void;
}

const CSS = `
.mmcta{width:auto}
.mmcta .mmcta__frame{position:relative;width:300px;max-width:100%;height:440px;border-radius:22px;background:var(--mmct-well);box-shadow:0 0 0 1px var(--mmct-line2);overflow:hidden}
.mmcta .mmcta__app{padding:16px 14px;display:grid;gap:10px}
.mmcta .mmcta__h{margin:2px 2px 4px;font:500 17px/1.2 var(--mm-font-display,var(--mm-font-body,system-ui,sans-serif));letter-spacing:-.01em}
.mmcta .mmcta__file{display:flex;align-items:center;gap:11px;padding:10px 12px;border-radius:12px;background:var(--mmct-card);box-shadow:0 0 0 1px var(--mmct-line)}
.mmcta .mmcta__ic{flex:none;width:34px;height:42px;border-radius:6px;background:var(--mmct-aw);box-shadow:inset 0 0 0 1px var(--mmct-line2);display:grid;place-items:end center;padding-bottom:5px;font:500 9px/1 var(--mmct-num);color:var(--mmct-at)}
.mmcta .mmcta__fn{flex:1;min-width:0;display:grid;gap:2px}
.mmcta .mmcta__fn b{font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mmcta .mmcta__fn span{font-size:12.5px;color:var(--mmct-soft)}
.mmcta .mmcta__more{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;color:var(--mmct-soft)}
.mmcta .mmcta__more:hover{background:var(--mmct-hover);color:var(--mmct-tx)}
.mmcta .mmcta__open{height:38px;padding:0 16px;border-radius:19px;background:var(--mmct-a);color:var(--mmct-ink);font-weight:500}
.mmcta-layer{position:fixed;inset:0;z-index:1000;display:flex;align-items:flex-end;justify-content:center;font:400 15px/1.35 var(--mm-font-body,system-ui,sans-serif)}
.mmcta-layer.is-inline{position:absolute;z-index:5}
.mmcta-layer[hidden]{display:none}
.mmcta-layer .mmcta__back{position:absolute;inset:0;background:rgb(8 9 12/.5);will-change:opacity}
.mmcta-layer .mmcta__sheet{position:relative;width:100%;max-width:440px;padding:8px 8px calc(8px + env(safe-area-inset-bottom,0px));will-change:transform;touch-action:none;outline:0}
.mmcta-layer .mmcta__grab{width:36px;height:4px;margin:0 auto 8px;border-radius:2px;background:rgb(255 255 255/.55)}
.mmcta-layer .mmcta__card{border-radius:14px;background:var(--mmct-card);color:var(--mmct-tx);box-shadow:0 0 0 1px var(--mmct-line2);overflow:hidden}
.mmcta-layer .mmcta__card+.mmcta__card{margin-top:8px}
.mmcta-layer .mmcta__top{padding:12px 16px 11px;text-align:center;border-bottom:1px solid var(--mmct-line)}
.mmcta-layer .mmcta__t{font-weight:500;font-size:13.5px}
.mmcta-layer .mmcta__m{margin-top:2px;font-size:12.5px;color:var(--mmct-soft)}
.mmcta-layer .mmcta__act{display:grid;gap:1px;width:100%;min-height:50px;padding:9px 16px;border:0;background:none;color:inherit;font:inherit;text-align:center;place-content:center;cursor:pointer;transition:background .12s}
.mmcta-layer .mmcta__act+.mmcta__act{border-top:1px solid var(--mmct-line)}
.mmcta-layer .mmcta__act:hover,.mmcta-layer .mmcta__act.is-hit{background:var(--mmct-hover)}
.mmcta-layer .mmcta__act:focus-visible{outline:2px solid var(--mmct-at);outline-offset:-2px}
.mmcta-layer .mmcta__act small{font-size:12px;color:var(--mmct-soft)}
.mmcta-layer .mmcta__act.is-red{color:#e5484d;color:color-mix(in srgb,#e5484d 78%,var(--mmct-tx))}
.mmcta-layer .mmcta__act[disabled]{color:var(--mmct-faint);cursor:default}
.mmcta-layer .mmcta__act.is-cancel{font-weight:500}
@media (min-width:640px){.mmcta-layer:not(.is-inline){align-items:center}.mmcta-layer:not(.is-inline) .mmcta__grab{display:none}}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmcta-css')) return;
  const s = document.createElement('style');
  s.id = 'mmcta-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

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
export function createActionSheet(host: HTMLElement, opts: ActionSheetOptions = {}): ActionSheet {
  chassisInjectCss();
  injectCss();
  const reduced = ctReduced(), inline = !!opts.inline;
  const actions: SheetAction[] = opts.actions?.length
    ? opts.actions
    : [{ label: 'Share a link', hint: 'Anyone with the link can view' }, { label: 'Make a copy' }, { label: 'Move to…' }, { label: 'Download', hint: 'PDF, 2.4 MB' }, { label: 'Delete', destructive: true }];
  const root = ctRoot('mmcta', opts.dark);
  let trigger: HTMLButtonElement, mount: HTMLElement;
  const mores: HTMLButtonElement[] = [];
  if (inline) {
    // a small screen to open the sheet in, so docs and demos show it where it lives
    const frame = ctEl('div', 'mmcta__frame');
    const app = ctEl('div', 'mmcta__app');
    app.appendChild(ctEl('div', 'mmcta__h', {}, 'Recent files'));
    [['Field notes.pdf', 'Edited 2 h ago', 'PDF'], ['Q4 plan.doc', 'Edited yesterday', 'DOC'], ['Site photos.zip', '48 MB', 'ZIP']].forEach(([n, s, k]) => {
      const f = ctEl('div', 'mmcta__file');
      const fn = ctEl('div', 'mmcta__fn');
      fn.append(ctEl('b', '', {}, n), ctEl('span', '', {}, s));
      const more = ctEl('button', 'mmcta__more', { type: 'button', 'aria-label': `${opts.trigger ?? 'More actions'} for ${n}`, 'aria-haspopup': 'dialog' });
      more.innerHTML = ctIcon('dots', 18);
      f.append(ctEl('span', 'mmcta__ic', { 'aria-hidden': 'true' }, k), fn, more);
      app.appendChild(f);
      more.addEventListener('click', () => ((trigger = more), show()));
      mores.push(more);
    });
    frame.appendChild(app);
    root.appendChild(frame);
    mount = frame;
    trigger = mores[0]!;
  } else {
    trigger = ctEl('button', 'mmcta__open', { type: 'button', 'aria-haspopup': 'dialog' }, opts.trigger ?? 'More actions');
    trigger.addEventListener('click', () => show());
    root.appendChild(trigger);
    mount = document.body;
  }
  host.appendChild(root);

  const tId = ctId('mmcta');
  const layer = ctEl('div', `mmcta-layer${inline ? ' is-inline' : ''}`, { hidden: '' });
  // the layer may live in <body>, outside the component: it carries the theme tokens itself
  layer.classList.add('mmct');
  if (opts.dark === true) layer.classList.add('mmct--dark');
  if (opts.dark === false) layer.classList.add('mmct--light');
  layer.style.width = 'auto';
  const back = ctEl('div', 'mmcta__back');
  const sheet = ctEl('div', 'mmcta__sheet', { role: 'dialog', 'aria-modal': 'true', tabindex: '-1' });
  if (opts.title) sheet.setAttribute('aria-labelledby', tId);
  else sheet.setAttribute('aria-label', opts.trigger ?? 'Actions');
  const grab = ctEl('div', 'mmcta__grab', { 'aria-hidden': 'true' });
  const card = ctEl('div', 'mmcta__card');
  if (opts.title || opts.message) {
    const top = ctEl('div', 'mmcta__top');
    if (opts.title) top.appendChild(ctEl('div', 'mmcta__t', { id: tId }, opts.title));
    if (opts.message) top.appendChild(ctEl('div', 'mmcta__m', {}, opts.message));
    card.appendChild(top);
  }
  const btns = actions.map((a, i) => {
    const b = ctEl('button', `mmcta__act${a.destructive ? ' is-red' : ''}`, { type: 'button' });
    b.appendChild(ctEl('span', '', {}, a.label));
    if (a.hint) b.appendChild(ctEl('small', '', {}, a.hint));
    if (a.disabled) b.disabled = true;
    b.addEventListener('click', () => pick(i));
    card.appendChild(b);
    return b;
  });
  const cancelCard = ctEl('div', 'mmcta__card');
  const cancel = ctEl('button', 'mmcta__act is-cancel', { type: 'button' }, opts.cancel ?? 'Cancel');
  cancelCard.appendChild(cancel);
  sheet.append(grab, card, cancelCard);
  layer.append(back, sheet);
  mount.appendChild(layer);

  // y: how far the sheet sits below its open place, in px (0 = open, H = closed)
  const y: CtSpring = { x: 0, v: 0 };
  let open = false, target = 0, H = 0, dragging = false, alive = true;
  const paint = () => {
    sheet.style.transform = `translate3d(0,${y.x.toFixed(2)}px,0)`;
    back.style.opacity = String(ctClamp(1 - y.x / (H || 1), 0, 1).toFixed(3));
  };
  const loop = ctLoop(layer, (dt) => {
    const live = dragging ? false : ctSpring(y, target, dt, 320, 30);
    paint();
    if (!live && !dragging && target > 0 && !layer.hidden) {
      layer.hidden = true;
      opts.onClose?.();
    }
    return live || dragging;
  });
  const focusables = () => [...btns, cancel].filter((b) => !b.disabled);
  const show = () => {
    if (open || !alive) return;
    open = true;
    layer.hidden = false;
    H = sheet.offsetHeight + 16;
    y.x = reduced ? 0 : H;
    y.v = 0;
    target = 0;
    paint();
    loop.kick();
    trigger.setAttribute('aria-expanded', 'true');
    if (!autoRun) focusables()[0]?.focus({ preventScroll: true });
  };
  const hide = (v = 0) => {
    if (!open) return;
    open = false;
    target = H;
    y.v = v;
    if (reduced) (y.x = H), paint(), (layer.hidden = true), opts.onClose?.();
    loop.kick();
    trigger.setAttribute('aria-expanded', 'false');
    if (!autoRun && layer.contains(document.activeElement)) trigger.focus({ preventScroll: true });
  };
  const pick = (i: number) => {
    const a = actions[i]!;
    if (a.disabled) return;
    btns[i]!.classList.add('is-hit');
    window.setTimeout(() => btns[i]?.classList.remove('is-hit'), 260);
    opts.onSelect?.(i, a);
    window.setTimeout(() => hide(), reduced ? 0 : 110);
  };
  cancel.addEventListener('click', () => hide());
  back.addEventListener('click', () => hide());
  layer.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      hide();
    } else if (e.key === 'Tab') {
      const f = focusables(), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) (e.preventDefault(), last?.focus());
      else if (!e.shiftKey && document.activeElement === last) (e.preventDefault(), first?.focus());
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const f = focusables(), k = f.indexOf(document.activeElement as HTMLButtonElement);
      f[(k + (e.key === 'ArrowDown' ? 1 : -1) + f.length) % f.length]?.focus();
    }
  });

  // the drag: 1:1 downward, rubber band upward, and the release speed decides
  let sy = 0, lastY = 0, lastT = 0, vel = 0, moved = false;
  sheet.addEventListener('pointerdown', (e) => {
    if (!open || e.button) return;
    sy = e.clientY - y.x;
    lastY = e.clientY;
    lastT = performance.now();
    vel = 0;
    moved = false;
    dragging = true;
    loop.kick();
  });
  const onMove = (e: PointerEvent) => {
    if (!dragging) return;
    const now = performance.now(), dt = Math.max(1, now - lastT);
    vel = vel * 0.6 + (((e.clientY - lastY) / dt) * 1000) * 0.4;
    lastY = e.clientY;
    lastT = now;
    const raw = e.clientY - sy;
    if (Math.abs(raw) > 4 && !moved) {
      moved = true;
      sheet.setPointerCapture(e.pointerId);
    }
    y.x = raw >= 0 ? raw : -Math.pow(-raw, 0.7); // pulled up: it gives less and less
  };
  const onUp = () => {
    if (!dragging) return;
    dragging = false;
    if (moved && (y.x + vel * 0.18 > H * 0.34 || vel > 900)) hide(vel);
    else {
      y.v = vel;
      target = 0;
      loop.kick();
    }
  };
  sheet.addEventListener('pointermove', onMove);
  sheet.addEventListener('pointerup', onUp);
  sheet.addEventListener('pointercancel', onUp);
  // a drag must not also press the button it started on
  sheet.addEventListener('click', (e) => moved && (e.stopPropagation(), e.preventDefault(), (moved = false)), true);

  // showcase: open, press an action, close; it never takes the focus
  let autoRun = false, step = 0;
  const stopAuto = ctAutoplay(root, opts.autoplay, () => {
    autoRun = true;
    const phase = step++ % 3;
    if (phase === 0) show();
    else if (phase === 1 && open) {
      const i = (step >> 1) % Math.max(1, actions.length - 1);
      btns[i]?.classList.add('is-hit');
      window.setTimeout(() => btns[i]?.classList.remove('is-hit'), 420);
    } else hide();
    autoRun = false;
  });
  return {
    get open() {
      return open;
    },
    show,
    hide: () => hide(),
    destroy() {
      alive = false;
      stopAuto();
      loop.stop();
      layer.remove();
      root.remove();
    },
  };
}
