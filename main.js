/* =====================================================================
   Exoc Fashion — intro, mouse interaction, menu, shop
   ===================================================================== */

/* ---------- Data ----------------------------------------------------
   Prices marked TODO were not visible in the reference screenshots.   */
const CATEGORIES = [
  { id: "millinery", name: "Millinery Suppliers", short: "Millinery", count: "5 products",
    subs: ["Fabrics & Materials", "Exclusive Materials", "Feathers & Trimmings", "Fascinators & Hats", "Tools & Accessories"],
    imgs: ["cat-millinery", "abaca-fabric", "rooster-feathers", "horsehair-crin"] },
  { id: "beauty", name: "Beauty & Personal Care", short: "Beauty", count: "20 products",
    subs: ["Hair & Wigs", "Makeup & Tools", "Skincare", "Luxury Beauty", "Fragrance"],
    imgs: ["cat-beauty", "closure-4x4", "tape-ins", "body-wave-closure"] },
  { id: "apparel", name: "Apparel & Accessories", short: "Apparel",
    subs: ["Women's Wear", "Men's Wear", "Ethnic Wear", "Jewelry & Accessories", "Luxury & Designer"],
    imgs: ["faux-fur-jacket", "puffer-jacket"] },
  { id: "footwear", name: "Footwear & Bags", short: "Footwear",
    subs: ["Women's Shoes", "Men's Shoes", "Handbags", "Luxury Footwear & Bags"],
    tiles: ["Shoes", "Handbags", "Luxury"] },
];

const PRODUCTS = [
  { id: "fur-jacket",  dept: "apparel",   tag: "New in",      name: "Faux Fur Collar Cropped Jacket", cat: "Women's Wear", img: "faux-fur-jacket", price: 59.99 /* TODO confirm */, tags: "coat jacket fur brown winter women apparel" },
  { id: "puffer",      dept: "apparel",   tag: "New in",      name: "Pelted Fur Short Puffer Jacket", cat: "Women's Wear", img: "puffer-jacket", price: 69.99, was: 79.99, tags: "coat jacket puffer black fur hood winter women apparel" },
  { id: "crin",        dept: "millinery", tag: "New in",      name: "HorseHair Boning Braid Crin, 17cm Wide", cat: "Fabrics & Materials", img: "horsehair-crin", price: 3.95 /* TODO */, was: 5.99 /* TODO */, tags: "crin crinoline horsehair braid fabric hat making fascinator millinery colour" },
  { id: "abaca",       dept: "millinery", tag: "New in",      name: "Abaca Fabric for Hat Making – 1/2m", cat: "Fabrics & Materials", img: "abaca-fabric", price: 9.0, was: 10.99 /* TODO */, tags: "abaca fabric hat making millinery sinamay material colour bow" },
  { id: "feathers",    dept: "millinery", tag: "Best seller", name: "25-30cm Colourful Rooster Feather Flower", cat: "Feathers & Trimmings", img: "rooster-feathers", price: 1.5, was: 2.25, tags: "feather feathers rooster trimming colourful pink blue hat making fascinator" },
  { id: "closure-4x4", dept: "beauty",    tag: "Best seller", name: "4×4 Lace Closure", cat: "Hair & Wigs", img: "closure-4x4", price: 50, was: 80, tags: "hair closure 4x4 lace straight black wig" },
  { id: "closure-6x6", dept: "beauty",    tag: "Best seller", name: "6×6 Lace Closure", cat: "Hair & Wigs", img: "closure-6x6", price: 90, was: 120, tags: "hair closure 6x6 lace straight black wig" },
  { id: "tape-ins",    dept: "beauty",    tag: "Best seller", name: "613 Tape-In Hair Extensions", cat: "Hair & Wigs", img: "tape-ins", price: 75 /* TODO */, was: 95 /* TODO */, tags: "hair extensions tape in blonde 613 wig" },
  { id: "body-wave",   dept: "beauty",    tag: "",            name: "5×5 Body Wave Closure", cat: "Hair & Wigs", img: "body-wave-closure", price: 90 /* TODO */, was: 125 /* TODO */, tags: "hair closure body wave 5x5 lace black wig" },
];

const REVIEWS = [
  { text: "Extremely satisfied with this order. Ordered less than 24 hours ago and my parcel already at my door. Great service. Good competitive pricing. Product are what I ordered in careful packaging and sample 'presents' also included. Excellent business practise.", name: "Carolyn", place: "Manchester" },
  { text: "Every time I purchase online from this store, I receive it within the set time and I never have to worry that it will not arrive in time. The prices are great and I always receive what I order.", name: "Karen", place: "Harrow" },
  { text: "I loved shopping with this store. I made the purchase in the afternoon, and the product was dispatched for delivery on the same day and arrived the next day at my house. The product came very well packaged. I would definitely buy again.", name: "Talita", place: "Florida" },
];

const SEARCH_DEMO = ["gold fascinator for a wedding", "feathers for hat making", "4x4 closure", "fur jacket for winter"];

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const gbp = (n) => "£" + n.toFixed(2);
const img = (n) => `images/${n}.jpg`;
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const lerp = (a, b, t) => a + (b - a) * t;
const off = (p) => (p.was ? Math.round((1 - p.price / p.was) * 100) : 0);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const isWide = () => innerWidth > 1080;
const html = document.documentElement;

/* Smooth inertia scrolling on desktop (native scrolling stays on touch devices) */
const lenis = window.Lenis && finePointer && !reduceMotion ? new window.Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true }) : null;
if (lenis) { lenis.stop(); (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now()); }
function setLock(on) {
  html.classList.toggle("is-locked", on);
  if (lenis) on ? lenis.stop() : lenis.start();
}

