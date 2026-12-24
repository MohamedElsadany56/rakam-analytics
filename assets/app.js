/* Rakam Analytics | رقم — Behavior & Animations (Vanilla JS, no external libraries) */

const CONFIG = { whatsapp: '201030617425' };
/* Keys match the data-wa="..." value on each link; an empty data-wa uses "general" */
const WA_TEXT = {
  general: {
    ar: 'أهلاً رقم، عندي بيزنس وعايز أعرف أبدأ إزاي في تحليل بياناتي.',
    en: 'Hello Rakam, I have a business and I would like to start analyzing my data.'
  },
  cafe: {
    ar: 'أهلاً رقم، عندي كافيه أو مطعم وعايز أعرف أنهي أصناف بتكسّب أكتر وإمتى بيبقى فيه زحمة.',
    en: 'Hello Rakam, I have a café or restaurant and I want to know which items earn the most and when we are busiest.'
  },
  store: {
    ar: 'أهلاً رقم، عندي متجر أونلاين وعايز أعرف أنهي منتجات تستاهل ريستوك وأنهي عملاء بيرجعوا.',
    en: 'Hello Rakam, I have an online store and I want to know which products to restock and which customers come back.'
  },
  pharmacy: {
    ar: 'أهلاً رقم، عندي صيدلية أو محل وعايز أعرف إيه اللي واقف على الرف وإيه اللي بيخلص بسرعة.',
    en: 'Hello Rakam, I have a pharmacy or shop and I want to know what sits on the shelf and what runs out too often.'
  },
  clinic: {
    ar: 'أهلاً رقم، عندي عيادة وعايز أفهم الحجوزات والغياب وأوقات الذروة.',
    en: 'Hello Rakam, I have a clinic and I want to understand my bookings, no-shows and peak hours.'
  }
};
const TITLES = {
  ar: 'Rakam Analytics | رقم — تحليل بيانات للبيزنس',
  en: 'Rakam Analytics | رقم — Data analytics for business'
};

/* Average completion over a week (rough estimate, adjust based on your experience) */
const WEEK = [8, 28, 50, 68, 84, 95, 100];
const MILES = {
  1: { ar: 'استلام الداتا', en: 'Data received' },
  3: { ar: 'تنضيف وتحليل',  en: 'Cleaning & analysis' },
  5: { ar: 'اللوحة',        en: 'Dashboard' },
  7: { ar: 'التسليم',       en: 'Handover' }
};
const HERO_LINE = [34, 40, 37, 52, 48, 64, 58, 72, 68, 84, 80, 92];
const HERO_DONUT = [48, 32, 20];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;
let lang = root.lang === 'en' ? 'en' : 'ar';

/* ========== Language ========== */
function applyLang(l) {
  lang = l;
  root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr';
  $$('[data-en]').forEach(el => {
    if (el.dataset.ar === undefined) el.dataset.ar = el.textContent;
    el.textContent = l === 'en' ? el.dataset.en : el.dataset.ar;
  });
  $$('img[data-alt-en]').forEach(img => {
    if (img.dataset.altAr === undefined) img.dataset.altAr = img.alt;
    img.alt = l === 'en' ? img.dataset.altEn : img.dataset.altAr;
  });
  $$('[data-label-en]').forEach(b => {
    if (b.dataset.labelAr === undefined) b.dataset.labelAr = b.getAttribute('aria-label');
    b.setAttribute('aria-label', l === 'en' ? b.dataset.labelEn : b.dataset.labelAr);
  });
  $('#lang').textContent = l === 'ar' ? 'EN' : 'ع';
  $('#lang').setAttribute('aria-label', l === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
  $('#lbPrev').textContent = l === 'ar' ? '›' : '‹';
  $('#lbNext').textContent = l === 'ar' ? '‹' : '›';
  $$('[data-wa]').forEach(a => { a.href = 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent((WA_TEXT[a.dataset.wa] || WA_TEXT.general)[l]); });
  document.title = TITLES[l];
  buildWeek();
}
$('#lang').addEventListener('click', () => {
  applyLang(lang === 'ar' ? 'en' : 'ar');
  /* Save only an explicit choice; otherwise each visit follows the browser language */
  try { localStorage.setItem('rk-lang-choice', lang); } catch (e) {}
});

/* ========== Light & Dark Theme ========== */
function setTheme(t, save) {
  root.setAttribute('data-theme', t);
  if (save) { try { localStorage.setItem('rk-theme', t); } catch (e) {} }
}
$('#theme').addEventListener('click', () => setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true));
if (window.matchMedia) {
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    let saved = null; try { saved = localStorage.getItem('rk-theme'); } catch (x) {}
    if (!saved) setTheme(e.matches ? 'dark' : 'light', false);
  });
}

