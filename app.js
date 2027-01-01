'use strict';
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], nap = ms => new Promise(r => setTimeout(r, ms)), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rah = (ms, f) => new Promise(r => { const t0 = performance.now(); (function g(t) { const k = Math.min(1, Math.max(0, (t - t0) / ms)); f(k); k < 1 ? requestAnimationFrame(g) : r() })(t0) });
const near = (el, f, m = '600px 0px') => { const o = new IntersectionObserver(l => { if (l.at(-1).isIntersecting) { o.disconnect(); f() } }, {rootMargin: m}); o.observe(el) };

/* ---------- سکانس: فریم‌های بلندر روی بوم. فایل‌ها سبک در حافظه‌اند و فقط چند فریمِ نزدیک باز می‌شوند ---------- */
class Sekans {
  constructor(cv, name, n) { this.cx = cv.getContext('2d'); this.w = cv.width; this.h = cv.height; this.name = name; this.n = n; this.b = []; this.m = new Map(); this.f = -1; this.want = 0 }
  load() { return this.p ||= (async () => { let i = 0; const kar = async () => { while (i < this.n) { const k = i++; for (let t = 0; t < 4 && !this.b[k]; t++) try { const r = await fetch(`img/${this.name}/${String(k).padStart(3, '0')}.webp`); if (r.ok) this.b[k] = await r.blob() } catch { await nap(500 * 2 ** t) } if (Math.abs(k - this.want) < 9) this.set(this.want) } }; await Promise.all(Array.from({length: 6}, kar)) })() }
  get(k) { if (!this.b[k]) return null; let e = this.m.get(k); if (!e) { this.m.set(k, e = {}); createImageBitmap(this.b[k]).then(x => { if (this.m.get(k) !== e) return x.close(); e.x = x; if (Math.abs(k - this.want) < 1.01) this.draw() }, () => this.m.delete(k)) } return e.x }
  set(f) { this.want = Math.max(0, Math.min(this.n - 1, f)); const c = Math.round(this.want); for (let d = 0; d < 9; d++) for (const k of [c + d, c - d]) if (d < (k > c ? 9 : 3) && k >= 0 && k < this.n) this.get(k); for (const [k, e] of this.m) if (k > c + 10 || k < c - 4) { e.x?.close(); this.m.delete(k) } this.draw() }
  /* نزدیک‌ترین فریمِ آماده؛ صفحه هیچ‌وقت خالی نمی‌ماند */
  draw() { let b, bd = 1e9; for (const [k, e] of this.m) { const d = Math.abs(k - this.want); if (e.x && d < bd) { bd = d; b = k } } if (b === undefined || b === this.f) return; this.f = b; this.cx.drawImage(this.m.get(b).x, 0, 0, this.w, this.h) }
  clear() { for (const e of this.m.values()) e.x?.close(); this.m.clear() }
}

/* ---------- جلد: شانه با انگشت راه می‌رود، اسم از لای موها بیرون می‌آید ---------- */
const aval = $('#aval'), N = 81, SAF = 60, esm = new Sekans($('canvas', aval), 'esm', N); esm.load(); esm.set(0);
let f = 0, mi = false, tamam = false, st = null;
const kar = () => { if (esm.f >= 0) aval.classList.add('kar') };
const bezan = v => { const d = v - f; f = v; esm.set(f); kar(); if (d > 0) Sound.rub(Math.min(14, d * 9)) };
async function boro() { if (mi || tamam) return; mi = true; const a = f, ms = calm ? 300 : (N - 1 - a) * 34; await esmAmade(); await rah(ms, k => bezan(a + (N - 1 - a) * (k < .12 ? k * k / .24 : (k - .06) / .94))); payan() }
const esmAmade = async () => { for (let i = 0; i < 40 && esm.b.filter(Boolean).length < N; i++) await nap(150) };
function payan() { f = N - 1; esm.set(f); tamam = true; aval.classList.add('kar', 'tamam'); document.body.classList.remove('ghofl'); aval.style.touchAction = 'pan-y'; Sound.ting(0, .8); setTimeout(() => esm.clear(), 1200); setTimeout(() => { if (scrollY < 8 && !dastzad) paeen() }, 3600) }
let dastzad = false; addEventListener('touchstart', () => { if (tamam) dastzad = true }, {passive: true}); addEventListener('wheel', () => { if (tamam) dastzad = true }, {passive: true});
const paeen = () => $('#naghshe').scrollIntoView({behavior: calm ? 'auto' : 'smooth'});
aval.addEventListener('pointerdown', e => { if (tamam || mi || e.target.closest('button')) return; st = {x: e.clientX, y: e.clientY, f, m: 0}; try { aval.setPointerCapture(e.pointerId) } catch {} });
aval.addEventListener('pointermove', e => { if (!st || mi || tamam) return; const dx = st.x - e.clientX, dy = Math.abs(e.clientY - st.y); st.m = Math.max(st.m, Math.abs(dx), dy); if (st.m < 5) return; const v = st.f + dx / aval.clientWidth * 10.8 / .174; if (v > f) bezan(Math.min(v, SAF)); if (f >= SAF - 1) { st = null; boro() } });
for (const t of ['pointerup', 'pointercancel']) aval.addEventListener(t, () => { if (!st) return; const tap = st.m < 8, raft = f - st.f; st = null; if (tap || raft > 9 || !raft) boro() });
$('#khod').addEventListener('click', boro); $('#cue').addEventListener('click', paeen);

