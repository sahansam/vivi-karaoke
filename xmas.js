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
  @media (min-width:960px){.xm{padding-top:36px}.xm-bar{font-size:1rem;padding:8px 20px}}`
  + `.xm-deco{position:absolute;pointer-events:none;z-index:3}
  .xm-sprig-tl{left:-4.5%;top:-4.5%;width:24%;filter:drop-shadow(0 0 4px rgba(227,184,88,.35))}
  .xm-sprig-br{right:-3.5%;bottom:-4.5%;width:24%;transform:rotate(180deg);filter:drop-shadow(0 0 4px rgba(227,184,88,.35))}
  .xm-star{left:50%;top:-5.2%;width:9%;transform:translateX(-50%);filter:drop-shadow(0 0 6px rgba(255,214,130,.85)) drop-shadow(0 0 16px rgba(227,184,88,.45))}
  .xm-star svg{animation:xm-glow 3.2s ease-in-out infinite}
  @keyframes xm-glow{0%,100%{opacity:1}50%{opacity:.78}}
  @media (prefers-reduced-motion:reduce){.xm-star svg{animation:none}}`;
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


  // decorations on the logo FRAME only (corners + top edge) – the logo image itself is never touched
  // style: thin gold line-art fir sprigs with a few deep-red berries + one gold star, matching the gold marquee frame
  const sprig = `<svg viewBox="0 0 140 140" aria-hidden="true" fill="none" stroke-linecap="round">
    <defs><linearGradient id="xmg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dc9a"/><stop offset=".55" stop-color="#e3b858"/><stop offset="1" stop-color="#a8792b"/></linearGradient></defs>
    <g stroke="url(#xmg)" stroke-width="2.8">
      <path d="M10 10 C40 22 70 40 112 86"/>
      ${[[26,16],[40,23],[54,32],[67,42],[80,53],[92,64],[102,75]].map(([x,y],i)=>{const l=14-i*1.1;return `<path d="M${x} ${y} l${-l*0.35} ${l}"/><path d="M${x} ${y} l${l} ${-l*0.25}"/>`;}).join("")}
      <path d="M10 10 C22 40 40 70 86 112"/>
      ${[[16,26],[23,40],[32,54],[42,67],[53,80],[64,92],[75,102]].map(([x,y],i)=>{const l=14-i*1.1;return `<path d="M${x} ${y} l${l} ${-l*0.35}"/><path d="M${x} ${y} l${-l*0.25} ${l}"/>`;}).join("")}
    </g>
    <g><circle cx="16" cy="16" r="6.5" fill="#8e1626"/><circle cx="27" cy="11" r="5" fill="#a51d2f"/><circle cx="11" cy="27" r="5" fill="#a51d2f"/>
      <circle cx="14" cy="14" r="1.8" fill="#f6dc9a" opacity=".8"/><circle cx="25.5" cy="9.5" r="1.4" fill="#f6dc9a" opacity=".8"/><circle cx="9.5" cy="25.5" r="1.4" fill="#f6dc9a" opacity=".8"/></g>
  </svg>`;
  const star = `<svg viewBox="0 0 100 100" aria-hidden="true">
    <defs><radialGradient id="xms" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#fff6dc"/><stop offset=".45" stop-color="#f1cf7c"/><stop offset="1" stop-color="#b88a33"/></radialGradient></defs>
    <path d="M50 4 L61.8 36.2 L96 37.6 L69 58.8 L78.4 92 L50 72.6 L21.6 92 L31 58.8 L4 37.6 L38.2 36.2 Z" fill="url(#xms)" stroke="#7a5418" stroke-width="2" stroke-linejoin="round"/>
    <path d="M50 18 L50 62 M30 44 L70 44" stroke="#fff6dc" stroke-width="1.2" opacity=".35"/>
  </svg>`;
  const deco = () => {
    const mq = document.getElementById("marquee"); if (!mq || mq.querySelector(".xm-deco")) return;
    const mk = (cls, svg) => { const d = document.createElement("div"); d.className = "xm-deco " + cls; d.innerHTML = svg; mq.appendChild(d); };
    mk("xm-sprig-tl", sprig);
    mk("xm-sprig-br", sprig.replace('id="xmg"', 'id="xmg2"').replace("url(#xmg)", "url(#xmg2)"));
    mk("xm-star", star);
  };

  const place = () => { const main = document.querySelector("main"); if (main && !document.querySelector(".xm")) main.parentNode.insertBefore(box, main); deco(); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", place); else place();
})();
