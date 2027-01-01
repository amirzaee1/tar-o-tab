'use strict';
/* خانمِ زنده و سفر به داخلِ سرش، هر دو فیلم (گوگل فلو؛ ساخت/film.py). چهره یک فیلمِ بی‌درز است که نفس می‌کشد و پلک می‌زند.
   روی هر جا بزنی، فیلمِ همان بخش درست از همین چهره شروع می‌شود، می‌رود داخل و روی عکسِ بالای بخش می‌نشیند؛ برگشت همان فیلم است، برعکس و تند.
   فیلم نرسید یا گوشی پخشش نکرد، safar می‌گوید false و app.js پرده می‌کشد. */
const Zan = (() => {
  const el = $('#naghshe'), jan = $('.jan', el), lay = $('#safar'), v = $('video', lay), W = 1530, H = 2720, JA = $$('.ja', el), film = {}; let dar = false, dide = false, V = 1, gw = 1, gh = 1;
  const biar = n => film[n] ||= fetch(`img/safar/${n}.mp4`).then(r => r.ok ? r.blob() : Promise.reject()).then(b => URL.createObjectURL(b)).catch(() => { delete film[n] });
  const bidar = () => { if (dide && !dar && !document.hidden && !calm) jan.play().catch(() => {}); else jan.pause() };
  /* عکس، فیلمِ چهره و فیلمِ سفر هر سه یک قاب دارند: از بالا چسبیده و به اندازه‌ای که گوشی پر شود */
  function andaze() {
    V = el.clientWidth; if (!V) return; const h = el.clientHeight, s = Math.max(V / W, Math.max(h, lay.clientHeight) / H), x = (V - W * s) / 2, r = document.documentElement.style; gw = W * s; gh = H * s;
    r.setProperty('--gx', x + 'px'); r.setProperty('--gw', gw + 'px'); r.setProperty('--gh', gh + 'px');
    for (const a of JA) { const [dx, dy] = a.dataset.jaa.split(',').map(Number), px = dx * s + x, ra = a.classList.contains('ra'); a.style.top = Math.min(dy * s, h - 108) + 'px'; a.style[ra ? 'left' : 'right'] = (ra ? px : V - px) - 10 + 'px' }
  }
  /* صفر: فیلم تمام‌صفحه. یک: مربعِ وسطِ فیلم درست روی .sar، بالای صفحه */
  const ghab = k => { v.style.transform = `translateY(${(V - gh) / 2 * k}px) scale(${1 + (V / gw - 1) * k})`; lay.style.clipPath = `inset(0 0 ${Math.max(0, lay.clientHeight - V) * k}px)` };
  andaze(); addEventListener('resize', andaze); jan.addEventListener('playing', () => el.classList.add('zende')); document.addEventListener('visibilitychange', bidar);
  new IntersectionObserver(l => { dide = l.at(-1).isIntersecting; bidar() }).observe(el); addEventListener('pointerup', () => jan.paused && bidar());   /* آیفونِ کم‌باتری فقط بعد از لمس پخش می‌کند */
  near(el, async () => { jan.preload = 'auto'; if (calm || navigator.connection?.saveData) return; await nap(1500); for (const a of JA) await biar(a.dataset.ja) }, '200px 0px');
  return {
    andaze, khab(x) { dar = x; bidar() },
    async safar(id, be) {
      if (calm) return false; const src = await Promise.race([biar(be ? id : id + '-b'), nap(be ? 5000 : 600)]); if (!src) return false;
      ghab(be ? 0 : 1); v.src = src; try { await v.play() } catch { return false } await Promise.race([new Promise(r => v.requestVideoFrameCallback?.(r)), nap(150)]);
      lay.classList.add('on'); if (be) biar(id + '-b'); else rah(600, k => ghab(1 - k * k * (3 - 2 * k)));
      await Promise.race([new Promise(r => { v.onended = r }), nap(be ? 7000 : 2500)]); return true;
    },
    async neshast(be) { if (be) await rah(700, k => ghab(1 - (1 - k) ** 3)); lay.classList.remove('on') },
  };
})();
