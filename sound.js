'use strict';
/* صدا: آهنگ آرام با پخش‌کننده‌ی معمولی گوشی (مثل «عطر و امضا»، تا آیفونِ بی‌صدا هم پخش کند)، «تینگ» برای برداشتن محصول، و صدای آرامِ شانه روی مو. */
const Sound = (() => {
  const btn = document.getElementById('mute'), KEY = 'tar-sound'; let ac, out, held = false, on = true; try { on = localStorage.getItem(KEY) !== 'off' } catch {}
  const paint = () => btn.setAttribute('aria-pressed', on), song = new Audio('sound/aram.mp3'); song.loop = true; song.preload = 'auto';
  function wake() {
    if (!on) return; if (song.paused && !held) song.play().catch(() => {}); const C = self.AudioContext || self.webkitAudioContext; if (!C) return;
    if (!ac) { try { navigator.audioSession.type = 'playback' } catch {} ac = new C(); out = ac.createGain(); out.gain.value = 1.6; out.connect(ac.destination) }
    if (ac.state !== 'running') ac.resume().catch(() => {});
  }
  const NOTE = [1174.66, 1318.51, 1479.98, 1760, 1975.53, 2349.32];
  function ting(i = 0, v = 1) {
    if (!on) return; wake(); if (!ac) return; const t = ac.currentTime + .01, f = NOTE[i % NOTE.length];
    [[1, .030, 1.9], [2.76, .010, 1.0], [5.40, .004, .45], [1.003, .016, 2.3]].forEach(([m, a, d]) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f * m; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a * v, t + .006); g.gain.exponentialRampToValueAtTime(1e-5, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d + .05) });
  }
  let air, breath; function rub(v = 0) {
    if (!on || !ac || ac.state !== 'running') return; const t = ac.currentTime;
    if (!air) { const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; air = ac.createBufferSource(); air.buffer = b; air.loop = true; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = .7; breath = ac.createGain(); breath.gain.value = 0; air.connect(f).connect(breath).connect(out); air.start() }
    breath.gain.cancelScheduledValues(t); breath.gain.setTargetAtTime(Math.min(.014, v * .0010), t, .05); breath.gain.setTargetAtTime(0, t + .12, .10);
  }
  /* وقتی فیلمی با صدای خودش پخش می‌شود، آهنگ می‌ایستد */
  const hold = h => { held = h; if (h) song.pause(); else if (on && ac) wake() };
  btn.addEventListener('click', () => { if (on && song.paused && !held) return wake(); on = !on; try { localStorage.setItem(KEY, on ? 'on' : 'off') } catch {} paint(); if (on) wake(); else { song.pause(); ac?.suspend() } });
  addEventListener('click', e => { if (!btn.contains(e.target)) wake() }, true); addEventListener('touchend', e => { if (!btn.contains(e.target)) wake() }, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { song.pause(); ac?.suspend() } else if (on && ac) wake() });
  paint(); return {ting, rub, wake, hold, get on() { return on }, get song() { return !song.paused && song.currentTime > 0 }};
})();
