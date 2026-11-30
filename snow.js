/* Gentle seasonal snowfall – Vivi Karaoke & Sound
   Runs automatically from 25 Nov to 6 Jan, then switches itself off.
   It sits on top of the page but lets every tap/click through and never covers buttons. */
(function () {
  const now = new Date(), m = now.getMonth() + 1, d = now.getDate();
  const season = (m === 11 && d >= 25) || m === 12 || (m === 1 && d <= 6);
  if (!season) return;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const c = document.createElement("canvas");
  c.setAttribute("aria-hidden", "true");
  c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50;opacity:.85";
  if (document.body) document.body.appendChild(c);
  else document.addEventListener("DOMContentLoaded", () => document.body.appendChild(c));
  const x = c.getContext("2d");
  let W, H, dpr, flakes = [];

  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = c.width = Math.round(innerWidth * dpr); H = c.height = Math.round(innerHeight * dpr);
    const want = Math.round(Math.min(70, Math.max(22, innerWidth / 22)));   // ~18 on phones, up to 70 on big screens
    while (flakes.length < want) flakes.push(make(true));
    flakes.length = want;
  }
  function make(anywhere) {
    const r = (Math.random() * 2.2 + 0.8) * dpr;
    return {
      x: Math.random() * W, y: anywhere ? Math.random() * H : -10 * dpr, r,
      vy: (Math.random() * 0.45 + 0.35) * dpr * (r / dpr / 2 + 0.5),
      sway: Math.random() * 0.8 + 0.2, ph: Math.random() * 6.28,
      star: Math.random() < 0.18, rot: Math.random() * 6.28, a: Math.random() * 0.45 + 0.45
    };
  }
  function star(f) {                                      // small 6-armed snowflake
    const L = f.r * 2.6;
    x.save(); x.translate(f.x, f.y); x.rotate(f.rot);
    x.strokeStyle = `rgba(255,250,240,${f.a})`; x.lineWidth = Math.max(1, f.r * 0.35); x.beginPath();
    for (let i = 0; i < 6; i++) { x.moveTo(0, 0); x.lineTo(0, L); x.moveTo(0, L * 0.6); x.lineTo(L * 0.22, L * 0.8); x.moveTo(0, L * 0.6); x.lineTo(-L * 0.22, L * 0.8); x.rotate(Math.PI / 3); }
    x.stroke(); x.restore();
  }
  let last = 0, t = 0;
  function frame(ts) {
    requestAnimationFrame(frame);
    if (document.hidden || ts - last < 33) return;         // ~30 fps, pauses in background tabs
    last = ts; t += 0.016;
    x.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.vy; f.x += Math.sin(t * f.sway + f.ph) * 0.35 * dpr; f.rot += 0.004;
      if (f.y > H + 12 * dpr) Object.assign(f, make(false));
      if (f.x > W + 10) f.x = -10; else if (f.x < -10) f.x = W + 10;
      if (f.star) star(f);
      else { x.beginPath(); x.fillStyle = `rgba(255,252,245,${f.a})`; x.arc(f.x, f.y, f.r, 0, 6.283); x.fill(); }
    }
  }
  size(); addEventListener("resize", size); requestAnimationFrame(frame);
})();