/* =====================================================================
   1. Cinematic intro
   ===================================================================== */
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
scrollTo(0, 0);
let introDone = false;
function finishIntro() {
  if (introDone) return;
  introDone = true;
  document.body.classList.remove("is-intro");
  setLock(false);
  removeEventListener("wheel", finishIntro);
  removeEventListener("touchmove", finishIntro);
  removeEventListener("keydown", finishIntro);
}
if (reduceMotion) finishIntro();
else {
  setTimeout(finishIntro, 4200);
  $(".intro__skip").addEventListener("click", finishIntro);
  // trying to scroll or pressing a key skips straight in
  setTimeout(() => {
    addEventListener("wheel", finishIntro, { passive: true });
    addEventListener("touchmove", finishIntro, { passive: true });
    addEventListener("keydown", finishIntro);
  }, 600);
}

/* =====================================================================
   2. Static renders: ticker, footer, reviews, filters
   ===================================================================== */
const allSubs = CATEGORIES.flatMap((c) => c.subs.map((s) => ({ s, c })));
$(".ticker__track").innerHTML = [...allSubs, ...allSubs]
  .map(({ s, c }) => `<a href="#shop" data-go="${c.id}" data-sub="${s}" tabindex="-1">${s}</a><i aria-hidden="true">✦</i>`).join("");

$(".footer__cols").innerHTML =
  CATEGORIES.map((c) => `<div><h4>${c.short}</h4>${c.subs.slice(0, 4).map((s) => `<a href="#shop" data-go="${c.id}" data-sub="${s}">${s}</a>`).join("")}</div>`).join("").replace(/<div><h4>Footwear[\s\S]*?<\/div>/, "") +
  `<div><h4>Help</h4><a href="#">Shipping &amp; delivery</a><a href="#">Returns</a><a href="#">Track my order</a><a href="tel:+447532711712">Contact us</a></div>`;

$(".reviews__grid").innerHTML = REVIEWS.map((r) => `
  <figure class="rcard" data-tilt>
    <span class="rcard__mark" aria-hidden="true">“</span>
    <blockquote>${r.text}</blockquote>
    <figcaption><span class="rcard__avatar" aria-hidden="true">${r.name[0]}</span><span><b>${r.name}</b><span>${r.place}</span></span></figcaption>
  </figure>`).join("");

/* =====================================================================
   3. Products: rail + filterable grid
   ===================================================================== */
const heart = `<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
const wished = new Set();
const card = (p, i) => `
  <article class="pcard" style="--i:${i % 4}" data-cursor="View">
    <div class="pcard__media">
      <img src="${img(p.img)}" alt="${p.name}" loading="lazy" decoding="async" draggable="false">
      ${p.tag ? `<span class="chip chip--tag">${p.tag}</span>` : ""}
      ${p.was ? `<span class="chip chip--sale">−${off(p)}%</span>` : ""}
      <button class="pcard__wish${wished.has(p.id) ? " is-on" : ""}" data-wish="${p.id}" aria-label="Save ${p.name}" aria-pressed="${wished.has(p.id)}">${heart}</button>
      <button class="pcard__add" data-add="${p.id}" data-cursor="Add" aria-label="Add ${p.name} to bag"><span>Add to bag</span><b>+</b></button>
    </div>
    <div class="pcard__meta">
      <div><h3 class="pcard__name">${p.name}</h3><p class="pcard__cat">${p.cat}</p></div>
      <p class="pcard__price">${p.was ? `<s>${gbp(p.was)}</s>` : ""}${gbp(p.price)}</p>
    </div>
  </article>`;

$("[data-list='new']").innerHTML = PRODUCTS.filter((p) => p.tag).map(card).join("");

let filter = { dept: "all", sub: null };
function renderFilters() {
  const n = (id) => PRODUCTS.filter((p) => id === "all" || p.dept === id).length;
  $(".filters").innerHTML = [{ id: "all", short: "All" }, ...CATEGORIES].map((c) =>
    `<button class="filter${filter.dept === c.id ? " is-active" : ""}" role="tab" aria-selected="${filter.dept === c.id}" data-filter="${c.id}">${c.short}<span>${n(c.id)}</span></button>`).join("");
}
function renderGrid() {
  let list = PRODUCTS.filter((p) => filter.dept === "all" || p.dept === filter.dept);
  let note = "";
  if (filter.sub) {
    const bySub = list.filter((p) => p.cat === filter.sub);
    if (bySub.length) { list = bySub; note = `Showing ${filter.sub}`; }
    else if (list.length) note = `${filter.sub} is coming soon. Here's the rest of ${CATEGORIES.find((c) => c.id === filter.dept).name}.`;
  }
  $(".shop__note").textContent = note;
  const grid = $("[data-list='all']");
  grid.innerHTML = list.length ? list.map(card).join("") : `
    <div class="empty"><h3>New ${CATEGORIES.find((c) => c.id === filter.dept)?.name || "pieces"} dropping soon</h3>
    <p>Message us and we'll let you know the moment they land.</p>
    <a class="btn btn--dark" href="https://wa.me/447532711712" target="_blank" rel="noopener" data-magnetic>Ask on WhatsApp</a></div>`;
  $$(".pcard", grid).forEach((el) => io.observe(el));
  renderFilters();
}
$(".filters").addEventListener("click", (e) => {
  const b = e.target.closest("[data-filter]"); if (!b) return;
  filter = { dept: b.dataset.filter, sub: null }; renderGrid();
});