/* ---------- کف شامپو: با پایین و بالا رفتنِ صفحه جلو و عقب می‌رود؛ برگردی، شوره‌ها سر جایشان‌اند ---------- */
$$('[data-kaf]').forEach(el => {
  const kaf = $('.kaf', el), gh = $('.ghabl', el), H = 15.6, xc = y => .30 * Math.sin(y * .42 + .6) + .05 * Math.sin(y * 2.3); let p = -.1;
  near(el, () => { kaf.innerHTML = Array.from({length: 4}, (_, i) => `<img src="img/fargh/k${i}.webp" alt=""${i ? '' : ' class="on"'}>`).join('') });
  const put = v => { v = Math.min(1.3, Math.max(-.1, v)); const d = v - p; p = v; const h = el.clientHeight, w = el.clientWidth; gh.style.setProperty('--l', Math.min(100, Math.max(0, p * 100)) + '%'); kaf.style.transform = `translate3d(${xc(Math.max(0, Math.min(1, p)) * H) / 10.8 * w}px,${p * h - kaf.clientHeight / 2}px,0)`; const k = Math.floor((p + 1) * 30) % 4; $$('img', kaf).forEach((m, i) => m.classList.toggle('on', i === k)); el.classList.toggle('dasti', p > .3); if (d > 0 && p > 0 && p < 1) Sound.rub(Math.min(10, d * 900)) };
  kaf.style.transform = 'translateY(-200%)'; const didan = () => { const r = el.getBoundingClientRect(); if (r.height) put((innerHeight * .55 - r.top) / r.height) }; addEventListener('scroll', didan, {passive: true}); addEventListener('resize', didan);
});

/* ---------- ساقه و نوک: مثل شانه، با انگشت از راست به چپ؛ رها کنی خودش تمام می‌کند؛ بروی و برگردی، از نو ---------- */
$$('[data-kesh]').forEach(el => { const N = 44, s = new Sekans($('canvas', el), el.dataset.kesh, N); let f = 0, st = null, me = 0;
  const put = v => { v = Math.max(0, Math.min(N - 1, v)); const d = v - f; f = v; s.set(f); if (s.f >= 0) el.classList.add('kar'); if (d > 0) Sound.rub(Math.min(12, d * 8)) };
  const tamam = async () => { const my = ++me, a = f; await rah(calm ? 1 : (N - 1 - a) * 48 + 200, k => my === me && put(a + (N - 1 - a) * k)); if (my === me) Sound.ting(2, .5) };
  near(el, () => { s.load(); s.set(0) }, '1400px 0px');
  el.addEventListener('pointerdown', e => { if (e.button) return; if (f > N - 2) put(0); me++; st = {x: e.clientX, y: e.clientY, f, m: 0} });
  el.addEventListener('pointermove', e => { if (!st) return; const dx = st.x - e.clientX; st.m = Math.max(st.m, Math.abs(dx)); if (st.m < 6) return; if (!st.k) { st.k = 1; try { el.setPointerCapture(e.pointerId) } catch {} } el.classList.add('dasti'); put(st.f + dx / el.clientWidth * N * 1.2) });
  el.addEventListener('pointerup', () => { if (!st) return; st = null; el.classList.add('dasti'); tamam() }); el.addEventListener('pointercancel', () => { const k = st; st = null; if (k && k.m > 30) tamam() });
  el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f = 0; tamam() } });
  new IntersectionObserver(l => { if (l.at(-1).isIntersecting) return; me++; st = null; f = 0; s.want = 0; s.f = -1; s.clear(); el.classList.remove('kar', 'dasti'); s.set(0) }).observe(el);
});