/* ========== Navigation Menu ========== */
const burger = $('#burger'), menu = $('#menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
});
$$('#menu a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false');
}));

/* ========== Charts ========== */
function smooth(p) {
  let d = 'M' + p[0][0] + ',' + p[0][1];
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ' C' + c1[0].toFixed(1) + ',' + c1[1].toFixed(1) + ' ' + c2[0].toFixed(1) + ',' + c2[1].toFixed(1) + ' ' + p2[0].toFixed(1) + ',' + p2[1].toFixed(1);
  }
  return d;
}

function buildHeroLine() {
  const svg = $('#heroLine'), W = 320, H = 120, n = HERO_LINE.length;
  const pts = HERO_LINE.map((v, i) => [i * W / (n - 1), H - 8 - v / 100 * (H - 16)]);
  const d = smooth(pts);
  $('.ln', svg).setAttribute('d', d);
  $('.area', svg).setAttribute('d', d + ' L' + W + ',' + H + ' L0,' + H + ' Z');
}

const NS = 'http://www.w3.org/2000/svg';
function buildDonut(g, vals) {
  const C = 2 * Math.PI * 52, tot = vals.reduce((a, b) => a + b, 0);
  let cum = 0; g.textContent = '';
  vals.forEach((v, i) => {
    const len = v / tot * C;
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('class', 'seg'); c.setAttribute('cx', 70); c.setAttribute('cy', 70); c.setAttribute('r', 52);
    c.style.stroke = 'var(--c' + (i + 1) + ')';
    c.style.strokeDashoffset = -cum;
    c.style.setProperty('--len', Math.max(len - 3, 1));
    c.style.transitionDelay = (i * 140) + 'ms';
    cum += len; g.appendChild(c);
  });
}

function buildWeek() {
  const svg = $('#week');
  const L = 46, R = 536, T = 46, B = 250, n = WEEK.length;
  const X = i => L + i / (n - 1) * (R - L), Y = v => B - v / 100 * (B - T);
  const pts = WEEK.map((v, i) => [X(i), Y(v)]);
  const d = smooth(pts);
  let s = '<defs><linearGradient id="gWeek" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--brand)" stop-opacity=".34"/><stop offset="1" stop-color="var(--brand)" stop-opacity="0"/></linearGradient></defs>';
  [0, 25, 50, 75, 100].forEach(v => {
    s += '<line class="gl" x1="' + L + '" x2="' + R + '" y1="' + Y(v) + '" y2="' + Y(v) + '"/>';
    s += '<text class="ax" x="' + (L - 8) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + v + '%</text>';
  });
  WEEK.forEach((_, i) => { s += '<text class="ax" x="' + X(i) + '" y="274" text-anchor="middle">' + (i + 1) + '</text>'; });
  s += '<text class="ax" x="' + ((L + R) / 2) + '" y="296" text-anchor="middle">' + (lang === 'ar' ? 'اليوم' : 'Day') + '</text>';
  s += '<path class="area" fill="url(#gWeek)" d="' + d + ' L' + R + ',' + B + ' L' + L + ',' + B + ' Z"/>';
  s += '<path class="ln" pathLength="1" d="' + d + '"/>';
  let k = 0;
  WEEK.forEach((v, i) => {
    s += '<circle class="dot" style="--k:' + i + '" cx="' + X(i) + '" cy="' + Y(v) + '" r="6"/>';
    const m = MILES[i + 1];
    if (m) {
      const anchor = i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle';
      const x = i === 0 ? X(i) - 4 : i === n - 1 ? X(i) + 4 : X(i);
      const up = i === 0 ? 22 : 0;
      s += '<text class="lbl" style="--k:' + i + '" x="' + x + '" y="' + (Y(v) - 26 - up) + '" text-anchor="' + anchor + '">' + m[lang] + '</text>';
      s += '<text class="pct" style="--k:' + i + '" x="' + x + '" y="' + (Y(v) - 12 - up) + '" text-anchor="' + anchor + '">' + v + '%</text>';
      k++;
    }
  });
  svg.innerHTML = s;
}

/* Live Hero Bars */
const bars = $$('#miniBars i');
function shuffleBars(first) {
  bars.forEach((b, i) => {
    const base = [45, 62, 54, 78, 66, 88, 72][i];
    const v = first ? base : Math.max(22, Math.min(96, base + (Math.random() - .5) * 38));
    b.style.setProperty('--h', v.toFixed(0) + '%');
  });
}

