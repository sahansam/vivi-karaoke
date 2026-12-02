/* Christmas touch for the homepage – Vivi Karaoke & Sound
   A string of lights + a small greeting bar ABOVE the page content.
   It never touches the logo. Runs 25 Nov – 6 Jan, then switches itself off. */
(function () {
  const now = new Date(), m = now.getMonth() + 1, d = now.getDate();
  if (!((m === 11 && d >= 25) || m === 12 || (m === 1 && d <= 6))) return;
  const newYear = (m === 12 && d >= 27) || m === 1;
  const text = newYear ? "Guten Rutsch &amp; ein frohes neues Jahr!" : "Frohe Weihnachten &amp; schöne Feiertage!";

  const css = `
  .xm{position:relative;z-index:2;text-align:center;padding:30px 16px 0;pointer-events:none;overflow:hidden}
  .xm-lights{position:absolute;left:0;top:0;height:32px;overflow:visible}
  .xm-bar{pointer-events:auto;display:inline-flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:center;
    margin:6px auto 0;padding:7px 16px;border-radius:999px;font-size:.9rem;font-weight:600;color:var(--cream,#fbf1dc);
    background:linear-gradient(90deg,rgba(150,20,40,.55),rgba(20,90,50,.55));border:1px solid rgba(227,184,88,.55);
    box-shadow:0 6px 22px rgba(0,0,0,.35)}
  .xm-bar a{color:var(--gold,#e3b858);font-weight:700;text-decoration:none;white-space:nowrap}
  .xm-bar a:hover{text-decoration:underline}
  .xm-b{animation:xm-tw 2.4s ease-in-out infinite}
  @keyframes xm-tw{0%,100%{opacity:1}50%{opacity:.35}}
  @media (prefers-reduced-motion:reduce){.xm-b{animation:none}}
  @media (min-width:960px){.xm{padding-top:36px}.xm-bar{font-size:1rem;padding:8px 20px}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  // string of lights as SVG, built for the real screen width so the bulbs stay round
  const cols = ["#e8453c", "#e3b858", "#3fae5a", "#f4f1e8", "#4a8fe0"];
  function lights() {
    const W = Math.max(320, document.documentElement.clientWidth), n = Math.max(8, Math.round(W / 46));
    let wire = "M0,6", bulbs = "";
    for (let i = 0; i < n; i++) {
      const x0 = i * W / n, x1 = (i + 1) * W / n, mx = (x0 + x1) / 2;
      wire += ` Q${mx},18 ${x1},6`;
      const c = cols[i % cols.length], delay = ((i * 0.37) % 2.4).toFixed(2);
      bulbs += `<g class="xm-b" style="animation-delay:${delay}s"><rect x="${mx - 2.5}" y="12" width="5" height="4" rx="1" fill="#2b2b2b"/>`
             + `<ellipse cx="${mx}" cy="21" rx="9" ry="11" fill="${c}" opacity=".18"/><ellipse cx="${mx}" cy="21" rx="4.2" ry="6" fill="${c}"/></g>`;
    }
    return `<svg class="xm-lights" viewBox="0 0 ${W} 32" width="${W}" height="32" aria-hidden="true"><path d="${wire}" fill="none" stroke="#1d3b26" stroke-width="1.6"/>${bulbs}</svg>`;
  }
  const box = document.createElement("div"); box.className = "xm";
  box.innerHTML = lights() + `<p class="xm-bar">🎄 ${text} <a href="#nextEvent">Nächste Karaoke-Abende ↓</a></p>`;
  let rw; addEventListener("resize", () => { clearTimeout(rw); rw = setTimeout(() => { box.querySelector(".xm-lights").outerHTML = lights(); }, 200); });

  const place = () => { const main = document.querySelector("main"); if (main && !document.querySelector(".xm")) main.parentNode.insertBefore(box, main); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", place); else place();
})();