/* ---------- قبل و بعد: یک تپ، خودش چپ و راست می‌رود؛ با کشیدن هم جابه‌جا می‌شود ---------- */
let nobat = Promise.resolve(); $$('.ba').forEach(el => {
  let p = 50, me = 0, s = null, dast = false, khod = false; const put = v => { p = Math.min(98, Math.max(2, v)); el.style.setProperty('--n', p) };
  const bere = async l => { const my = ++me; for (const z of l) { const a = p; await rah(calm ? 1 : 260 + Math.abs(z - a) * 11, k => my === me && put(a + (z - a) * (k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2))); if (my === me) await nap(600); if (my !== me) return } };
  const tap = () => { khod = true; el.classList.add('dasti'); Sound.ting(3, .5); bere(p > 50 ? [2, 98, 50] : [98, 2, 50]) };
  el.addEventListener('pointerdown', e => { dast = false; if (!e.button) s = [e.clientX, e.clientY] });
  el.addEventListener('pointermove', e => { if (!s) return; const dx = Math.abs(e.clientX - s[0]); if (!dast) { if (dx < 6 || dx < Math.abs(e.clientY - s[1])) return; dast = khod = true; el.classList.add('dasti'); me++; try { el.setPointerCapture(e.pointerId) } catch {} } const b = el.getBoundingClientRect(); put(p + ((e.clientX - b.left) / b.width * 100 - p) * .6) });
  for (const t of ['pointerup', 'pointercancel']) el.addEventListener(t, () => { s = null });
  el.addEventListener('click', () => dast || tap()); el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap() } });
  if (!calm) { const o = new IntersectionObserver(l => { if (!l.at(-1).isIntersecting) return; o.disconnect(); nobat = nobat.then(() => khod || bere([4, 96, 50])) }, {threshold: .7}); o.observe(el) }
});

/* ---------- فیلم: یک تپ، همان‌جا پخش ---------- */
$$('.film .v').forEach(el => { const v = $('video', el), b = $('button', el); b.addEventListener('click', () => { $$('video').forEach(x => x !== v && x.pause()); b.hidden = true; v.controls = true; v.play().catch(() => { b.hidden = false }) }) });

/* ---------- بیشتر ببین: هر بار چهار تای بعدی ---------- */
$$('[data-bishtar]').forEach(b => b.addEventListener('click', () => { const l = $$('.nahan', b.parentElement); l.slice(0, 4).forEach(x => x.classList.remove('nahan')); if (l.length <= 4) b.remove(); Sound.ting(1, .4) }));