/* ========== Counters ========== */
function fmtNum(el, v) {
  const dec = +el.dataset.dec || 0;
  return Number(v).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
}
function countUp(el) {
  if (el.dataset.done) return;
  el.dataset.done = '1';
  const to = +el.dataset.count;
  if (reduced) { el.textContent = fmtNum(el, to); return; }
  const dur = 1800, t0 = performance.now();
  (function step(t) {
    const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = fmtNum(el, to * e);
    if (p < 1) requestAnimationFrame(step); else el.textContent = fmtNum(el, to);
  })(t0);
}

/* ========== Scroll Reveal ========== */
let barsTimer = 0;
function onShow(el) {
  if (el.matches('[data-count]')) countUp(el);
  $$('[data-count]', el).forEach(countUp);
  if (el.id === 'heroDash' && !reduced && !barsTimer) barsTimer = setInterval(() => shuffleBars(false), 3400);
}
const targets = $$('.reveal, #heroDash');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target); onShow(e.target);
  }), { threshold: 0.14, rootMargin: '0px 0px -4% 0px' });
  targets.forEach(el => io.observe(el));
} else {
  targets.forEach(el => { el.classList.add('in'); onShow(el); });
}

/* ========== Full-Screen Dashboard Lightbox ========== */
const lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap'), lbOpen = $('#lbOpen');
const shots = $$('button.shot-btn').map(btn => {
  const img = $('img', btn);
  return { btn, thumb: img, full: img.getAttribute('src').replace('.webp', '-full.webp'), title: $('h3', btn.closest('.shot-card')).textContent };
});
let cur = 0, lastFocus = null;
function showShot(i) {
  cur = (i + shots.length) % shots.length;
  const s = shots[cur];
  lbImg.src = s.full; lbImg.alt = s.thumb.alt; lbCap.textContent = s.title; lbOpen.href = s.full;
}
function openLb(i) {
  lastFocus = document.activeElement; showShot(i);
  lb.hidden = false; document.body.style.overflow = 'hidden'; $('#lbClose').focus();
}
function closeLb() {
  lb.hidden = true; document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus();
}
shots.forEach((s, i) => s.btn.addEventListener('click', () => openLb(i)));
$('#lbClose').addEventListener('click', closeLb);
$('#lbPrev').addEventListener('click', () => showShot(cur - 1));
$('#lbNext').addEventListener('click', () => showShot(cur + 1));
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') closeLb();
  else if (e.key === 'ArrowLeft') showShot(cur + (root.dir === 'rtl' ? 1 : -1));
  else if (e.key === 'ArrowRight') showShot(cur + (root.dir === 'rtl' ? -1 : 1));
  else if (e.key === 'Tab') {
    const f = [$('#lbClose'), $('#lbPrev'), lbOpen, $('#lbNext')];
    const i = f.indexOf(document.activeElement);
    e.preventDefault();
    f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  }
});
let tx = null;
lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => {
  if (tx === null) return;
  const dx = e.changedTouches[0].clientX - tx; tx = null;
  if (Math.abs(dx) > 60) showShot(cur + ((dx < 0) === (root.dir === 'rtl') ? -1 : 1));
}, { passive: true });

/* ========== Scroll & Interaction Effects ========== */
function scrollFx() {
  const fab = $('#waFab'), heroCta = $('.hero .cta'), contact = $('#contact');
  const bar = $('.progress'), links = $$('#menu a'), secs = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
  let queued = false;
  function update() {
    queued = false;
    const h = root.scrollHeight - innerHeight;
    bar.style.setProperty('--p', h > 0 ? Math.min(1, scrollY / h).toFixed(4) : 0);
    /* Show the floating button only while no other WhatsApp button is in view */
    fab.classList.toggle('show', heroCta.getBoundingClientRect().bottom < 68 && contact.getBoundingClientRect().top > innerHeight);
    let c = null;
    secs.forEach(s => { if (s.getBoundingClientRect().top <= 120) c = s.id; });
    links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + c));
  }
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  update();
  const d = $('#heroDash');
  if (!reduced && matchMedia('(pointer:fine)').matches) {
    d.addEventListener('pointermove', e => {
      const r = d.getBoundingClientRect();
      d.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 8).toFixed(2) + 'deg');
      d.style.setProperty('--rx', (((e.clientY - r.top) / r.height - .5) * -8).toFixed(2) + 'deg');
    });
    d.addEventListener('pointerleave', () => { d.style.setProperty('--rx', '0deg'); d.style.setProperty('--ry', '0deg'); });
  }
}

/* ========== Init ========== */
$('#yr').textContent = new Date().getFullYear();
buildHeroLine();
buildDonut($('#heroDonut'), HERO_DONUT);
shuffleBars(true);
applyLang(lang);
scrollFx();