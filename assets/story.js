/* Shared helpers for the story pages: language switch, map projection and the scroll-driven steps. */
window.Story = (() => {
  /* ---- language (shared with the atlas through the same storage key) ---- */
  const KEY = "bihar-atlas";
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } };
  let lang = read().lang || "en";
  const listeners = [];
  function applyLang() {
    const r = document.documentElement;
    r.classList.toggle("l-hi", lang === "hi"); r.classList.toggle("l-en", lang !== "hi"); r.lang = lang;
    document.querySelectorAll(".langbtn").forEach(b => b.textContent = lang === "hi" ? "EN" : "हिं");
    listeners.forEach(f => f(lang));
  }
  function setLang(l) { lang = l; try { localStorage.setItem(KEY, JSON.stringify({ ...read(), lang })); } catch (e) {} applyLang(); }
  document.addEventListener("click", e => { if (e.target.closest(".langbtn")) setLang(lang === "hi" ? "en" : "hi"); });
  const tr = (en, hi) => lang === "hi" ? hi : en;

  /* ---- projection ---- */
  function projection([lon0, lat0, lon1, lat1], k = 120) {
    const cos = Math.cos((lat0 + lat1) / 2 * Math.PI / 180);
    const P = ([lon, lat]) => [(lon - lon0) * cos * k, (lat1 - lat) * k];
    const polys = g => g.type === "Polygon" ? [g.coordinates] : g.coordinates;
    const path = f => polys(f.geometry || f).map(p => p.map(r => "M" + r.map(c => P(c).map(v => v.toFixed(1)).join(",")).join("L") + "Z").join("")).join("");
    const line = pts => "M" + pts.map(c => P(c).map(v => v.toFixed(1)).join(",")).join("L");
    const centre = f => { // centroid of the largest ring
      let best = null, ba = 0;
      polys(f.geometry).forEach(p => { const r = p[0].map(P); let a = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += (r[j][0] + r[i][0]) * (r[j][1] - r[i][1]); if (Math.abs(a) > ba) { ba = Math.abs(a); best = r; } });
      let x = 0, y = 0, a = 0;
      for (let i = 0, j = best.length - 1; i < best.length; j = i++) { const c = best[j][0] * best[i][1] - best[i][0] * best[j][1]; a += c; x += (best[j][0] + best[i][0]) * c; y += (best[j][1] + best[i][1]) * c; }
      return [x / (3 * a), y / (3 * a)];
    };
    return { P, path, line, centre, w: (lon1 - lon0) * cos * k, h: (lat1 - lat0) * k };
  }

  /* ---- scroll steps: calls onStep(i) when a step reaches the middle of the screen ---- */
  function scrolly(root, onStep) {
    const steps = [...root.querySelectorAll(".step")];
    let cur = -1;
    const go = i => { if (i === cur) return; cur = i; steps.forEach((s, j) => s.classList.toggle("on", j === i)); onStep(i); };
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) go(steps.indexOf(e.target)); }), { rootMargin: "-62% 0px -33% 0px" });
    steps.forEach(s => io.observe(s));
    go(0);
    return { redraw: () => { const c = cur; cur = -1; go(Math.max(0, c)); } };
  }

  /* draws a line in, using stroke-dash animation */
  function drawIn(el, on = true) {
    const len = el.getTotalLength ? el.getTotalLength() : 1000;
    el.style.strokeDasharray = len; el.style.strokeDashoffset = on ? 0 : len;
  }

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  /* page scripts run after this file, so wait until they have registered their listeners */
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", applyLang); else setTimeout(applyLang);
  return { projection, scrolly, drawIn, esc, tr, onLang: f => listeners.push(f), get lang() { return lang; } };
})();