/* ---------- سفر به داخلِ پوست: از روی سر به فرق، از فرق به داخل؛ بعد همان پوست چرب، خشک یا شوره‌دار می‌شود. برگشت هم از همان راه است ---------- */
const axha = {}, axbiar = n => axha[n] ||= new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => { delete axha[n]; j() }; i.src = `img/${n}.webp` });
class Ghavs {
  /* noghte: جایی از عکسِ نزدیک که دوربین داخلش می‌رود. rah: جای دوربین روی بلوکِ پوست، [x، y، بزرگ‌نمایی] */
  constructor(id, noghte, rah) { this.el = $(`#${id} .sar`); this.cv = $('canvas', this.el); this.cx = this.cv.getContext('2d'); this.id = id; this.no = noghte; this.rah = rah; this.k = 0; this.me = 0; this.hal = this.ghabl = 'salem'; this.m = 1; this.b = {} }
  async biar(...l) { await Promise.all(l.map(async n => { this.b[n] = await axbiar(n) })) }
  ax(n, x, y, z, a) { const i = this.b[n], d = this.S * z; if (!i || a <= 0) return; this.cx.globalAlpha = Math.min(1, a); this.cx.drawImage(i, this.S / 2 - x * d, this.S / 2 - y * d, d, d) }
  keshid(k = this.k) {
    this.k = k; const S = Math.round(this.el.clientWidth * Math.min(2, devicePixelRatio || 1)); if (!S) return; if (this.cv.width !== S) this.cv.width = this.cv.height = S; this.S = S;
    const narm = u => (u = Math.min(1, Math.max(0, u)), u < .5 ? 4 * u ** 3 : 1 - (2 - 2 * u) ** 3 / 2), Z = Math.log(15) * narm(k / .62), z = Math.exp(Z), g = 1 - 1 / z, [nx, ny] = this.no, v = (k - .5) / .12;
    if (v < 1) { this.ax('zan/' + this.id, (.15 + .5 + (nx - .5) * g) / 1.3, (.15 + .5 + (ny - .5) * g) / 1.3, 1.3 * z, 1); this.ax('pust/fargh', .5, .47, .32 * z, (Z - .5) / .8) }
    if (v > 0) { const r = this.rah, n = r.length - 1, u = narm((k - .55) / .45) * n, i = Math.min(n - 1, Math.floor(u)), q = u - i, c = j => r[i][j] + (r[i + 1][j] - r[i][j]) * q, zz = r[i][2] * (r[i + 1][2] / r[i][2]) ** q; if (this.m < 1) this.ax('pust/' + this.ghabl, c(0), c(1), zz, v); this.ax('pust/' + this.hal, c(0), c(1), zz, this.m < 1 ? this.m : v) }
    this.el.classList.add('zende'); this.el.classList.toggle('rasid', k > .97);
  }
  async bere(be, ms) { const my = ++this.me, a = this.k; await rah(calm ? 1 : ms, q => my === this.me && this.keshid(a + (be - a) * q)); return my === this.me }
  async boro() { const my = ++this.me; this.k = 0; this.hal = 'salem'; this.m = 1; this.el.classList.remove('zende', 'rasid'); try { await Promise.all([this.biar('zan/' + this.id, 'pust/fargh', 'pust/salem'), nap(calm ? 1 : 350)]) } catch { return } if (my === this.me && await this.bere(1, 4000)) { Sound.ting(2, .5); bebinSoal(this.id) } }
  async akhar() { this.me++; this.k = 1; try { await this.biar('pust/salem') } catch { return } if (this.k === 1) this.keshid() }
  async halat(h) { h = {hassas: 'khoshk', charb: 'charb', khoshk: 'khoshk', shoore: 'shoore'}[h] || 'salem'; if (this.id !== 'postesar' || h === this.hal) return; try { await this.biar('pust/' + h) } catch { return } this.ghabl = this.hal; this.hal = h; await rah(calm ? 1 : 800, q => { if (this.hal !== h) return; this.m = q; if (this.k === 1) this.keshid() }) }
  async bargard() { if (this.k > .05) await this.bere(0, 900); this.el.classList.remove('zende', 'rasid') }
}
const ghavs = {postesar: new Ghavs('postesar', [.515, .46], [[.43, .285, 3.8], [.5, .5, 1]]), rostan: new Ghavs('rostan', [.43, .44], [[.47, .27, 3.8], [.47, .42, 3], [.42, .6, 2.1]])};
near($('#naghshe'), () => setTimeout(() => ['pust/fargh', 'pust/salem'].forEach(n => axbiar(n).catch(() => {})), 2500));

/* سؤال در گوشیِ کوچک پایین‌تر از دید است: اگر خودش هنوز کاری نکرده، صفحه آرام تا دو ردیفِ اولِ جواب‌ها می‌رود */
async function bebinSoal(id) { const e = $('#' + id), b = $$('.kodoom button', e)[1]; if (!b) return; await nap(800); const y = jaye(b) + b.offsetHeight - innerHeight + 96; if (inja === id && !shologh && !e.dataset.hal && scrollY < 2 && y > 0) scrollTo({top: y, behavior: calm ? 'instant' : 'smooth'}) }

/* ---------- کدومش مالِ توئه؟ یک تپ، محصول‌های همان حالت. h خالی یعنی از نو بپرس ---------- */
function entekhab(sec, h) { if (sec.classList.contains('yek')) return; if (h) sec.dataset.hal = h; else delete sec.dataset.hal; $$('.hal', sec).forEach(x => x.classList.toggle('on', x.dataset.h === h)); $$('.chips button', sec).forEach(b => b.setAttribute('aria-pressed', b.dataset.hal === h)); if (h) ghavs[sec.id]?.halat(h) }
document.addEventListener('click', e => { const b = e.target.closest('button[data-hal]'); if (!b) return; entekhab(b.closest('.bakhsh'), b.dataset.hal); Sound.ting(1, .6); scrollTo({top: 0, behavior: calm ? 'instant' : 'smooth'}); dispatchEvent(new Event('scroll')) });