/* =====================================================================
   4. Category board (tabs auto-cycle)
   ===================================================================== */
const TAB_MS = 4200;
let tabIndex = 0, tabTimer = null, boardVisible = false;
const tabsEl = $(".tabs");
tabsEl.style.setProperty("--tab-ms", TAB_MS + "ms");
tabsEl.innerHTML = CATEGORIES.map((c, i) => `<button class="tab" role="tab" data-tab="${i}">${c.name}<span class="tab__bar"></span></button>`).join("");
function fanLayout(n) {
  return Array.from({ length: n }, (_, i) => {
    const t = n === 1 ? 0 : i / (n - 1) - 0.5;
    return { x: t * (innerWidth < 760 ? 190 : 300), y: Math.abs(t) * 40, r: t * 26 };
  });
}
function showTab(i) {
  tabIndex = (i + CATEGORIES.length) % CATEGORIES.length;
  const c = CATEGORIES[tabIndex];
  $$(".tab").forEach((t, j) => { t.classList.toggle("is-active", j === tabIndex); t.setAttribute("aria-selected", j === tabIndex); });
  const bar = $(".tab.is-active .tab__bar"); bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = "";
  $(".board__side-title").textContent = c.name;
  $(".board__subs").innerHTML = c.subs.map((s, k) => `<li><a href="#shop" style="--i:${k}" data-go="${c.id}" data-sub="${s}">${s}</a></li>`).join("");
  $(".board__count").textContent = c.count || "";
  $(".board__go").dataset.go = c.id;
  const items = c.imgs ? c.imgs.map((n) => `<img src="${img(n)}" alt="" loading="lazy" decoding="async" draggable="false">`) : c.tiles;
  const pos = fanLayout(items.length);
  $(".fan").innerHTML = items.map((h, k) => `<div class="fan__card${c.imgs ? "" : " fan__card--tile"}" style="--i:${k};--x:${pos[k].x}px;--y:${pos[k].y}px;--r:${pos[k].r}deg">${h}</div>`).join("");
}
function startTabs() { clearInterval(tabTimer); if (!reduceMotion) tabTimer = setInterval(() => boardVisible && showTab(tabIndex + 1), TAB_MS); }
tabsEl.addEventListener("click", (e) => { const t = e.target.closest("[data-tab]"); if (t) { showTab(+t.dataset.tab); startTabs(); } });
$(".board").addEventListener("mouseenter", () => { clearInterval(tabTimer); tabsEl.classList.add("is-paused"); });
$(".board").addEventListener("mouseleave", () => { tabsEl.classList.remove("is-paused"); showTab(tabIndex); startTabs(); });
showTab(0); startTabs();

/* =====================================================================
   5. Sidebar menu (circle wipe) + page transition
   ===================================================================== */
const menu = $("#menu"), menuBtn = $(".menu-btn"), ptx = $(".ptx");
let menuOpen = false, activeDept = 0, closeTimer;

$(".menu__rows").innerHTML = CATEGORIES.map((c, i) => `
  <li class="mrow" data-i="${i}">
    <div class="m-mask"><div class="m-rise" style="--d:${(0.36 + i * 0.07).toFixed(2)}s">
      <button class="mrow__btn" aria-expanded="false">
        <span class="mrow__num">0${i + 1}</span>
        <span class="mrow__label">${c.name.replace("& ", "&amp; ")}</span>
        <span class="mrow__count">${c.count || c.subs.length + " collections"}</span>
        <span class="mrow__arrow" aria-hidden="true">→</span>
      </button>
    </div></div>
    <div class="mrow__subs"><div>${c.subs.map((s) => `<a href="#shop" data-go="${c.id}" data-sub="${s}">${s}</a>`).join("")}<a href="#shop" data-go="${c.id}">Shop all ${c.short} →</a></div></div>
    <span class="m-line" style="--d:${(0.4 + i * 0.07).toFixed(2)}s"></span>
  </li>`).join("");

function setDept(i) {
  activeDept = i;
  const c = CATEGORIES[i];
  $$(".mrow").forEach((r, j) => r.classList.toggle("is-active", j === i));
  const fig = $(".menu__img");
  if (c.imgs) { fig.classList.remove("is-tile"); fig.innerHTML = `<img src="${img(c.imgs[0])}" alt="">`; }
  else { fig.classList.add("is-tile"); fig.dataset.tile = c.tiles[0]; fig.innerHTML = ""; }
  $(".menu__panel-title").textContent = c.name;
  $(".menu__subs").innerHTML = c.subs.map((s, k) => `<li><a href="#shop" style="--i:${k}" data-go="${c.id}" data-sub="${s}">${s}</a></li>`).join("");
}
function openMenu(fromEl = menuBtn) {
  const r = fromEl.getBoundingClientRect();
  menu.style.setProperty("--ox", r.left + r.width / 2 + "px");
  menu.style.setProperty("--oy", r.top + r.height / 2 + "px");
  clearTimeout(closeTimer);
  menu.inert = false; menu.setAttribute("aria-hidden", "false"); menu.dataset.open = "true"; menu.dataset.picking = "false";
  menuBtn.setAttribute("aria-expanded", "true");
  setLock(true); menuOpen = true;
  if (isWide()) setDept(activeDept);
  setTimeout(() => $(".menu__close").focus({ preventScroll: true }), 400);
}
function closeMenu(instant = false) {
  if (!menuOpen) return;
  menuOpen = false;
  if (instant) menu.style.transition = "none";
  menu.dataset.open = "false"; menu.setAttribute("aria-hidden", "true"); menuBtn.setAttribute("aria-expanded", "false");
  $$(".mrow").forEach((r) => r.classList.remove("is-open", "is-picked"));
  if (introDone && !$(".bag").classList.contains("is-open")) setLock(false);
  closeTimer = setTimeout(() => { menu.inert = true; menu.style.transition = ""; }, instant ? 30 : 600);
}
menuBtn.addEventListener("click", () => (menuOpen ? closeMenu() : openMenu()));
$$("[data-open-menu]").forEach((b) => b.addEventListener("click", () => openMenu(b)));
$("[data-close-menu]").addEventListener("click", () => closeMenu());

