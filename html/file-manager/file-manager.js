/*!
 * File Manager · Motionmart · Chassis pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A file browser for dashboards, CMSs and upload flows: a folder tree, a sortable list, a path you can click, and the
 * keyboard a desktop user expects (arrows, Enter to open, Backspace to go up, F2 to rename, Delete, Shift and Ctrl to
 * select several, type a letter to jump). Rows slide to their new places when you sort or delete, folder sizes are
 * added up from their contents, and a delete can be undone. Framework-free: one core, React/Vue/HTML wrappers.
 */
const CSS = `
.mmctf{max-width:100%}
.mmctf .mmctf__box{display:grid;grid-template-rows:auto minmax(0,1fr) auto;border-radius:12px;background:var(--mmct-card);box-shadow:0 0 0 1px var(--mmct-line2);overflow:hidden}
.mmctf .mmctf__top{display:flex;align-items:center;gap:8px;height:44px;padding:0 8px 0 12px;border-bottom:1px solid var(--mmct-line)}
.mmctf .mmctf__path{flex:1;min-width:0;display:flex;align-items:center;gap:2px;overflow:hidden;font-size:13.5px;white-space:nowrap}
.mmctf .mmctf__seg{flex:none;height:28px;padding:0 7px;border-radius:7px;color:var(--mmct-soft)}
.mmctf .mmctf__seg:hover{background:var(--mmct-hover);color:var(--mmct-tx)}
.mmctf .mmctf__seg[aria-current]{color:var(--mmct-tx);font-weight:500}
.mmctf .mmctf__sl{flex:none;color:var(--mmct-faint)}
.mmctf .mmctf__tb{flex:none;display:flex;align-items:center;gap:6px;height:30px;padding:0 10px;border-radius:8px;font-size:13px;color:var(--mmct-soft);box-shadow:inset 0 0 0 1px var(--mmct-line2)}
.mmctf .mmctf__tb:hover{color:var(--mmct-tx);background:var(--mmct-hover)}
.mmctf .mmctf__mid{display:grid;grid-template-columns:168px minmax(0,1fr);min-height:0}
.mmctf .mmctf__tree{overflow:auto;padding:8px 6px;border-right:1px solid var(--mmct-line);font-size:13px;scrollbar-width:thin}
.mmctf .mmctf__tn{display:flex;align-items:center;gap:5px;width:100%;height:28px;padding-right:6px;border-radius:7px;color:var(--mmct-soft);text-align:left;white-space:nowrap}
.mmctf .mmctf__tn:hover{background:var(--mmct-hover);color:var(--mmct-tx)}
.mmctf .mmctf__tn[aria-current]{background:var(--mmct-aw);color:var(--mmct-at)}
.mmctf .mmctf__tw{flex:none;width:14px;height:14px;display:grid;place-items:center;transition:transform .18s}
.mmctf .mmctf__tn[aria-expanded=true] .mmctf__tw{transform:rotate(90deg)}
.mmctf .mmctf__tx{overflow:hidden;text-overflow:ellipsis}
.mmctf .mmctf__list{overflow:auto;scrollbar-width:thin;outline:0}
.mmctf .mmctf__hr,.mmctf .mmctf__r{display:grid;grid-template-columns:minmax(0,1fr) 78px 104px;align-items:center;gap:8px;padding:0 12px}
.mmctf .mmctf__hr{position:sticky;top:0;z-index:1;height:32px;background:var(--mmct-card);border-bottom:1px solid var(--mmct-line);font-size:12px;color:var(--mmct-faint)}
.mmctf .mmctf__sort{display:flex;align-items:center;gap:4px;height:24px;color:inherit;font-size:12px}
.mmctf .mmctf__sort:hover,.mmctf .mmctf__sort.is-on{color:var(--mmct-tx)}
.mmctf .mmctf__sort svg{opacity:0;transition:transform .2s,opacity .15s}
.mmctf .mmctf__sort.is-on svg{opacity:1}
.mmctf .mmctf__sort.is-desc svg{transform:rotate(180deg)}
.mmctf .mmctf__hr>:nth-child(n+2),.mmctf .mmctf__r>:nth-child(n+2){justify-self:end;text-align:right}
.mmctf .mmctf__r{height:36px;font-size:13.5px;cursor:default;user-select:none;border-radius:0}
.mmctf .mmctf__r:hover{background:var(--mmct-hover)}
.mmctf .mmctf__r[aria-selected=true]{background:var(--mmct-aw)}
.mmctf .mmctf__r.is-cur{box-shadow:inset 0 0 0 1px var(--mmct-line2)}
.mmctf .mmctf__list:focus-visible .mmctf__r.is-cur{box-shadow:inset 0 0 0 1.5px var(--mmct-at)}
.mmctf .mmctf__nm{display:flex;align-items:center;gap:9px;min-width:0}
.mmctf .mmctf__nm span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mmctf .mmctf__nm input{flex:1;min-width:0;height:26px;padding:0 6px;border:0;border-radius:5px;background:var(--mmct-well);box-shadow:inset 0 0 0 1.5px var(--mmct-at);color:var(--mmct-tx);font:inherit;outline:0}
.mmctf .mmctf__ico{flex:none;width:18px;height:18px;color:var(--mmct-faint)}
.mmctf .mmctf__ico.is-dir{color:var(--mmct-at)}
.mmctf .mmctf__sz,.mmctf .mmctf__dt{font:400 12.5px/1 var(--mmct-num);font-variant-numeric:tabular-nums;color:var(--mmct-soft);white-space:nowrap}
.mmctf .mmctf__empty{padding:34px 12px;text-align:center;font-size:13px;color:var(--mmct-soft)}
.mmctf .mmctf__ft{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:34px;padding:0 12px;border-top:1px solid var(--mmct-line);font:400 12.5px/1.2 var(--mmct-num);font-variant-numeric:tabular-nums;color:var(--mmct-soft)}
.mmctf .mmctf__undo{color:var(--mmct-at);text-decoration:underline;text-underline-offset:2px}
.mmctf.is-narrow .mmctf__mid{grid-template-columns:minmax(0,1fr)}
.mmctf.is-narrow .mmctf__tree{display:none}
.mmctf.is-narrow .mmctf__hr,.mmctf.is-narrow .mmctf__r{grid-template-columns:minmax(0,1fr) 70px}
.mmctf.is-narrow .mmctf__hr>:nth-child(3),.mmctf.is-narrow .mmctf__r>:nth-child(3){display:none}
`;
function injectCss() {
  if (typeof document === "undefined" || document.getElementById("mmctf-css")) return;
  const s = document.createElement("style");
  s.id = "mmctf-css";
  s.textContent = CSS;
  document.head.appendChild(s);
}
const f = (name, size, modified) => ({ name, size, modified });
const d = (name, children) => ({ name, children });
const SAMPLE = [
  d("Brand", [d("Logos", [f("Logo dark.svg", 4820, "2026-10-02"), f("Logo light.svg", 4760, "2026-10-02"), f("Mark.png", 28400, "2026-09-18")]), f("Guidelines.pdf", 3482e3, "2026-11-12"), f("Palette.ase", 1900, "2026-08-30")]),
  d("Invoices", [f("2026-09.pdf", 84200, "2026-10-01"), f("2026-10.pdf", 91100, "2026-11-01"), f("2026-11.pdf", 88700, "2026-12-01")]),
  d("Product shots", [f("Hero.jpg", 284e4, "2026-11-20"), f("Detail 01.jpg", 196e4, "2026-11-20"), f("Detail 02.jpg", 211e4, "2026-11-21"), f("Lifestyle.jpg", 332e4, "2026-11-24")]),
  f("Launch plan.doc", 48200, "2026-11-28"),
  f("Pricing model.xls", 126400, "2026-11-30"),
  f("Notes.md", 3100, "2026-12-01"),
  f("Site export.zip", 1842e4, "2026-11-15")
];
const sizeOf = (n) => n.children ? n.children.reduce((a, c) => a + sizeOf(c), 0) : n.size ?? 0;
const dateOf = (n) => n.children ? n.children.reduce((a, c) => dateOf(c) > a ? dateOf(c) : a, "") : n.modified ?? "";
function bytes(b) {
  if (b < 1e3) return `${b} B`;
  const u = ["KB", "MB", "GB", "TB"];
  let v = b / 1e3, i = 0;
  while (v >= 1e3 && i < u.length - 1) v /= 1e3, i++;
  return `${v >= 100 ? Math.round(v) : v >= 10 ? v.toFixed(1) : v.toFixed(2)} ${u[i]}`;
}
const ICON_DIR = '<path d="M3.5 7.2a1.7 1.7 0 0 1 1.7-1.7h3.9l2 2.3h7.700a1.700 1.700 0 0 1 1.700 1.700v7.800a1.700 1.700 0 0 1-1.700 1.700H5.200a1.700 1.700 0 0 1-1.700-1.700z"/>';
const ICON_FILE = '<path d="M7 3.5h7l4 4V20.5H7z"/><path d="M14 3.5v4h4"/>';
const ico = (dir) => `<svg class="mmctf__ico${dir ? " is-dir" : ""}" viewBox="0 0 24 24" fill="${dir ? "currentColor" : "none"}" fill-opacity="${dir ? 0.18 : 0}" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true">${(dir ? ICON_DIR : ICON_FILE).replace(/(\d\.\d)00/g, "$1")}</svg>`;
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
function chassisInjectCss() {
  if (typeof document === "undefined" || document.getElementById("mmct-css")) return;
  const s = document.createElement("style");
  s.id = "mmct-css";
  s.textContent = CHASSIS_CSS;
  document.head.appendChild(s);
}
const ctReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ctClamp = (v, a, b) => v < a ? a : v > b ? b : v;
let ctN = 0;
const ctId = (p) => `${p}-${(++ctN).toString(36)}${Math.random().toString(36).slice(2, 6)}`;
function ctRoot(cls, dark) {
  const r = document.createElement("div");
  r.className = `mmct ${cls}${dark === true ? " mmct--dark" : dark === false ? " mmct--light" : ""}`;
  return r;
}
function ctEl(tag, cls = "", attrs = {}, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text !== void 0) e.textContent = text;
  return e;
}
function ctAnnouncer(root) {
  const r = ctEl("div", "mmct-sr", { "aria-live": "polite", "aria-atomic": "true" });
  root.appendChild(r);
  let t = 0;
  return (msg) => {
    r.textContent = "";
    clearTimeout(t);
    t = window.setTimeout(() => r.textContent = msg, 40);
  };
}
function ctSpring(s, to, dt, k = 320, c = 28) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-(s.x - to) * k - s.v * c) * h;
    s.x += s.v * h;
  }
  return Math.abs(s.x - to) > 1e-3 || Math.abs(s.v) > 0.01;
}
function ctLoop(el, frame) {
  let raf = 0, last = 0, seen = true;
  const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting, seen && kick())) : null;
  io?.observe(el);
  function tick(now) {
    const dt = ctClamp((now - last) / 1e3, 0, 1 / 30);
    last = now;
    raf = seen && frame(dt) ? requestAnimationFrame(tick) : 0;
  }
  function kick() {
    if (raf || !seen) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  return { kick, stop: () => (cancelAnimationFrame(raf), raf = 0, io?.disconnect()) };
}
function ctFlip(els, change, ms = 320) {
  const before = new Map(els.map((e) => [e, e.getBoundingClientRect()]));
  change();
  if (ctReduced()) return;
  for (const [e, a] of before) {
    if (!e.isConnected) continue;
    const b = e.getBoundingClientRect(), k = b.width / (e.offsetWidth || b.width || 1) || 1;
    const dx = (a.left - b.left) / k, dy = (a.top - b.top) / k;
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) continue;
    e.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: "none" }], { duration: ms, easing: "cubic-bezier(.2,.9,.25,1.12)" });
  }
}
function ctBox(stage, el) {
  const s = stage.getBoundingClientRect(), r = el.getBoundingClientRect(), k = s.width / (stage.offsetWidth || s.width || 1) || 1;
  return { x: (r.left - s.left) / k, y: (r.top - s.top) / k, w: r.width / k, h: r.height / k, k };
}
function ctAutoplay(el, ms, fn) {
  if (!ms) return () => {
  };
  let seen = true, over = false, n = 0;
  const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([e]) => seen = !!e?.isIntersecting) : null;
  io?.observe(el);
  const t = window.setInterval(() => seen && !over && fn(n++), ms);
  const enter = (e) => e.pointerType === "mouse" && (over = true);
  const leave = () => over = false;
  const stop = () => {
    clearInterval(t);
    io?.disconnect();
    el.removeEventListener("pointerdown", stop, true);
    el.removeEventListener("keydown", stop, true);
    el.removeEventListener("pointerenter", enter);
    el.removeEventListener("pointerleave", leave);
  };
  el.addEventListener("pointerdown", stop, true);
  el.addEventListener("keydown", stop, true);
  el.addEventListener("pointerenter", enter);
  el.addEventListener("pointerleave", leave);
  return stop;
}
function ctHold(el) {
  let h = 0;
  return () => {
    const c = el.offsetHeight;
    if (c > h) h = c, el.style.minHeight = `${h}px`;
  };
}
function ctDismiss(root, close) {
  const down = (e) => !root.contains(e.target) && close(false);
  const key = (e) => e.key === "Escape" && (e.stopPropagation(), close(true));
  document.addEventListener("pointerdown", down, true);
  root.addEventListener("keydown", key);
  return () => (document.removeEventListener("pointerdown", down, true), root.removeEventListener("keydown", key));
}
const CT_ICON = {
  chev: '<path d="M9 6l6 6-6 6"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  x: '<path d="M7 7l10 10M17 7L7 17"/>',
  plus: '<path d="M12 6v12M6 12h12"/>',
  grip: '<path d="M9 7h.01M15 7h.01M9 12h.01M15 12h.01M9 17h.01M15 17h.01" stroke-width="2.6"/>',
  home: '<path d="M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>',
  dots: '<path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="2.6"/>',
  lr: '<path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/>',
  ud: '<path d="M7 9l5-5 5 5M7 15l5 5 5-5"/>'
};
const ctIcon = (name, size = 16) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CT_ICON[name] ?? ""}</svg>`;
function accentStyle(accent) {
  return { "--chassis-accent": accent, "--chassis-ink": ctInk(accent) };
}
function ctInk(c) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return "#ffffff";
  const n = parseInt(m[1], 16);
  const lin = (v) => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  const L = 0.2126 * lin((n >> 16 & 255) / 255) + 0.7152 * lin((n >> 8 & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? "#0c1f0b" : "#ffffff";
}
function createFileManager(host, opts = {}) {
  chassisInjectCss();
  injectCss();
  const tree = { name: opts.rootName ?? "Files", children: opts.files ? structuredCloneSafe(opts.files) : structuredCloneSafe(SAMPLE) };
  const root = ctRoot("mmctf", opts.dark);
  root.style.width = `${ctClamp(opts.width ?? 720, 240, 2400)}px`;
  const box = ctEl("div", "mmctf__box");
  box.style.height = `${ctClamp(opts.height ?? 360, 220, 900)}px`;
  const top = ctEl("div", "mmctf__top");
  const pathEl = ctEl("nav", "mmctf__path", { "aria-label": "Path" });
  const newBtn = ctEl("button", "mmctf__tb", { type: "button" });
  newBtn.innerHTML = `${ctIcon("plus", 14)}New folder`;
  top.append(pathEl, newBtn);
  const mid = ctEl("div", "mmctf__mid");
  const treeEl = ctEl("div", "mmctf__tree", { role: "tree", "aria-label": "Folders" });
  const listEl = ctEl("div", "mmctf__list", { role: "grid", tabindex: "0", "aria-label": "Files", "aria-multiselectable": "true" });
  mid.append(treeEl, listEl);
  const ft = ctEl("div", "mmctf__ft");
  const stat = ctEl("span", "", { "aria-live": "polite" });
  const undoBtn = ctEl("button", "mmctf__undo", { type: "button", hidden: "" }, "Undo");
  ft.append(stat, undoBtn);
  box.append(top, mid, ft);
  root.appendChild(box);
  const say = ctAnnouncer(root);
  host.appendChild(root);
  if ((root.clientWidth || 640) < 500) root.classList.add("is-narrow");
  let path = [], sortKey = "name", desc = false;
  let rows = [], cur = 0, anchor = 0, renaming = null;
  const sel = /* @__PURE__ */ new Set(), openDirs = /* @__PURE__ */ new Set([tree]);
  let undo = null, undoT = 0;
  const rowEl = /* @__PURE__ */ new Map();
  const folder = (p = path) => p.reduce((n, name) => n.children?.find((c) => c.name === name && c.children) ?? n, tree);
  const sorted = (dir) => {
    const k = desc ? -1 : 1;
    return [...dir.children ?? []].sort((a, b) => {
      if (!!a.children !== !!b.children) return a.children ? -1 : 1;
      if (sortKey === "size") return (sizeOf(a) - sizeOf(b)) * k || a.name.localeCompare(b.name);
      if (sortKey === "modified") return dateOf(a).localeCompare(dateOf(b)) * k || a.name.localeCompare(b.name);
      return a.name.localeCompare(b.name, void 0, { numeric: true }) * k;
    });
  };
  const fmtDate = (iso) => {
    if (!iso) return "";
    const t = /* @__PURE__ */ new Date(`${iso}T00:00:00`);
    return Number.isNaN(t.getTime()) ? iso : t.toLocaleDateString(void 0, { day: "numeric", month: "short", year: "numeric" });
  };
  const drawPath = () => {
    pathEl.textContent = "";
    [tree.name, ...path].forEach((name, i, all) => {
      if (i) pathEl.appendChild(ctEl("span", "mmctf__sl", { "aria-hidden": "true" }, "/"));
      const b = ctEl("button", "mmctf__seg", { type: "button" }, name);
      if (i === all.length - 1) b.setAttribute("aria-current", "location");
      b.addEventListener("click", () => go(path.slice(0, i)));
      pathEl.appendChild(b);
    });
  };
  const drawTree = () => {
    treeEl.textContent = "";
    const here = folder();
    const walk = (n, depth, p) => {
      const kids = (n.children ?? []).filter((c) => c.children).sort((a, b2) => a.name.localeCompare(b2.name));
      const b = ctEl("button", "mmctf__tn", { type: "button", role: "treeitem", "aria-level": String(depth + 1) });
      b.style.paddingLeft = `${4 + depth * 14}px`;
      if (kids.length) b.setAttribute("aria-expanded", String(openDirs.has(n)));
      if (n === here) b.setAttribute("aria-current", "location");
      const tw = ctEl("span", "mmctf__tw", { "aria-hidden": "true" });
      if (kids.length) tw.innerHTML = ctIcon("chev", 12);
      b.append(tw, ctEl("span", "mmctf__tx", {}, n.name));
      b.addEventListener("click", () => {
        if (n === here && kids.length) openDirs.has(n) ? openDirs.delete(n) : openDirs.add(n), drawTree();
        else openDirs.add(n), go(p);
      });
      treeEl.appendChild(b);
      if (openDirs.has(n)) kids.forEach((c) => walk(c, depth + 1, [...p, c.name]));
    };
    walk(tree, 0, []);
  };
  const status = () => {
    const dir = folder(), n = dir.children?.length ?? 0;
    const picked = [...sel];
    stat.textContent = picked.length ? `${picked.length} of ${n} selected, ${bytes(picked.reduce((a, x) => a + sizeOf(x), 0))}` : `${n} ${n === 1 ? "item" : "items"}, ${bytes(sizeOf(dir))}`;
  };
  const drawList = (animate = false) => {
    const paint = () => {
      rows = sorted(folder());
      listEl.textContent = "";
      rowEl.clear();
      const hr = ctEl("div", "mmctf__hr", { role: "row" });
      ["name", "size", "modified"].forEach((k) => {
        const cell = ctEl("div", "", { role: "columnheader", "aria-sort": sortKey === k ? desc ? "descending" : "ascending" : "none" });
        const b = ctEl("button", `mmctf__sort${sortKey === k ? " is-on" : ""}${sortKey === k && desc ? " is-desc" : ""}`, { type: "button", tabindex: "-1" });
        b.innerHTML = `${{ name: "Name", size: "Size", modified: "Modified" }[k]}<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 14l5-5 5 5"/></svg>`;
        b.addEventListener("click", () => sortBy(k));
        cell.appendChild(b);
        hr.appendChild(cell);
      });
      listEl.appendChild(hr);
      if (!rows.length) listEl.appendChild(ctEl("div", "mmctf__empty", {}, "This folder is empty."));
      rows.forEach((n, i) => {
        const r = ctEl("div", `mmctf__r${i === cur ? " is-cur" : ""}`, { role: "row", "aria-selected": String(sel.has(n)) });
        const nm = ctEl("div", "mmctf__nm", { role: "gridcell" });
        nm.innerHTML = ico(!!n.children);
        if (renaming === n) {
          const inp = ctEl("input", "", { type: "text", "aria-label": `Rename ${n.name}` });
          inp.value = n.name;
          nm.appendChild(inp);
          const done = (keep) => {
            if (renaming !== n) return;
            renaming = null;
            const v = inp.value.trim();
            if (keep && v && v !== n.name && !folder().children.some((c) => c !== n && c.name === v)) {
              n.name = v;
              opts.onChange?.(tree.children);
              say(`Renamed to ${v}`);
            }
            cur = sorted(folder()).indexOf(n);
            draw();
            listEl.focus({ preventScroll: true });
          };
          inp.addEventListener("keydown", (e) => {
            e.stopPropagation();
            if (e.key === "Enter") done(true);
            else if (e.key === "Escape") done(false);
          });
          inp.addEventListener("blur", () => done(true));
          window.setTimeout(() => {
            inp.focus({ preventScroll: true });
            const dot = n.children ? -1 : n.name.lastIndexOf(".");
            inp.setSelectionRange(0, dot > 0 ? dot : n.name.length);
          }, 0);
        } else nm.appendChild(ctEl("span", "", {}, n.name));
        r.append(nm, ctEl("div", "mmctf__sz", { role: "gridcell" }, bytes(sizeOf(n))), ctEl("div", "mmctf__dt", { role: "gridcell" }, fmtDate(dateOf(n))));
        r.addEventListener("click", (e) => pick(i, e.shiftKey, e.ctrlKey || e.metaKey));
        r.addEventListener("dblclick", () => open(n));
        listEl.appendChild(r);
        rowEl.set(n, r);
      });
      status();
    };
    if (animate && !ctReduced() && rowEl.size) {
      const keep = [...rowEl.entries()];
      const first = new Map(keep.map(([n, el]) => [n, el.getBoundingClientRect().top]));
      paint();
      rowEl.forEach((el, n) => {
        const was = first.get(n);
        if (was === void 0) return;
        const dy = was - el.getBoundingClientRect().top;
        if (Math.abs(dy) < 1) return;
        el.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: 300, easing: "cubic-bezier(.2,.8,.2,1)" });
      });
    } else paint();
  };
  const draw = (animate = false) => {
    drawPath();
    drawTree();
    drawList(animate);
  };
  const reveal = () => {
    const el = rowEl.get(rows[cur]);
    if (!el) return;
    const t = el.offsetTop - 32, b = el.offsetTop + el.offsetHeight;
    if (t < listEl.scrollTop) listEl.scrollTop = t;
    else if (b > listEl.scrollTop + listEl.clientHeight) listEl.scrollTop = b - listEl.clientHeight;
  };
  const pick = (i, range, add) => {
    if (!rows[i]) return;
    if (range) {
      sel.clear();
      for (let k = Math.min(anchor, i); k <= Math.max(anchor, i); k++) sel.add(rows[k]);
    } else if (add) {
      sel.has(rows[i]) ? sel.delete(rows[i]) : sel.add(rows[i]);
      anchor = i;
    } else {
      sel.clear();
      sel.add(rows[i]);
      anchor = i;
    }
    cur = i;
    rows.forEach((n, k) => {
      const el = rowEl.get(n);
      el?.setAttribute("aria-selected", String(sel.has(n)));
      el?.classList.toggle("is-cur", k === cur);
    });
    status();
    reveal();
  };
  const go = (p) => {
    path = p;
    let n = tree;
    openDirs.add(tree);
    for (const name of p) {
      n = n.children?.find((c) => c.name === name && c.children) ?? n;
      openDirs.add(n);
    }
    sel.clear();
    cur = 0;
    anchor = 0;
    rowEl.clear();
    draw();
    listEl.scrollTop = 0;
  };
  const open = (n) => {
    if (n.children) go([...path, n.name]);
    else opts.onOpen?.(n, [...path, n.name]);
  };
  const sortBy = (k) => {
    const at = rows[cur];
    if (sortKey === k) desc = !desc;
    else sortKey = k, desc = k !== "name";
    drawList(true);
    cur = Math.max(0, rows.indexOf(at));
    rowEl.get(rows[cur])?.classList.add("is-cur");
    rows.forEach((n, i) => i !== cur && rowEl.get(n)?.classList.remove("is-cur"));
  };
  const remove = () => {
    const dir = folder(), gone = rows.filter((n) => sel.has(n));
    if (!gone.length || !dir.children) return;
    undo = { parent: dir, items: gone.map((n) => [n, dir.children.indexOf(n)]) };
    dir.children = dir.children.filter((n) => !sel.has(n));
    sel.clear();
    cur = Math.min(cur, Math.max(0, dir.children.length - 1));
    draw(true);
    stat.textContent = `${gone.length} ${gone.length === 1 ? "item" : "items"} deleted`;
    undoBtn.hidden = false;
    window.clearTimeout(undoT);
    undoT = window.setTimeout(() => (undo = null, undoBtn.hidden = true, status()), 6e3);
    opts.onChange?.(tree.children);
  };
  undoBtn.addEventListener("click", () => {
    if (!undo) return;
    undo.items.sort((a, b) => a[1] - b[1]).forEach(([n, i]) => undo.parent.children.splice(i, 0, n));
    undo = null;
    undoBtn.hidden = true;
    window.clearTimeout(undoT);
    draw(true);
    say("Restored");
    opts.onChange?.(tree.children);
  });
  newBtn.addEventListener("click", () => {
    const dir = folder();
    let name = "New folder", k = 2;
    while (dir.children.some((c) => c.name === name)) name = `New folder ${k++}`;
    const n = { name, children: [] };
    dir.children.push(n);
    renaming = n;
    sel.clear();
    sel.add(n);
    cur = sorted(dir).indexOf(n);
    draw(true);
    opts.onChange?.(tree.children);
  });
  let typed = "", typedT = 0;
  listEl.addEventListener("keydown", (e) => {
    if (renaming) return;
    const n = rows[cur];
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      pick(ctClamp(cur + (e.key === "ArrowDown" ? 1 : -1), 0, rows.length - 1), e.shiftKey, false);
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      pick(e.key === "Home" ? 0 : rows.length - 1, e.shiftKey, false);
    } else if (e.key === "Enter" && n) {
      e.preventDefault();
      open(n);
    } else if (e.key === "Backspace" && path.length) {
      e.preventDefault();
      const from = path[path.length - 1];
      go(path.slice(0, -1));
      pick(Math.max(0, rows.findIndex((r) => r.name === from)), false, false);
    } else if (e.key === "F2" && n) {
      e.preventDefault();
      renaming = n;
      drawList();
    } else if (e.key === "Delete") {
      e.preventDefault();
      if (!sel.size && n) sel.add(n);
      remove();
    } else if ((e.key === "a" || e.key === "A") && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      rows.forEach((r) => sel.add(r));
      rows.forEach((r) => rowEl.get(r)?.setAttribute("aria-selected", "true"));
      status();
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && e.key !== " ") {
      typed += e.key.toLowerCase();
      window.clearTimeout(typedT);
      typedT = window.setTimeout(() => typed = "", 900);
      const i = rows.findIndex((r) => r.name.toLowerCase().startsWith(typed));
      if (i >= 0) pick(i, false, false);
    }
  });
  let step = 0;
  const stopAuto = ctAutoplay(root, opts.autoplay, () => {
    const s = step++ % 6;
    if (s === 0) go(["Product shots"]);
    else if (s === 1) sortBy("size");
    else if (s === 2) pick(0, false, false), pick(1, true, false);
    else if (s === 3) go([]), sortBy("name");
    else if (s === 4) go(["Brand", "Logos"]);
    else go([]);
  });
  draw();
  pick(0, false, false);
  sel.clear();
  rowEl.get(rows[0])?.setAttribute("aria-selected", "false");
  status();
  return {
    get path() {
      return [...path];
    },
    go: (p) => go(p),
    destroy() {
      window.clearTimeout(undoT);
      window.clearTimeout(typedT);
      stopAuto();
      root.remove();
    }
  };
}
function structuredCloneSafe(v) {
  return JSON.parse(JSON.stringify(v));
}
export {
  CT_ICON,
  accentStyle,
  chassisInjectCss,
  createFileManager,
  ctAnnouncer,
  ctAutoplay,
  ctBox,
  ctClamp,
  ctDismiss,
  ctEl,
  ctFlip,
  ctHold,
  ctIcon,
  ctId,
  ctInk,
  ctLoop,
  ctReduced,
  ctRoot,
  ctSpring
};