/* ---------- می‌خوام: لیست را برای کسی می‌فرستد که لینک را داده؛ گوشی نتوانست، کپی می‌شود ---------- */
document.addEventListener('click', async e => {
  const h = e.target.closest('[data-ham]'); if (h) { h.setAttribute('aria-pressed', h.getAttribute('aria-pressed') !== 'true'); return Sound.ting(1, .5) }
  const b = e.target.closest('[data-befrest]'); if (!b) return; const l = [...b.dataset.befrest.split(',').map(i => P[i].fa), ...$$('[data-ham][aria-pressed=true] b', b.closest('.hal, #pak')).map(x => x.textContent)], p = b.nextElementSibling, text = `سلام، ${l.length > 1 ? 'این‌ها' : 'این'} رو می‌خوام:\n${l.map((i, n) => `${l.length > 1 ? fa(n + 1) + '. ' : ''}${i}`).join('\n')}\n\nاز صفحه‌ی «تار و تاب»${/^https?:/.test(location.protocol) && !window.claude ? `\n${location.href.split('#')[0]}` : ''}`;
  if (navigator.share) try { return await navigator.share({text}) } catch (x) { if (x.name === 'AbortError') return }
  try { await navigator.clipboard.writeText(text); p.textContent = 'لیستت کپی شد. حالا توی تلگرام، بله یا واتساپ بچسبون و بفرست.' } catch { p.style.whiteSpace = 'pre-line'; p.style.userSelect = p.style.webkitUserSelect = 'text'; p.textContent = text }
});

/* ---------- رفتن و برگشتن: از روی چهره با پروازِ دوربین، از جاهای دیگر با یک پرده‌ی نرم. دکمه‌ی برگشتِ خود گوشی هم همین کار را می‌کند ---------- */
const parde = $('.parde'), naghshe = $('#naghshe'), raft = []; let inja = '', shologh = false;
const neshan = id => { inja = id; Zan.khab(!!id); document.body.classList.toggle('dar', !!id); document.body.classList.toggle('darpak', id === 'pak'); $$('.bakhsh').forEach(b => b.classList.toggle('on', b.id === id)); $$('video').forEach(v => v.pause()); if (!id) Zan.andaze() };
const boland = y => scrollTo({top: y, behavior: 'instant'}), jaye = e => e.getBoundingClientRect().top + scrollY;
async function boroBe(v) {
  if (shologh) return; shologh = true; const [jaa, m] = v.split(':'), [id, h] = jaa.split('/'), parvaz = !inja && id !== 'pak' && !m; Sound.ting(1, .6); raft.push({id: inja, y: scrollY, parvaz}); try { history.pushState({n: raft.length}, '') } catch {}
  if (parvaz) { const a = scrollY, b = jaye(naghshe); await rah(Math.abs(a - b) > 2 && !calm ? 260 : 1, k => boland(a + (b - a) * k)); await Zan.parvaz(id, 1) } else { parde.classList.add('on'); await nap(calm ? 1 : 260) }
  if (id === 'pak') soal(0); else entekhab($('#' + id), h); neshan(id); if (ghavs[id]) m ? ghavs[id].akhar() : ghavs[id].boro(); else if (!v.includes('/')) bebinSoal(id); const kart = m && $(`#${id} .hal.on [data-m="${m}"]`); boland(kart ? jaye(kart) - 70 : 0); dispatchEvent(new Event('scroll')); await nap(30); parde.classList.remove('on'); shologh = false;
}
async function bargard() {
  while (shologh) await nap(60); const k = raft.pop(); if (!k) return; shologh = true; const az = inja, y0 = scrollY, narm = k.parvaz && y0 < innerHeight * .8; if (narm && y0 > 1) await rah(calm ? 1 : 260, q => boland(y0 * (1 - q))); if (narm) await ghavs[az]?.bargard(); else { parde.classList.add('on'); await nap(calm ? 1 : 260) }
  neshan(k.id); boland(k.parvaz ? jaye(naghshe) : k.y); dispatchEvent(new Event('scroll')); parde.classList.remove('on'); if (k.parvaz) await Zan.parvaz(az, 0); shologh = false;
}
addEventListener('popstate', () => raft.length && bargard()); try { if (history.state?.n) history.replaceState(null, '') } catch {}
document.addEventListener('click', e => { const a = e.target.closest('[data-ja]'); if (a) return boroBe(a.dataset.ja); if (e.target.closest('[data-bargard]')) { const n = raft.length; if (history.state?.n) { history.back(); setTimeout(() => raft.length === n && !shologh && bargard(), 500) } else bargard() } });