$(".menu__rows").addEventListener("pointerover", (e) => { const r = e.target.closest(".mrow"); if (r && isWide()) setDept(+r.dataset.i); });
$(".menu__rows").addEventListener("focusin", (e) => { const r = e.target.closest(".mrow"); if (r && isWide()) setDept(+r.dataset.i); });
$(".menu__rows").addEventListener("click", (e) => {
  const btn = e.target.closest(".mrow__btn"); if (!btn) return;
  const row = btn.closest(".mrow"), c = CATEGORIES[+row.dataset.i];
  if (isWide()) return go(c.id, null, row);
  const open = !row.classList.contains("is-open");
  $$(".mrow").forEach((r) => { r.classList.remove("is-open"); $(".mrow__btn", r).setAttribute("aria-expanded", "false"); });
  row.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", open);
});

const later = (fn, ms) => setTimeout(fn, ms);
let ptxBusy = false;
/** Instant scroll (ignores CSS smooth scrolling) — used behind the transition panel. */
function jumpTo(sel) {
  const y = $(sel).getBoundingClientRect().top + scrollY - 70;
  if (lenis) { lenis.start(); lenis.scrollTo(y, { immediate: true, force: true }); return; }
  html.style.scrollBehavior = "auto";
  scrollTo(0, y);
  requestAnimationFrame(() => (html.style.scrollBehavior = ""));
}
// in-page anchor links glide with Lenis
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || !lenis || a.dataset.go !== undefined || a.closest("[data-go]")) return;
  const t = a.getAttribute("href") === "#top" ? 0 : $(a.getAttribute("href"));
  if (t === null) return;
  e.preventDefault(); lenis.scrollTo(t, { offset: -70, duration: 1.4 });
});
/** Cinematic jump to the shop, filtered to a department / sub-category. */
function go(deptId, sub, row) {
  if (ptxBusy) return;
  const c = CATEGORIES.find((x) => x.id === deptId);
  const apply = () => { filter = { dept: deptId, sub }; renderGrid(); jumpTo("#shop"); };
  if (reduceMotion) { closeMenu(true); apply(); return; }
  ptxBusy = true;
  if (menuOpen) {
    menu.dataset.picking = "true";
    (row || $(`.mrow[data-i="${CATEGORIES.indexOf(c)}"]`))?.classList.add("is-picked");
  }
  $(".ptx__title").textContent = sub || c.name;
  later(() => (ptx.dataset.phase = "cover"), menuOpen ? 260 : 0);
  later(() => { closeMenu(true); apply(); ptx.dataset.phase = "hold"; }, menuOpen ? 1000 : 750);
  later(() => (ptx.dataset.phase = "reveal"), menuOpen ? 1650 : 1400);
  later(() => { ptx.dataset.phase = "idle"; ptxBusy = false; }, menuOpen ? 2500 : 2250);
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-go]"); if (!a) return;
  e.preventDefault(); go(a.dataset.go, a.dataset.sub || null);
});
$("[data-menu-search]").addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  stopDemo(); qInput.value = e.target.value; runSearch(qInput.value.trim()); closeMenu(true);
  jumpTo("#search");
});

/* =====================================================================
   6. Search (self-typing demo + live results)
   ===================================================================== */
