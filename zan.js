'use strict';
/* خانمِ زنده: یک عکس که نفس می‌کشد، پلک می‌زند، کمی سر می‌چرخاند و موهایش تاب می‌خورد؛ دوربین روی هر جا پرواز می‌کند و برمی‌گردد.
   عکس‌ها را ساخت/zende.py می‌سازد. گوشی‌ای که WebGL2 ندارد همان عکس را می‌بیند و پرواز با بزرگ‌نمایی ساده است. */
const Zan = (() => {
  const el = $('#naghshe'), cv = $('canvas', el), aks = $('.aks', el), W = 1530, H = 2706, JA = {}, TAU = Math.PI * 2, PELK = [1, 3, 6, 6, 6, 5, 3, 2, 1];
  $$('.ja', el).forEach(a => { const [x, y, w, dx, dy] = a.dataset.jaa.split(',').map(Number); JA[a.dataset.ja] = {a, x, y, w, dx, dy} });
  const sh = `#version 300 es
  precision highp float; uniform sampler2D op, pelk, omgh, riz; uniform vec3 cam; uniform vec4 rg, hal; uniform vec2 ch; uniform float amp, mar; out vec4 rang;
  void main() {
    vec2 P = cam.xy + vec2(gl_FragCoord.x, ch.y - gl_FragCoord.y) * cam.z; vec2 m = texture(omgh, P / vec2(1530., 2720.)).rg; float s = smoothstep(1780., 2120., P.y), b = hal.x;
    vec2 d = vec2((P.x - 765.) / 765. * 8. * b * s, -13. * b * s - 6.5 * b * (1. - s));
    d += hal.y * vec2(1950. - P.y, P.x - 765.) * (1. - s) * vec2(-1., 1.); d.x += hal.z * (m.r - .45) * (1. - s); d.x += m.g * smoothstep(1350., 2500., P.y) * (7. * sin(hal.w - P.y / 520.) + 2.5 * sin(hal.w * 1.7 + P.x / 190.)); d *= amp;
    d.x += ch.x * (m.r - .45) * (1. - s); vec2 Q = P - d; vec3 c = texture(op, Q / vec2(1530., 2720.), -.6).rgb;
    vec2 e = (Q - vec2(360., 1080.)) / vec2(820., 200.); if (mar > .5 && e.x > 0. && e.x < 1. && e.y > .01 && e.y < .99) c = textureLod(pelk, vec2(e.x, (mar - 1. + e.y) / 6.), 0.).rgb;
    vec2 r = (Q - rg.xy) / rg.z; vec2 l = smoothstep(vec2(0.), vec2(.1), r) * smoothstep(vec2(0.), vec2(.1), 1. - r); if (rg.w > 0.) c = mix(c, texture(riz, r).rgb, rg.w * l.x * l.y);
    rang = vec4(c, 1.);
  }`;
  let gl, U = {}, V = 1, VH = 1, h = 1, D = 1, e = 0, ja = null, dir = 1, on = false, amade = false, last = 0, blink = 1.6, T0 = performance.now(), dar = false;
  const ax = n => new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = j; i.src = `img/zan/${n}.webp` }), riz = {};
  const tex = (n, i, mip) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); if (mip) gl.generateMipmap(gl.TEXTURE_2D); return t };
  /* دوربین: e صفر یعنی کل چهره، یک یعنی قابِ نزدیکِ همان بخش که دقیقاً روی عکسِ بالای صفحه‌ی بخش می‌نشیند */
  const cam = () => { const s0 = Math.max(V / W, h / H), a = [(W - V / s0) / 2, 0]; if (!ja || !e) return [...a, s0]; const j = JA[ja], s1 = V / j.w, s = s0 * (s1 / s0) ** e, k = (1 / s - 1 / s1) / (1 / s0 - 1 / s1), b = [j.x - j.w / 2, j.y - j.w / 2]; return [b[0] + (a[0] - b[0]) * k, b[1] + (a[1] - b[1]) * k, s] };
  function keshid(t) {
    const [x, y, s] = cam(); if (!amade) { aks.style.transform = `scale(${s}) translate(${-x}px,${-y}px)`; return }
    const sec = (t - T0) / 1000; let mar = 0; if (!e && !calm) { const k = Math.floor((sec - blink) * 25); if (k >= 0) { if (k < PELK.length) mar = PELK[k]; else blink = sec + (Math.random() < .2 ? .25 : 2.2 + Math.random() * 3) } } else blink = sec + 1;
    const j = ja && JA[ja], w = j ? j.w * 1.3 : 1, al = Math.min(1, Math.max(0, (e - .35) / .5));
    gl.uniform3f(U.cam, x, y, 1 / (s * D)); gl.uniform2f(U.ch, dir * 30 * Math.sin(Math.PI * e), cv.height); gl.uniform4f(U.hal, (.5 - .5 * Math.cos(sec * TAU / 4.6)) ** 1.25, .0073 * Math.sin(sec * TAU / 7.3), 9 * Math.sin(sec * TAU / 9.1), sec * TAU / 5.3); gl.uniform1f(U.amp, calm ? 0 : 1 - e); gl.uniform1f(U.mar, mar); gl.uniform4f(U.rg, j ? j.x - w / 2 : 0, j ? j.y - w / 2 : 0, w, j && riz[ja]?.t ? al : 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  const halghe = t => { if (!on) return; if (t - last > (e ? 0 : 30)) { last = t; keshid(t) } requestAnimationFrame(halghe) };
  const bidar = v => { const n = v && !dar && !document.hidden; if (n && !on) { on = true; requestAnimationFrame(halghe) } else if (!n) on = false }; let dide = false;
  function andaze() {
    V = el.clientWidth; h = el.clientHeight; VH = cv.clientHeight; if (!V) return; D = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(V * D); cv.height = Math.round(VH * D); if (gl) gl.viewport(0, 0, cv.width, cv.height);
    const f = e; e = 0; const [x, y, s] = cam(); e = f; for (const {a, dx, dy} of Object.values(JA)) { const px = (dx - x) * s, ra = a.classList.contains('ra'); a.style.top = Math.min((dy - y) * s, h - 108) + 'px'; a.style[ra ? 'left' : 'right'] = (ra ? px : V - px) - 10 + 'px' } keshid(performance.now());
  }
  const nazdik = id => riz[id] ||= (() => { const r = {}; r.p = ax(id).then(i => { r.i = i }, () => { delete riz[id] }); return r })();
  (async () => {
    andaze(); addEventListener('resize', andaze); new IntersectionObserver(l => { dide = l.at(-1).isIntersecting; bidar(dide) }).observe(el); document.addEventListener('visibilitychange', () => bidar(dide));
    await new Promise(r => near(el, r, '1200px 0px')); gl = cv.getContext('webgl2', {alpha: false, antialias: false, powerPreference: 'low-power'}); if (!gl) return;
    const c = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); gl.attachShader(pr, o) }, pr = gl.createProgram(); c(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID%2,gl_VertexID/2)*4.-1.;gl_Position=vec4(p,0,1);}'); c(gl.FRAGMENT_SHADER, sh); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(pr)); return }
    gl.useProgram(pr); for (const n of ['cam', 'rg', 'hal', 'ch', 'amp', 'mar', 'op', 'pelk', 'omgh', 'riz']) U[n] = gl.getUniformLocation(pr, n); ['op', 'pelk', 'omgh', 'riz'].forEach((n, i) => gl.uniform1i(U[n], i));
    const [a, b, o] = await Promise.all(['khanoom', 'pelk', 'omgh'].map(ax)); tex(0, a, 1); tex(1, b); tex(2, o); tex(3, o); cv.addEventListener('webglcontextlost', () => { amade = false; el.classList.remove('zende'); keshid(0) });
    andaze(); amade = true; keshid(performance.now()); el.classList.add('zende'); for (const id in JA) await nazdik(id).p;
  })().catch(() => {});
  return {
    /* be: یک = برو روی آن‌جا، صفر = برگرد به کل چهره */
    async parvaz(id, be) {
      ja = id; dir = JA[id].dx > 765 ? 1 : -1; dar = false; el.classList.add('parvaz'); const r = nazdik(id); await Promise.race([r.p, nap(1200)]); if (amade && r.i) { if (r.t) { gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, r.t) } else r.t = tex(3, r.i, 1) }
      on = false; await rah(calm ? 1 : 1250, k => { const q = k < .5 ? 8 * k ** 4 : 1 - (2 - 2 * k) ** 4 / 2; e = be ? q : 1 - q; keshid(performance.now()) }); e = be; if (!be) { ja = null; el.classList.remove('parvaz'); bidar(dide) }
    },
    khab(v) { dar = v; bidar(dide) }, andaze,
  };
})();