/* ---------- پکِ موی تو: هفت سؤالِ فرم مشاوره‌ی نفیس؛ قاعده‌ها در data.js ---------- */
const mian = $('#pak .mian'), fa = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]); let javab = {}, shomare = 0;
const axm = i => `<img src="img/p/${i}.webp" alt="${P[i].fa}" draggable="false">`;
function soal(n) { shomare = n; if (!n) javab = {}; if (n >= Q.length) return pakat(); const q = Q[n]; mian.innerHTML = `<div class="rah"><i style="width:${(n + 1) / Q.length * 100}%"></i></div><p class="chand">سؤال ${fa(n + 1)} از ${fa(Q.length)}</p><h2 tabindex="-1">${q.q.join(' ')}</h2><div class="gozine">${Object.entries(q.a).map(([k, v]) => `<button type="button" data-g="${k}">${v.t}</button>`).join('')}</div>${n ? '<button type="button" class="ghabli" data-ghabli>سؤالِ قبلی</button>' : ''}`; boland(0) }
function pakat() {
  const p = plan(javab), hame = [...p.sobh, ...p.shab], mah = (i, n) => `<li class="qadam"><figure>${axm(i)}</figure><div>${n ? `<span class="nn">${fa(n)}</span>` : ''}<h4>${P[i].fa}</h4><p>${HOW[i] || HOW[P[i].t]}</p></div></li>`;
  mian.innerHTML = `<p class="chand">${HAL[p.hal].is}</p><h2 class="nas" tabindex="-1">پکِ موی تو</h2><div class="chideman">${hame.map(axm).join('')}</div>${care(javab) ? `<p class="ehtiat">${mian.dataset.dr}</p>` : ''}<h3>روزی که موهات رو می‌شوری</h3><ol>${p.sobh.map((i, n) => mah(i, p.sobh.length > 1 ? n + 1 : 0)).join('')}</ol>${p.shab.length ? `<h3>هر روز</h3><ol>${p.shab.map(i => mah(i)).join('')}</ol>` : ''}<h3>چرا این‌ها؟</h3><ul class="chera">${reasons(javab).map(r => `<li>${r}</li>`).join('')}</ul>${baham(javab).length ? `<div class="ham"><p>این‌ها هم به موهات می‌خورن. بزن تا بیاد توی لیستت:</p>${baham(javab).map(i => `<button type="button" data-ham="${i}" aria-pressed="false">${axm(i)}<b>${P[i].fa}</b></button>`).join('')}</div>` : ''}<div class="kharid"><button type="button" class="pakbtn" data-befrest="${hame}">این پک رو می‌خوام</button><p role="status">لیست رو برای کسی بفرست که این لینک رو بهت داده. قیمت رو هم خودش بهت می‌گه.</p></div><button type="button" class="ghabli" data-azaval>از اول بپرس</button>`; boland(0); Sound.ting(4, .8);
}
mian.addEventListener('click', async e => { const g = e.target.closest('[data-g]'); if (g && !g.parentElement.dataset.bas) { g.parentElement.dataset.bas = 1; g.classList.add('on'); javab[shomare] = g.dataset.g; Sound.ting(shomare % 5, .5); await nap(calm ? 1 : 260); soal(shomare + 1) } else if (e.target.closest('[data-ghabli]')) soal0(shomare - 1); else if (e.target.closest('[data-azaval]')) soal(0) });
const soal0 = n => { const j = {...javab}; soal(n); javab = j };

/* قفل مثل اپ: نه بزرگ‌نمایی، نه چپ و راست */
for (const t of ['gesturestart', 'gesturechange']) addEventListener(t, e => e.preventDefault(), {passive: false}); addEventListener('touchmove', e => { if (e.touches.length > 1) e.preventDefault() }, {passive: false}); addEventListener('dblclick', e => e.preventDefault());
if (scrollY > 40 || location.hash) { tamam = true; aval.classList.add('kar', 'tamam'); document.body.classList.remove('ghofl'); aval.style.touchAction = 'pan-y' }