const qInput = $("#q"), box = $(".search__box"), caret = $(".caret");
const STOP = new Set(["a", "an", "the", "for", "of", "to", "and", "with", "my", "in", "on"]);
const INDEX = (() => {
  const cats = CATEGORIES.flatMap((c) => c.subs.map((s) => ({ kind: "cat", name: s, dept: c.id, cat: c.name, img: c.imgs ? c.imgs[0] : null, tags: `${s} ${c.name}` })));
  cats.find((c) => c.name === "Fascinators & Hats").tags += " fascinator fascinators hat hats wedding occasion races gold yellow pillbox";
  cats.find((c) => c.name === "Feathers & Trimmings").tags += " feather feathers hat making";
  return [...PRODUCTS.map((p) => ({ ...p, kind: "product" })), ...cats];
})();
function runSearch(q) {
  const words = q.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w && !STOP.has(w));
  const hint = $(".search__hint"), list = $(".search__results");
  if (!words.length) { hint.textContent = ""; list.innerHTML = ""; return; }
  const scored = INDEX.map((it) => {
    const hay = `${it.name} ${it.cat} ${it.tags}`.toLowerCase();
    return { it, score: words.reduce((s, w) => s + (hay.includes(w) ? (w.length > 3 ? 2 : 1) : 0), 0) + (it.kind === "cat" ? 0.5 : 0) };
  }).filter((r) => r.score >= 2).sort((a, b) => b.score - a.score).slice(0, 4);
  hint.innerHTML = scored.length ? `Find <b>“${q.replace(/</g, "&lt;")}”</b>` : `No exact match. Try <b>fascinator</b>, <b>feathers</b> or <b>closure</b>.`;
  list.innerHTML = scored.map(({ it }, i) => `
    <li><a class="result" href="#shop" style="--i:${i}" data-go="${it.dept}" ${it.kind === "cat" ? `data-sub="${it.name}"` : ""}>
      <span class="result__img">${it.img ? `<img src="${img(it.img)}" alt="">` : ""}</span>
      <span><span class="result__name">${it.name}</span><br><span class="result__cat">${it.kind === "cat" ? "Collection · " + it.cat : it.cat}</span></span>
      <span class="result__price">${it.kind === "product" ? gbp(it.price) : "Shop →"}</span>
    </a></li>`).join("");
}
const ctx = document.createElement("canvas").getContext("2d");
function placeCaret() { const cs = getComputedStyle(qInput); ctx.font = `${cs.fontSize} ${cs.fontFamily}`; caret.style.left = qInput.offsetLeft + ctx.measureText(qInput.value).width + 2 + "px"; }
let demoOn = false, demoStop = false, searchVisible = false;
new IntersectionObserver(([en]) => (searchVisible = en.isIntersecting)).observe(box);
const whenVisible = async () => { while (!searchVisible && !demoStop) await wait(400); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function typingDemo() {
  if (demoOn || demoStop || reduceMotion) return;
  demoOn = true; box.classList.add("is-auto");
  for (let k = 0; !demoStop; k = (k + 1) % SEARCH_DEMO.length) {
    const text = SEARCH_DEMO[k];
    await whenVisible();
    for (let i = 1; i <= text.length && !demoStop; i++) { qInput.value = text.slice(0, i); placeCaret(); if (i % 3 === 0 || i === text.length) runSearch(qInput.value); await wait(55 + Math.random() * 60); }
    await wait(2600);
    for (let i = text.length; i >= 0 && !demoStop; i--) { qInput.value = text.slice(0, i); placeCaret(); await wait(18); }
    if (!demoStop) { runSearch(""); await wait(400); }
  }
  box.classList.remove("is-auto"); demoOn = false;
}
function stopDemo() { demoStop = true; box.classList.remove("is-auto"); }
qInput.addEventListener("focus", () => { if (!demoStop) { stopDemo(); qInput.value = ""; runSearch(""); } });
qInput.addEventListener("input", () => runSearch(qInput.value.trim()));

/* =====================================================================
   7. Bag + wishlist
   ===================================================================== */
const KEY = "exoc-bag";
let bag = [];
try { bag = JSON.parse(localStorage.getItem(KEY)) || []; } catch { bag = []; }
bag = bag.filter((l) => PRODUCTS.some((p) => p.id === l.id));
const findP = (id) => PRODUCTS.find((p) => p.id === id);
const bagEl = $(".bag"), overlay = $(".overlay");
function renderBag() {
  const count = bag.reduce((n, l) => n + l.qty, 0);
  $(".bag-count").textContent = count;
  $(".bag__n").textContent = count ? `(${count})` : "";
  $(".bag__items").innerHTML = bag.length ? bag.map((l) => { const p = findP(l.id); return `
    <li class="line"><img src="${img(p.img)}" alt="">
      <div><p class="line__name">${p.name}</p><div class="qty"><button data-dec="${p.id}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-inc="${p.id}" aria-label="Increase">+</button></div></div>
      <div class="line__right"><span>${gbp(p.price * l.qty)}</span><button class="line__remove" data-remove="${p.id}">Remove</button></div></li>`; }).join("")
    : `<li class="bag__empty"><b>Empty</b>Your bag is waiting for something exotic.</li>`;
  $(".subtotal").textContent = gbp(bag.reduce((s, l) => s + findP(l.id).price * l.qty, 0));
  try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch {}
}
function toast(msg) { const t = $(".toast"); t.textContent = msg; t.classList.add("is-visible"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("is-visible"), 2400); }
function openBag() { overlay.hidden = false; requestAnimationFrame(() => overlay.classList.add("is-visible")); bagEl.classList.add("is-open"); bagEl.inert = false; bagEl.setAttribute("aria-hidden", "false"); setLock(true); }
function closeBag() { overlay.classList.remove("is-visible"); bagEl.classList.remove("is-open"); bagEl.inert = true; bagEl.setAttribute("aria-hidden", "true"); if (introDone && !menuOpen) setLock(false); setTimeout(() => (overlay.hidden = true), 400); }
$(".bag-btn").addEventListener("click", openBag);
$("[data-close-bag]").addEventListener("click", closeBag);
overlay.addEventListener("click", closeBag);
addEventListener("keydown", (e) => { if (e.key === "Escape") { closeBag(); closeMenu(); } });

document.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  const d = b.dataset;
  if (d.add) {
    const l = bag.find((x) => x.id === d.add); l ? l.qty++ : bag.push({ id: d.add, qty: 1 });
    renderBag(); toast(`${findP(d.add).name} added to bag`);
    const c = $(".bag-count"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); setTimeout(() => c.classList.remove("bump"), 350);
  }
  if (d.wish) {
    const on = !wished.has(d.wish); on ? wished.add(d.wish) : wished.delete(d.wish);
    $$(`[data-wish="${d.wish}"]`).forEach((w) => { w.classList.toggle("is-on", on); w.setAttribute("aria-pressed", on); });
    toast(on ? "Saved to your wishlist" : "Removed from your wishlist");
  }
  if (d.inc) { findLine(d.inc).qty++; renderBag(); }
  if (d.dec) { const l = findLine(d.dec); if (--l.qty <= 0) bag = bag.filter((x) => x !== l); renderBag(); }
  if (d.remove) { bag = bag.filter((x) => x.id !== d.remove); renderBag(); }
  if (d.rail) $(".rail").scrollBy({ left: +d.rail * 360, behavior: "smooth" });
});
const findLine = (id) => bag.find((x) => x.id === id);

$(".news").addEventListener("submit", (e) => {
  e.preventDefault();
  const v = $("#news-email").value.trim(), ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), m = $(".news__msg");
  m.classList.toggle("is-error", !ok);
  m.textContent = ok ? "You're on the list. Welcome to Exoc." : "Please enter a valid email address.";
  if (ok) $("#news-email").value = "";
});

/* =====================================================================
   8. Mouse: global parallax, cursor, magnetic, tilt, drag rail
   ===================================================================== */
const mouse = { x: innerWidth / 2, y: innerHeight / 2, nx: 0, ny: 0, sx: 0, sy: 0 };
addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  mouse.x = e.clientX; mouse.y = e.clientY;
  mouse.nx = (e.clientX / innerWidth) * 2 - 1; mouse.ny = (e.clientY / innerHeight) * 2 - 1;
}, { passive: true });

// custom cursor
const cursor = $(".cursor"), dot = $(".cursor-dot"), cLabel = $(".cursor__label");
const ring = { x: mouse.x, y: mouse.y };
const hasCursor = finePointer && !reduceMotion;
if (hasCursor) {
  document.body.classList.add("has-cursor");
  addEventListener("pointerover", (e) => {
    const t = e.target;
    const lab = t.closest("[data-cursor]");
    const link = t.closest("a, button, [data-magnetic], .filter, .tab");
    const label = link && !link.closest("[data-cursor='Add']") && lab && lab.contains(link) && link !== lab ? null : lab?.dataset.cursor;
    cursor.classList.toggle("is-label", !!label && !(link && link.closest(".pcard__wish")));
    cLabel.textContent = label || "";
    cursor.classList.toggle("is-link", !!link && !label);
    cursor.classList.toggle("is-light", !!t.closest(".menu, .promise, .footer, .search, .ticker, .giant, .tab.is-active"));
  });
  addEventListener("pointerdown", () => cursor.classList.add("is-down"));
  addEventListener("pointerup", () => cursor.classList.remove("is-down"));
  document.addEventListener("pointerleave", () => cursor.classList.add("is-hidden"));
  document.addEventListener("pointerenter", () => cursor.classList.remove("is-hidden"));
}

// magnetic buttons
let magnet = null;
addEventListener("pointermove", (e) => {
  if (!finePointer || reduceMotion) return;
  const m = e.target.closest?.("[data-magnetic]");
  if (magnet && magnet !== m) { magnet.style.transform = ""; magnet = null; }
  if (!m) return;
  magnet = m;
  const r = m.getBoundingClientRect();
  const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
  m.style.transform = `translate(${dx * 0.25}px, ${dy * 0.3}px)`;
}, { passive: true });

// tilt (cards, reviews, hero arch, board)
addEventListener("pointermove", (e) => {
  if (!finePointer || reduceMotion) return;
  const t = e.target.closest?.(".pcard, .rcard, [data-tilt]");
  $$(".is-tilting").forEach((el) => { if (el !== t) { el.classList.remove("is-tilting"); el.style.removeProperty("--tx"); el.style.removeProperty("--ty"); } });
  if (t) {
    const r = t.getBoundingClientRect();
    t.classList.add("is-tilting");
    t.style.setProperty("--tx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    t.style.setProperty("--ty", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  }
  if (boardVisible) {
    const b = boardEl.getBoundingClientRect();
    if (e.clientY > b.top - 100 && e.clientY < b.bottom + 100) {
      boardMouse.nx = Math.max(-1, Math.min(1, ((e.clientX - b.left) / b.width) * 2 - 1));
      boardMouse.ny = Math.max(-1, Math.min(1, ((e.clientY - b.top) / b.height) * 2 - 1));
    }
  }
}, { passive: true });

// drag-to-scroll rail with inertia
(() => {
  const rail = $(".rail");
  let down = false, moved = false, startX = 0, startL = 0, v = 0, lastX = 0, raf;
  rail.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || e.target.closest("button")) return;
    down = true; moved = false; startX = lastX = e.clientX; startL = rail.scrollLeft; v = 0; cancelAnimationFrame(raf);
  });
  addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 4) { moved = true; rail.classList.add("is-drag"); }
    rail.scrollLeft = startL - dx; v = e.clientX - lastX; lastX = e.clientX;
  });
  addEventListener("pointerup", () => {
    if (!down) return; down = false; rail.classList.remove("is-drag");
    const glide = () => { if (Math.abs(v) < 0.3) return; rail.scrollLeft -= v; v *= 0.93; raf = requestAnimationFrame(glide); };
    glide();
  });
  rail.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
})();

// footer spotlight
const fmark = $(".footer__mark");
addEventListener("pointermove", (e) => {
  if (scrollY + innerHeight < document.documentElement.scrollHeight - 1600) return;
  const r = fmark.getBoundingClientRect();
  if (e.clientY < r.top - 300) return;
  $(".footer").style.setProperty("--fx", e.clientX - r.left + "px");
  $(".footer").style.setProperty("--fy", e.clientY - r.top + "px");
}, { passive: true });

/* =====================================================================
   9. Scroll engine — measures once, then each frame only writes
      transforms/opacity directly (no layout reads, no CSS transitions)
   ===================================================================== */
const sky = $(".sky"), skyCopy = $(".sky__copy"), boardEl = $(".board"), fan = $(".fan");
const giant = $(".giant"), lines = $(".giant__lines"), header = $(".header"), menuEl = $("#menu");
const E = {
  script: $(".script"), tilt: $(".script__tilt"), glass: $(".script__glass"), solid: $(".script__svg"),
  par: $(".sky__parallax"), far: $(".clouds--far"), near: $(".clouds--near"),
  model: $(".sky__model"), modelImg: $(".sky__model img"), cue: $(".scroll-cue"), sub: $(".script__sub"),
  mark: $(".wordmark"),
};
const gLines = $$(".giant__line"), gDir = [1, -1, 1];
const boardMouse = { nx: 0, ny: 0, sx: 0, sy: 0 };
let M = {}, dirty = true, lastY = -1, lastYs = -1, prevY = scrollY, hideMark = null, headerHidden = false;
const docTop = (el) => { let t = 0; for (; el; el = el.offsetParent) t += el.offsetTop; return t; };
function measure() {
  M = {
    vh: innerHeight, vw: innerWidth, mobile: innerWidth <= 760,
    skyTop: docTop(sky), skyH: sky.offsetHeight,
    boardTop: docTop(boardEl), boardH: boardEl.offsetHeight,
    giantTop: docTop(giant), giantH: giant.offsetHeight, linesH: lines.offsetHeight,
  };
  // where the glass wordmark starts (centre of the hero) and where it lands (the header logo)
  const sw = E.script.offsetWidth, sh = E.script.offsetHeight, svgH = sw * 0.42;
  const topFrac = M.mobile ? 0.44 : 0.5;
  M.svgCY = topFrac * M.vh - sh / 2 + svgH / 2;
  const wmSvg = E.mark.querySelector("svg"), wmW = wmSvg.getBoundingClientRect().width || (M.mobile ? 92 : 118);
  M.markCY = E.mark.offsetTop + (wmW * 0.42) / 2;
  M.markScale = wmW / sw;
  dirty = true;
}
const f = (n, d = 2) => n.toFixed(d);

function render(y, ys, mx, my) {
  const { vh, vw, mobile } = M;
  // ys = eased scroll position used by the pinned scenes, so motion stays fluid even at 30fps
  // ---- hero ----
  if (y < M.skyTop + M.skyH + vh) {
    const p = hp;
    // spin (s) runs over the first half of the pinned hero; the headline (c) lands right after
    const s = reduceMotion ? 1 : clamp01(p / 0.5), b = s, c = reduceMotion ? 1 : clamp01((p - 0.42) / 0.38);
    const k = s < 0.5 ? 2 * s * s : 1 - Math.pow(-2 * s + 2, 2) / 2;          // ease in-out
    const ty = (M.markCY - M.svgCY) * k, sc = 1 + (M.markScale - 1) * k;
    E.script.style.transform = `translate(-50%, -50%) translate3d(0, ${f(ty, 1)}px, 0) scale(${f(sc, 4)})`;
    E.tilt.style.transform = `perspective(1100px) rotateY(${f(k * 360 + mx * 13 * (1 - s))}deg) rotateX(${f(-my * 9 * (1 - s) + Math.sin(k * Math.PI) * 14)}deg)`;
    // glass turns into the glossy logo during the second half of the turn, so it lands crisp
    const gloss = clamp01((s - 0.4) / 0.4);
    E.solid.style.opacity = f(gloss, 3);
    E.glass.style.opacity = f(1 - gloss, 3);
    E.glass.style.visibility = gloss >= 1 ? "hidden" : "";
    E.sub.style.opacity = f(clamp01(1 - s * 4), 3);
    // seamless handoff: the spinning logo and the header logo cross-fade in the same spot
    const hand = clamp01((s - 0.9) / 0.1);
    E.script.style.opacity = f(1 - hand, 3);
    E.mark.style.opacity = f(hand, 3);
    E.mark.style.pointerEvents = hand > 0.5 ? "" : "none";
    E.par.style.transform = `translate3d(0, ${f(-b * 0.1 * vh, 1)}px, 0) scale(${f(1 + b * 0.12, 4)})`;
    E.far.style.transform = `translate3d(${f(-mx * 18)}px, ${f(-my * 12)}px, 0)`;
    E.near.style.transform = `translate3d(${f(-mx * 46)}px, ${f(-my * 26)}px, 0)`;
    skyCopy.style.opacity = f(c, 3);
    skyCopy.style.transform = mobile ? `translate3d(0, ${f((1 - c) * 0.06 * vh, 1)}px, 0)` : `translate3d(0, calc(-45% + ${f((1 - c) * 0.08 * vh, 1)}px), 0)`;
    skyCopy.classList.toggle("is-live", c > 0.5);
    E.model.style.transform = mobile
      ? `translateX(50%) translate3d(0, ${f((1 - b) * 115 + c * 30)}%, 0) scale(${f(1 - c * 0.1, 4)})`
      : `translate3d(0, ${f((1 - b) * 115)}%, 0) rotate(${f((1 - b) * 6)}deg)`;
    E.modelImg.style.transform = `scale(${f(1.15 - c * 0.1, 4)})`;
    E.cue.style.opacity = f(clamp01(1 - b * 3), 3);
    if (finePointer) { sky.style.setProperty("--mx", f(mx, 3)); sky.style.setProperty("--my", f(my, 3)); }
  } else if (E.mark.style.opacity !== "1") { E.mark.style.opacity = "1"; E.mark.style.pointerEvents = ""; }

  // ---- category board ----
  const bTop = M.boardTop - ys;
  boardVisible = bTop < vh && bTop + M.boardH > 0;
  if (boardVisible || dirty) {
    const e = reduceMotion ? 1 : clamp01((vh - bTop) / (vh * 0.7));
    boardEl.style.transform = `perspective(1400px) rotateX(${f((1 - e) * 30 + boardMouse.sy * 3)}deg) rotateY(${f(boardMouse.sx * 4)}deg) translate3d(0, ${f((1 - e) * 60, 1)}px, 0) scale(${f(0.84 + e * 0.16, 4)})`;
    boardEl.style.opacity = f(0.2 + e * 0.8, 3);
    fan.style.transform = `translate3d(${f(boardMouse.sx * 14)}px, ${f(boardMouse.sy * 10)}px, 0)`;
  }

  // ---- giant type ----
  const gTop = M.giantTop - ys;
  if ((gTop < vh && gTop + M.giantH > 0) || dirty) {
    const g = reduceMotion ? 0.5 : clamp01(-gTop / Math.max(1, M.giantH - vh));
    const start = vh * 0.55, end = -(M.linesH - vh * 0.45);
    lines.style.transform = reduceMotion ? "none" : `translate3d(0, ${f(start + (end - start) * g, 1)}px, 0)`;
    gLines.forEach((el, i) => { el.style.transform = `translate3d(${f(((mx * 3 + (g - 0.5) * 10) * gDir[i] * vw) / 100, 1)}px, 0, 0)`; });
  }

  // ---- header: hide while scrolling down, show on the way up ----
  let hide = headerHidden;
  if (menuOpen || y < vh * 2.6) hide = false;
  else if (y > prevY + 2) hide = true;
  else if (y < prevY - 2) hide = false;
  if (hide !== headerHidden) { headerHidden = hide; header.classList.toggle("is-hidden", hide); }
  prevY = y;
}

let ys = scrollY, hp = 0, lastHp = -1, lastT = performance.now();
function frame(now) {
  const y = scrollY;
  const dt = Math.min(64, now - lastT); lastT = now;
  // ease toward the real scroll position (touch only; Lenis already smooths desktop)
  if (lenis || reduceMotion || Math.abs(y - ys) > (M.vh || 800) * 1.5) ys = y;
  else { ys += (y - ys) * (1 - Math.pow(1 - 0.24, dt / 16.67)); if (Math.abs(y - ys) < 0.3) ys = y; }
  // hero timeline plays at its own pace: it eases toward the scroll position but never moves
  // faster than one full timeline per 1.6s, so a quick flick still shows the whole spin
  if (M.skyH) {
    const target = clamp01((y - M.skyTop) / Math.max(1, M.skyH - M.vh));
    const offscreen = y > M.skyTop + M.skyH + M.vh;
    if (reduceMotion || offscreen || dirty && hp === 0 && target === 1) hp = target;
    else {
      const ease = (target - hp) * (1 - Math.pow(1 - 0.14, dt / 16.67));
      const cap = dt / 1600;
      hp += Math.max(-cap, Math.min(cap, ease));
      if (Math.abs(target - hp) < 0.0006) hp = target;
    }
  }
  let moved = false;
  if (finePointer && !reduceMotion) {
    const nx = lerp(mouse.sx, mouse.nx, 0.08), ny = lerp(mouse.sy, mouse.ny, 0.08);
    if (Math.abs(nx - mouse.sx) > 0.0004 || Math.abs(ny - mouse.sy) > 0.0004) { mouse.sx = nx; mouse.sy = ny; moved = true; }
    const bx = lerp(boardMouse.sx, boardMouse.nx, 0.1), by = lerp(boardMouse.sy, boardMouse.ny, 0.1);
    if (Math.abs(bx - boardMouse.sx) > 0.0004 || Math.abs(by - boardMouse.sy) > 0.0004) { boardMouse.sx = bx; boardMouse.sy = by; moved = true; }
    if (moved && menuOpen) { menuEl.style.setProperty("--mx", f(mouse.sx, 3)); menuEl.style.setProperty("--my", f(mouse.sy, 3)); }
  }
  if (dirty || moved || y !== lastY || ys !== lastYs || hp !== lastHp) { render(y, ys, mouse.sx, mouse.sy); lastY = y; lastYs = ys; lastHp = hp; dirty = false; }
  if (hasCursor) {
    ring.x = lerp(ring.x, mouse.x, 0.18); ring.y = lerp(ring.y, mouse.y, 0.18);
    cursor.style.translate = `${f(ring.x, 1)}px ${f(ring.y, 1)}px`;
    dot.style.translate = `${mouse.x}px ${mouse.y}px`;
  }
  requestAnimationFrame(frame);
}
E.mark.style.transition = "none";
measure();
new ResizeObserver(() => measure()).observe(document.body);
addEventListener("resize", () => { measure(); showTab(tabIndex); });
addEventListener("load", measure);
if (document.fonts) document.fonts.ready.then(measure);
requestAnimationFrame(frame);

/* Reveal on enter + start search demo */
const io = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (!en.isIntersecting) return;
  en.target.classList.add("is-in");
  if (en.target === box) typingDemo();
  io.unobserve(en.target);
}), { threshold: 0.15 });
$$(".reveal, .pcard").forEach((el) => io.observe(el));

/* Init */
$("#year").textContent = new Date().getFullYear();
renderGrid(); renderBag();
