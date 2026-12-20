/* Bihar Atlas app. Plain script, no libraries. Data comes from data/geo.js and data/facts.js. */
{
const B = window.BIHAR, GEO = window.BIHAR_GEO;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = n => Number(n).toLocaleString("en-IN");

/* ---------- UI strings ---------- */
const T = {
  en: { home: "Home", map: "Map", districts: "Districts", study: "Study", revise: "Revise", lang: "हिं",
    title: "Bihar Atlas", tag: "Districts, rivers, heritage and people of Bihar, in English and हिंदी",
    layers: "Layers", labels: "District names", colour: "Colour districts by",
    mapTitle: "38 districts in 9 divisions", mapHint: "Click a district or a marker. Drag to pan.",
    division: "Division", language: "Language region", population: "Population", area: "Area (km²)",
    density: "Density (per km²)", literacy: "Literacy (%)", sexRatio: "Sex ratio (F per 1,000 M)",
    hq: "Headquarters", rank: "Rank", of38: "of 38", stateAvg: "State average", inside: "On the map in this district",
    none: "No marked places in this district yet.", pick: "Pick a district",
    pickHint: "Click any district on the map to see its Census 2011 profile and the places marked inside it.",
    alld: "All 38 districts", allsub: "Census 2011 figures. Click a row to open that district on the map.",
    search: "Search a district, HQ or division", name: "District",
    credit: "Boundaries © OpenStreetMap contributors (ODbL), approximate. River lines are sketches.",
    foot: "District figures: Census of India 2011. Positions of places are approximate and river courses are simplified. Boundaries © OpenStreetMap contributors (ODbL). Check important facts against official sources before an exam.",
    sAt: "Bihar at a glance", sRec: "Records and extremes", sRecSub: "Worked out from the Census 2011 district figures. Tap one to see it on the map.",
    sDiv: "Population by division", sLang: "Language regions", sSym: "State symbols", sConf: "Commonly confused",
    sTime: "Timeline", sChain: "Cause and effect", lsArea: "km² area", lsPop: "people (2011)", lsDen: "per km², highest of any state",
    lsLit: "% literacy, lowest of any state", lsSex: "females per 1,000 males", lsAdm: "districts · 9 divisions",
    lsLeg: "MLAs · 75 MLCs", lsMP: "Lok Sabha · 16 Rajya Sabha seats",
    largest: "Largest by area", smallest: "Smallest by area", most: "Most populous", least: "Least populous",
    dense: "Most densely populated", sparse: "Least densely populated", litHi: "Highest literacy", litLo: "Lowest literacy",
    sexHi: "Highest sex ratio", sexLo: "Lowest sex ratio",
    qTitle: "Map quiz", qFind: "Find this district", qName: "Name the highlighted district",
    qModeFind: "Find on map", qModeName: "Name it", qStart: "Start 10 questions", qNext: "Next",
    qRight: "Correct!", qWrong: "Not quite. It was", qScore: "Score", qDone: "Round finished", qAgain: "Play again",
    qIntro: "Two ways to revise: find a named district on the map, or name the district that lights up. Each round has 10 questions.",
    qDiv: "Limit to division", all: "All of Bihar", ramsar: "Ramsar", unesco: "UNESCO", in: "in" },
  hi: { home: "मुखपृष्ठ", map: "मानचित्र", districts: "जिले", study: "अध्ययन", revise: "दोहराएँ", lang: "EN",
    title: "बिहार एटलस", tag: "बिहार के जिले, नदियाँ, धरोहर और लोग, हिंदी व English में",
    layers: "परतें", labels: "जिलों के नाम", colour: "जिलों का रंग इस आधार पर",
    mapTitle: "9 प्रमंडलों में 38 जिले", mapHint: "किसी जिले या चिह्न पर क्लिक करें। खिसकाने के लिए खींचें।",
    division: "प्रमंडल", language: "भाषा क्षेत्र", population: "जनसंख्या", area: "क्षेत्रफल (वर्ग किमी)",
    density: "घनत्व (प्रति वर्ग किमी)", literacy: "साक्षरता (%)", sexRatio: "लिंगानुपात (प्रति 1,000 पुरुष)",
    hq: "मुख्यालय", rank: "स्थान", of38: "38 में", stateAvg: "राज्य औसत", inside: "इस जिले में चिह्नित स्थान",
    none: "इस जिले में अभी कोई स्थान चिह्नित नहीं।", pick: "एक जिला चुनें",
    pickHint: "किसी भी जिले पर क्लिक करें और उसकी जनगणना 2011 प्रोफ़ाइल व उसमें चिह्नित स्थान देखें।",
    alld: "सभी 38 जिले", allsub: "जनगणना 2011 के आँकड़े। मानचित्र पर देखने के लिए पंक्ति पर क्लिक करें।",
    search: "जिला, मुख्यालय या प्रमंडल खोजें", name: "जिला",
    credit: "सीमाएँ © OpenStreetMap योगदानकर्ता (ODbL), अनुमानित। नदियों की रेखाएँ रेखाचित्र हैं।",
    foot: "जिला आँकड़े: भारत की जनगणना 2011। स्थानों की स्थिति अनुमानित है और नदियों के मार्ग सरलीकृत हैं। सीमाएँ © OpenStreetMap योगदानकर्ता (ODbL)। परीक्षा से पहले महत्वपूर्ण तथ्य आधिकारिक स्रोतों से जाँच लें।",
    sAt: "एक नज़र में बिहार", sRec: "रिकॉर्ड और चरम", sRecSub: "जनगणना 2011 के जिला आँकड़ों से निकाले गए। मानचित्र पर देखने के लिए टैप करें।",
    sDiv: "प्रमंडलवार जनसंख्या", sLang: "भाषा क्षेत्र", sSym: "राजकीय प्रतीक", sConf: "अक्सर भ्रमित करने वाले",
    sTime: "समयरेखा", sChain: "कारण और प्रभाव", lsArea: "वर्ग किमी क्षेत्रफल", lsPop: "जनसंख्या (2011)", lsDen: "प्रति वर्ग किमी, सभी राज्यों में सर्वाधिक",
    lsLit: "% साक्षरता, सभी राज्यों में न्यूनतम", lsSex: "महिलाएँ प्रति 1,000 पुरुष", lsAdm: "जिले · 9 प्रमंडल",
    lsLeg: "विधायक · 75 विधान पार्षद", lsMP: "लोकसभा · 16 राज्यसभा सीटें",
    largest: "क्षेत्रफल में सबसे बड़ा", smallest: "क्षेत्रफल में सबसे छोटा", most: "सर्वाधिक जनसंख्या", least: "न्यूनतम जनसंख्या",
    dense: "सर्वाधिक घनत्व", sparse: "न्यूनतम घनत्व", litHi: "सर्वाधिक साक्षरता", litLo: "न्यूनतम साक्षरता",
    sexHi: "सर्वाधिक लिंगानुपात", sexLo: "न्यूनतम लिंगानुपात",
    qTitle: "मानचित्र प्रश्नोत्तरी", qFind: "यह जिला खोजें", qName: "चमकते जिले का नाम बताएँ",
    qModeFind: "मानचित्र पर खोजें", qModeName: "नाम बताएँ", qStart: "10 प्रश्न शुरू करें", qNext: "अगला",
    qRight: "सही!", qWrong: "गलत। सही उत्तर था", qScore: "अंक", qDone: "दौर पूरा", qAgain: "फिर खेलें",
    qIntro: "दोहराने के दो तरीके: नाम दिए जिले को मानचित्र पर खोजें, या चमकते जिले का नाम बताएँ। हर दौर में 10 प्रश्न।",
    qDiv: "प्रमंडल तक सीमित", all: "पूरा बिहार", ramsar: "रामसर", unesco: "यूनेस्को", in: "जिला:" }
};

/* ---------- state ---------- */
let saved = {};
try { saved = JSON.parse(localStorage.getItem("bihar-atlas") || "{}"); } catch (e) {}
const S = {
  lang: saved.lang || "en", colorBy: saved.colorBy || "division", sel: null, feat: null,
  layers: saved.layers || Object.fromEntries(B.layers.map(l => [l.id, l.on])), labels: saved.labels ?? true
};
const t = k => T[S.lang][k] ?? T.en[k];
const L = o => S.lang === "hi" ? (o.hi || o.en || o.id) : (o.en || o.id);
const persist = () => { try { localStorage.setItem("bihar-atlas", JSON.stringify({ lang: S.lang, colorBy: S.colorBy, layers: S.layers, labels: S.labels })); } catch (e) {} };

/* ---------- districts ---------- */
const divColor = Object.fromEntries(B.divisions.map(d => [d.id, d.color]));
const divHi = Object.fromEntries(B.divisions.map(d => [d.id, d.hi]));
const langInfo = Object.fromEntries(B.languages.map(l => [l.id, l]));
const D = B.districtRows.trim().split("\n").map(r => {
  const [name, hi, div, hq, hqHi, pop, area, lit, sex, lang] = r.split("|");
  return { name, hi, div, hq, hqHi, population: +pop, area: +area, literacy: +lit, sexRatio: +sex, lang, density: Math.round(+pop / +area) };
});
const byName = Object.fromEntries(D.map(d => [d.name, d]));
const dName = d => S.lang === "hi" ? d.hi : d.name;
const METRICS = ["population", "area", "density", "literacy", "sexRatio"];
const rankOf = {};
METRICS.forEach(m => { [...D].sort((a, b) => b[m] - a[m]).forEach((d, i) => { (rankOf[d.name] ??= {})[m] = i + 1; }); });

/* ---------- projection ---------- */
const K = 160, COS = Math.cos(25.9 * Math.PI / 180), LON0 = 83.25, LAT0 = 27.6;
const P = ([lon, lat]) => [((lon - LON0) * COS * K), ((LAT0 - lat) * K)];
const W = (88.35 - LON0) * COS * K, H = (LAT0 - 24.25) * K;
const polys = f => f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
const pathOf = f => polys(f).map(p => p.map(r => "M" + r.map(c => P(c).map(v => v.toFixed(1)).join(",")).join("L") + "Z").join("")).join("");
function ringArea(r) { let a = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += (r[j][0] + r[i][0]) * (r[j][1] - r[i][1]); return a / 2; }
function centroid(f) {
  let best = null, ba = 0;
  polys(f).forEach(p => { const pr = p[0].map(P); const a = Math.abs(ringArea(pr)); if (a > ba) { ba = a; best = pr; } });
  let x = 0, y = 0, a = 0;
  for (let i = 0, j = best.length - 1; i < best.length; j = i++) {
    const c = best[j][0] * best[i][1] - best[i][0] * best[j][1]; a += c; x += (best[j][0] + best[i][0]) * c; y += (best[j][1] + best[i][1]) * c;
  }
  return [x / (3 * a), y / (3 * a)];
}
function inRing(pt, r) { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [xi, yi] = r[i], [xj, yj] = r[j]; if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi) c = !c; } return c; }
const contains = (f, pt) => polys(f).some(p => inRing(pt, p[0]) && !p.slice(1).some(h => inRing(pt, h)));
const FEAT = GEO.features.filter(f => byName[f.properties.name]);
FEAT.forEach(f => { f.c = centroid(f); f.d = pathOf(f); });
const districtAt = pt => FEAT.find(f => contains(f, pt))?.properties.name || null;

/* every marked place, with the district it falls in */
const PLACES = [];
B.layers.forEach(l => { if (l.kind === "point") l.items.forEach((it, i) => PLACES.push({ ...it, layer: l, key: l.id + i, district: districtAt(it.p) })); });

/* ---------- colour scales ---------- */
const RAMP = ["#fff1c4", "#f9cf6a", "#f0a030", "#dd6a22", "#c8281e", "#7d1410"];
function rampColor(v, lo, hi) { const x = Math.max(0, Math.min(1, (v - lo) / (hi - lo || 1))) * (RAMP.length - 1); const i = Math.floor(x), f = x - i; if (i >= RAMP.length - 1) return RAMP.at(-1); return mix(RAMP[i], RAMP[i + 1], f); }
function mix(a, b, f) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), Bc = p(b); return "#" + A.map((v, i) => Math.round(v + (Bc[i] - v) * f).toString(16).padStart(2, "0")).join(""); }
function fillFor(d) {
  if (S.colorBy === "division") return divColor[d.div];
  if (S.colorBy === "language") return langInfo[d.lang].color;
  const vals = D.map(x => x[S.colorBy]); return rampColor(d[S.colorBy], Math.min(...vals), Math.max(...vals));
}

/* ---------- map drawing ---------- */
const NS = "http://www.w3.org/2000/svg";
function makeMap(svg, withLayers) {
  svg.setAttribute("viewBox", `0 0 ${W.toFixed(0)} ${H.toFixed(0)}`);
  svg.innerHTML = `<g class="dg">${FEAT.map(f => `<path class="d" data-n="${esc(f.properties.name)}" d="${f.d}"><title>${esc(f.properties.name)}</title></path>`).join("")}</g>` +
    (withLayers ? `<g class="rg"></g><g class="lg"></g><g class="pg"></g>` : "");
}
const svg = $("amap");
makeMap(svg, true);

function drawMap() {
  svg.querySelectorAll(".d").forEach(p => { const d = byName[p.dataset.n]; p.style.fill = fillFor(d); p.classList.toggle("sel", S.sel === d.name); p.querySelector("title").textContent = dName(d); });
  const riv = B.layers.find(l => l.id === "rivers");
  svg.querySelector(".rg").innerHTML = S.layers.rivers ? riv.items.map(r => {
    const pts = r.p.map(P); const m = pts[Math.floor(pts.length / 2)];
    return `<path class="rv" stroke-width="${r.w}" d="M${pts.map(p => p.map(v => v.toFixed(1)).join(",")).join("L")}"><title>${esc(L(r))}</title></path><text class="rvl" x="${(m[0] + 4).toFixed(1)}" y="${(m[1] - 4).toFixed(1)}">${esc(L(r))}</text>`;
  }).join("") : "";
  svg.querySelector(".lg").innerHTML = S.labels ? FEAT.map(f => `<text class="lbl" x="${f.c[0].toFixed(1)}" y="${f.c[1].toFixed(1)}">${esc(dName(byName[f.properties.name]))}</text>`).join("") : "";
  svg.querySelector(".pg").innerHTML = PLACES.filter(p => S.layers[p.layer.id]).map(p => {
    const [x, y] = P(p.p);
    return `<circle class="pt${S.feat === p.key ? " sel" : ""}" data-k="${p.key}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" fill="${p.layer.color}" tabindex="0"><title>${esc(L(p))}</title></circle>`;
  }).join("");
  drawLegend();
}

function drawLegend() {
  const lg = $("legend");
  if (S.colorBy === "division") lg.innerHTML = B.divisions.map(d => `<span class="k"><span class="sw" style="background:${d.color}"></span>${esc(S.lang === "hi" ? d.hi : d.id)}</span>`).join("");
  else if (S.colorBy === "language") lg.innerHTML = B.languages.map(l => `<span class="k"><span class="sw" style="background:${l.color}"></span>${esc(L(l))}</span>`).join("") + `<span class="hint">${S.lang === "hi" ? "मोटे तौर पर" : "Broad, approximate regions"}</span>`;
  else { const v = D.map(x => x[S.colorBy]); lg.innerHTML = `<span>${fmt(Math.min(...v))}</span><span class="ramp" style="background:linear-gradient(90deg,${RAMP.join(",")})"></span><span>${fmt(Math.max(...v))}</span><span class="hint">${esc(t(S.colorBy))}</span>`; }
}

/* ---------- controls ---------- */
function drawControls() {
  $("layerList").innerHTML = B.layers.map(l => `<label class="row"><input type="checkbox" id="lyr-${l.id}" data-l="${l.id}" ${S.layers[l.id] ? "checked" : ""}><span class="sw${l.kind === "line" ? " ln" : ""}" style="background:${l.color}"></span><span>${esc(L(l))} <span class="hint">${l.items.length}</span></span></label>`).join("");
  $("colorBy").innerHTML = ["division", "language", ...METRICS].map(k => `<option value="${k}" ${S.colorBy === k ? "selected" : ""}>${esc(t(k))}</option>`).join("");
  $("lyr-labels").checked = S.labels;
}
$("layerList").addEventListener("change", e => { const id = e.target.dataset.l; if (!id) return; S.layers[id] = e.target.checked; persist(); drawMap(); });
$("lyr-labels").addEventListener("change", e => { S.labels = e.target.checked; persist(); drawMap(); });
$("colorBy").addEventListener("change", e => { S.colorBy = e.target.value; persist(); drawMap(); });

/* ---------- profile ---------- */
function metricRow(d, m, unit = "") {
  const vals = D.map(x => x[m]), max = Math.max(...vals);
  const st = { population: B.state.population / 38, area: B.state.area / 38, density: B.state.density, literacy: B.state.literacy, sexRatio: B.state.sexRatio }[m];
  const lo = m === "literacy" ? 40 : m === "sexRatio" ? 850 : 0, hi = m === "literacy" ? 80 : m === "sexRatio" ? 1050 : max;
  const pc = v => Math.max(0, Math.min(100, (v - lo) / (hi - lo) * 100));
  const avgLabel = (m === "population" || m === "area") ? (S.lang === "hi" ? "औसत जिला" : "average district") : t("stateAvg");
  return `<div class="metric"><span>${esc(t(m))}</span><span class="rk">${t("rank")} ${rankOf[d.name][m]} ${t("of38")}</span>
    <b>${fmt(d[m])}${unit}</b><span class="rk">${esc(avgLabel)}: ${fmt(m === "literacy" ? st : Math.round(st))}</span>
    <div class="bar" aria-hidden="true"><i style="width:${pc(d[m])}%"></i><s style="left:${pc(st)}%"></s></div></div>`;
}
function drawProfile() {
  const el = $("profile");
  const place = S.feat && PLACES.find(p => p.key === S.feat);
  const d = S.sel && byName[S.sel];
  let html = "";
  if (place) {
    html += `<div class="chip" style="background:${place.layer.color}">${esc(L(place.layer))}</div>${place.tag ? `<div class="chip" style="background:#1d1410">${esc(place.tag === "Ramsar" ? t("ramsar") : place.tag === "UNESCO" ? t("unesco") : place.tag)}</div>` : ""}
      <h2 style="font-size:24px;margin:6px 0">${esc(L(place))}</h2><p style="margin:0 0 6px">${esc(place.d)}</p>
      ${place.district ? `<p class="hint">${esc(t("in"))} ${esc(dName(byName[place.district]))}</p>` : ""}<hr style="border:0;border-top:1px solid var(--line);margin:14px 0">`;
  }
  if (!d) { el.innerHTML = html + `<h2>${esc(t("pick"))}</h2><p class="hint">${esc(t("pickHint"))}</p>`; return; }
  const li = langInfo[d.lang];
  const here = PLACES.filter(p => p.district === d.name);
  html += `<div class="pname">${esc(dName(d))}</div>
    <div class="psub">${esc(S.lang === "hi" ? d.name : d.hi)} · ${esc(t("hq"))}: ${esc(S.lang === "hi" ? d.hqHi : d.hq)}</div>
    <span class="chip" style="background:${divColor[d.div]}">${esc(t("division"))}: ${esc(S.lang === "hi" ? divHi[d.div] : d.div)}</span>
    <span class="chip" style="background:${li.color}">${esc(L(li))}</span>
    ${metricRow(d, "population")}${metricRow(d, "area")}${metricRow(d, "density")}${metricRow(d, "literacy", "%")}${metricRow(d, "sexRatio")}
    <h3>${esc(t("inside"))}</h3>
    ${here.length ? `<ul class="flist">${here.map(p => `<li><span class="sw" style="display:inline-block;vertical-align:-2px;margin-inline-end:6px;background:${p.layer.color}"></span><button type="button" data-k="${p.key}">${esc(L(p))}</button></li>`).join("")}</ul>` : `<p class="hint">${esc(t("none"))}</p>`}`;
  el.innerHTML = html;
}
$("profile").addEventListener("click", e => { const k = e.target.dataset?.k; if (k) { S.feat = k; drawMap(); drawProfile(); } });

function selectDistrict(name, fromMap) { S.sel = name; S.feat = null; drawMap(); drawProfile(); if (!fromMap && innerWidth < 1150) $("profile").scrollIntoView({ behavior: "smooth", block: "start" }); }

/* ---------- pan & zoom (viewBox) ---------- */
function panZoom(el, onClick) {
  let vb = [0, 0, W, H], drag = null, moved = false;
  const set = () => el.setAttribute("viewBox", vb.map(v => v.toFixed(1)).join(" "));
  const zoom = (f, cx = vb[0] + vb[2] / 2, cy = vb[1] + vb[3] / 2) => {
    const nw = Math.min(W * 1.2, Math.max(W / 8, vb[2] / f)), k = nw / vb[2];
    vb = [cx - (cx - vb[0]) * k, cy - (cy - vb[1]) * k, nw, vb[3] * k]; set();
  };
  const toSvg = e => { const r = el.getBoundingClientRect(); return [vb[0] + (e.clientX - r.left) / r.width * vb[2], vb[1] + (e.clientY - r.top) / r.height * vb[3]]; };
  el.addEventListener("wheel", e => { e.preventDefault(); const [x, y] = toSvg(e); zoom(e.deltaY < 0 ? 1.25 : 0.8, x, y); }, { passive: false });
  el.addEventListener("pointerdown", e => { drag = { x: e.clientX, y: e.clientY, vb: [...vb] }; moved = false; });
  el.addEventListener("pointermove", e => {
    if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!moved && Math.hypot(dx, dy) < 5) return;
    if (!moved) { moved = true; el.setPointerCapture(e.pointerId); el.classList.add("drag"); }
    const r = el.getBoundingClientRect();
    vb = [drag.vb[0] - dx / r.width * vb[2], drag.vb[1] - dy / r.height * vb[3], vb[2], vb[3]]; set();
  });
  const end = e => { if (drag && !moved) onClick(e); drag = null; el.classList.remove("drag"); };
  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", () => { drag = null; el.classList.remove("drag"); });
  return { zoom, reset: () => { vb = [0, 0, W, H]; set(); } };
}
const pz = panZoom(svg, e => {
  const el = document.elementFromPoint(e.clientX, e.clientY);
  if (el?.classList.contains("pt")) { S.feat = el.dataset.k; const p = PLACES.find(x => x.key === S.feat); S.sel = p.district; drawMap(); drawProfile(); }
  else if (el?.classList.contains("d")) selectDistrict(el.dataset.n, true);
});
$("zin").addEventListener("click", () => pz.zoom(1.4));
$("zout").addEventListener("click", () => pz.zoom(1 / 1.4));
$("zreset").addEventListener("click", () => pz.reset());
svg.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("pt")) { e.preventDefault(); S.feat = e.target.dataset.k; S.sel = PLACES.find(x => x.key === S.feat).district; drawMap(); drawProfile(); } });

/* ---------- districts table ---------- */
let sortKey = "name";
function drawTable() {
  const keys = ["name", "population", "area", "density", "literacy", "sexRatio"];
  $("sort").innerHTML = keys.map(k => `<option value="${k}" ${k === sortKey ? "selected" : ""}>${esc(k === "name" ? t("name") : t(k))}</option>`).join("");
  $("q").placeholder = t("search");
  const q = $("q").value.trim().toLowerCase();
  const rows = D.filter(d => !q || [d.name, d.hi, d.hq, d.hqHi, d.div, divHi[d.div]].some(s => s.toLowerCase().includes(q)))
    .sort((a, b) => sortKey === "name" ? a.name.localeCompare(b.name) : b[sortKey] - a[sortKey]);
  $("dtable").innerHTML = `<thead><tr><th>${esc(t("name"))}</th><th>${esc(t("division"))}</th><th>${esc(t("hq"))}</th><th class="n">${esc(t("population"))}</th><th class="n">${esc(t("area"))}</th><th class="n">${esc(t("density"))}</th><th class="n">${esc(t("literacy"))}</th><th class="n">${esc(t("sexRatio"))}</th></tr></thead><tbody>` +
    rows.map(d => `<tr data-n="${esc(d.name)}" tabindex="0"><td><b>${esc(dName(d))}</b></td><td><span class="sw" style="display:inline-block;vertical-align:-2px;margin-inline-end:6px;background:${divColor[d.div]}"></span>${esc(S.lang === "hi" ? divHi[d.div] : d.div)}</td><td>${esc(S.lang === "hi" ? d.hqHi : d.hq)}</td><td class="n">${fmt(d.population)}</td><td class="n">${fmt(d.area)}</td><td class="n">${fmt(d.density)}</td><td class="n">${d.literacy.toFixed(2)}</td><td class="n">${fmt(d.sexRatio)}</td></tr>`).join("") + "</tbody>";
}
$("q").addEventListener("input", drawTable);
$("sort").addEventListener("change", e => { sortKey = e.target.value; drawTable(); });
const openRow = tr => { if (!tr) return; location.hash = "map"; selectDistrict(tr.dataset.n); };
$("dtable").addEventListener("click", e => openRow(e.target.closest("tr[data-n]")));
$("dtable").addEventListener("keydown", e => { if (e.key === "Enter") openRow(e.target.closest("tr[data-n]")); });
addEventListener("claude:export", e => e.detail.setRows("#dtable", D.map(d => ({ District: d.name, Hindi: d.hi, Division: d.div, HQ: d.hq, Population: d.population, "Area km²": d.area, Density: d.density, "Literacy %": d.literacy, "Sex ratio": d.sexRatio }))));

/* ---------- study ---------- */
function drawStudy() {
  const st = B.state, ext = (m, hi) => [...D].sort((a, b) => hi ? b[m] - a[m] : a[m] - b[m])[0];
  const recs = [["largest", "area", 1, " km²"], ["smallest", "area", 0, " km²"], ["most", "population", 1, ""], ["least", "population", 0, ""],
    ["dense", "density", 1, "/km²"], ["sparse", "density", 0, "/km²"], ["litHi", "literacy", 1, "%"], ["litLo", "literacy", 0, "%"], ["sexHi", "sexRatio", 1, ""], ["sexLo", "sexRatio", 0, ""]]
    .map(([k, m, hi, u]) => { const d = ext(m, hi); return `<button type="button" data-n="${esc(d.name)}"><small>${esc(t(k))}</small><strong>${esc(dName(d))}</strong><span class="muted">${fmt(d[m])}${u}</span></button>`; }).join("");
  const divPop = B.divisions.map(v => ({ ...v, pop: D.filter(d => d.div === v.id).reduce((s, d) => s + d.population, 0), n: D.filter(d => d.div === v.id).length })).sort((a, b) => b.pop - a.pop);
  const maxP = divPop[0].pop;
  const H2 = s => `<h2>${esc(s)}</h2>`;
  $("v-study").innerHTML = `
    <h2 style="font-size:clamp(28px,3.4vw,40px)">${esc(t("sAt"))}</h2>
    <div class="hero">
      <div><b>${fmt(st.area)}</b><span>${esc(t("lsArea"))}</span></div>
      <div><b>${(st.population / 1e7).toFixed(2)} ${S.lang === "hi" ? "करोड़" : "crore"}</b><span>${esc(t("lsPop"))}</span></div>
      <div><b>${fmt(st.density)}</b><span>${esc(t("lsDen"))}</span></div>
      <div><b>${st.literacy.toFixed(2)}</b><span>${esc(t("lsLit"))}</span></div>
      <div><b>${st.sexRatio}</b><span>${esc(t("lsSex"))}</span></div>
      <div><b>38</b><span>${esc(t("lsAdm"))}</span></div>
      <div><b>243</b><span>${esc(t("lsLeg"))}</span></div>
      <div><b>40</b><span>${esc(t("lsMP"))}</span></div>
    </div>
    <div class="two">
      <div class="panel">${H2(t("sRec"))}<p class="hint" style="margin-top:0">${esc(t("sRecSub"))}</p><div class="rec" id="recs">${recs}</div></div>
      <div class="panel">${H2(t("sDiv"))}<div class="hb">${divPop.map(v => `<span>${esc(S.lang === "hi" ? v.hi : v.id)} <span class="hint">(${v.n})</span></span><span class="t" style="width:${(v.pop / maxP * 100).toFixed(1)}%;background:${v.color}"></span><span class="hint">${(v.pop / 1e5).toFixed(1)} ${S.lang === "hi" ? "लाख" : "lakh"}</span>`).join("")}</div>
        <h2 style="margin-top:22px">${esc(t("sLang"))}</h2>${B.languages.map(l => `<div class="pair"><span class="sw" style="display:inline-block;vertical-align:-2px;margin-inline-end:8px;background:${l.color}"></span><b>${esc(L(l))}</b> · ${esc(l.note)}</div>`).join("")}</div>
    </div>
    <div class="two">
      <div class="panel">${H2(t("sConf"))}${B.confused.map(c => `<div class="pair"><b>${esc(c.a)}</b> vs <b>${esc(c.b)}</b><br>${esc(S.lang === "hi" ? c.rh : c.rule)}</div>`).join("")}</div>
      <div class="panel">${H2(t("sTime"))}<ul class="tl">${B.timeline.map(e => `<li><b>${esc(e.y)}</b><span>${esc(L(e))}</span></li>`).join("")}</ul></div>
    </div>
    <div class="two">
      <div class="panel">${H2(t("sSym"))}<div class="sym">${B.symbols.map(s => `<div><small>${esc(L(s))}</small><b>${esc(S.lang === "hi" ? s.vh : s.v)}</b></div>`).join("")}</div></div>
      <div class="panel">${H2(t("sChain"))}${B.chains.map(c => `<div class="chain">${esc(L(c))}</div>`).join("")}</div>
    </div>`;
}
$("v-study").addEventListener("click", e => { const b = e.target.closest("#recs button"); if (b) { location.hash = "map"; selectDistrict(b.dataset.n); } });

/* ---------- revise (quiz) ---------- */
const qsvg = $("qmap");
makeMap(qsvg, false);
const Q = { mode: "find", div: "all", n: 0, score: 0, list: [], cur: null, answered: false, done: false, started: false };
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function qPool() { return D.filter(d => Q.div === "all" || d.div === Q.div); }
function qStart() { Q.list = shuffle(qPool().map(d => d.name)).slice(0, 10); Q.n = 0; Q.score = 0; Q.started = true; Q.done = false; qAsk(); }
function qAsk() {
  Q.cur = Q.list[Q.n]; Q.answered = false;
  if (Q.mode === "name") { const others = shuffle(qPool().filter(d => d.name !== Q.cur)).slice(0, 3).map(d => d.name); Q.opts = shuffle([Q.cur, ...others]); }
  qDraw();
}
function qAnswer(name) {
  if (Q.answered || Q.done) return; Q.answered = true; Q.picked = name;
  if (name === Q.cur) Q.score++;
  qDraw();
}
function qNext() { Q.n++; if (Q.n >= Q.list.length) { Q.done = true; qDraw(); } else qAsk(); }
function qDraw() {
  qsvg.querySelectorAll(".d").forEach(p => {
    const n = p.dataset.n, d = byName[n];
    p.classList.remove("q-ok", "q-bad", "q-show");
    p.style.fill = (Q.div === "all" || d.div === Q.div) ? "var(--land)" : "light-dark(#e2d6c0,#1c1511)";
    p.querySelector("title").textContent = Q.answered || !Q.started ? dName(d) : "";
    if (!Q.started || Q.done) return;
    if (Q.mode === "name" && n === Q.cur && !Q.answered) p.classList.add("q-show");
    if (Q.answered) { if (n === Q.cur) p.classList.add("q-ok"); else if (n === Q.picked) p.classList.add("q-bad"); }
  });
  const divOpts = `<option value="all">${esc(t("all"))}</option>` + B.divisions.map(v => `<option value="${v.id}" ${Q.div === v.id ? "selected" : ""}>${esc(S.lang === "hi" ? v.hi : v.id)}</option>`).join("");
  let body = "";
  if (!Q.started) body = `<p>${esc(t("qIntro"))}</p>`;
  else if (Q.done) body = `<p class="qbig">${Q.score} / ${Q.list.length}</p><p>${esc(t("qDone"))}</p>`;
  else {
    const d = byName[Q.cur];
    body = `<p class="score">${esc(t("qScore"))}: ${Q.score} · ${Q.n + 1} / ${Q.list.length}</p>` +
      (Q.mode === "find" ? `<p style="margin:0">${esc(t("qFind"))}</p><p class="qbig">${esc(dName(d))}</p>` :
        `<p style="margin:0">${esc(t("qName"))}</p><div class="opts">${Q.opts.map(o => `<button type="button" data-o="${esc(o)}" ${Q.answered ? "disabled" : ""}>${esc(dName(byName[o]))}</button>`).join("")}</div>`) +
      (Q.answered ? `<p style="font-weight:800;color:${Q.picked === Q.cur ? "#2f9d4c" : "var(--redInk)"}">${Q.picked === Q.cur ? esc(t("qRight")) : esc(t("qWrong")) + " " + esc(dName(d))}</p>
        <p class="hint">${esc(t("division"))}: ${esc(S.lang === "hi" ? divHi[d.div] : d.div)} · ${esc(t("hq"))}: ${esc(S.lang === "hi" ? d.hqHi : d.hq)}</p>
        <button class="btn" type="button" id="qnext">${esc(t("qNext"))}</button>` : "");
  }
  $("qpanel").innerHTML = `<h2>${esc(t("qTitle"))}</h2>
    <label class="row"><input type="radio" name="qm" id="qm-find" value="find" ${Q.mode === "find" ? "checked" : ""}>${esc(t("qModeFind"))}</label>
    <label class="row"><input type="radio" name="qm" id="qm-name" value="name" ${Q.mode === "name" ? "checked" : ""}>${esc(t("qModeName"))}</label>
    <p style="margin:8px 0 4px"><label for="qdiv">${esc(t("qDiv"))}</label></p><select id="qdiv">${divOpts}</select>
    <div style="margin-top:14px">${body}</div>
    ${!Q.started || Q.done ? `<p><button class="btn" type="button" id="qgo">${esc(Q.done ? t("qAgain") : t("qStart"))}</button></p>` : ""}`;
}
$("qpanel").addEventListener("click", e => {
  if (e.target.id === "qgo") qStart();
  else if (e.target.id === "qnext") qNext();
  else if (e.target.dataset?.o) qAnswer(e.target.dataset.o);
});
$("qpanel").addEventListener("change", e => {
  if (e.target.name === "qm") { Q.mode = e.target.value; Q.started = false; Q.done = false; qDraw(); }
  if (e.target.id === "qdiv") { Q.div = e.target.value; Q.started = false; Q.done = false; qDraw(); }
});
qsvg.addEventListener("click", e => { const p = e.target.closest(".d"); if (!p || !Q.started || Q.done || Q.mode !== "find") return; const d = byName[p.dataset.n]; if (Q.div !== "all" && d.div !== Q.div) return; qAnswer(p.dataset.n); });

/* ---------- language & routing ---------- */
function applyLang() {
  document.documentElement.lang = S.lang;
  $("t-title").firstChild.nodeValue = t("title");
  const ids = { "t-tag": "tag", "n-home": "home", "n-map": "map", "n-districts": "districts", "n-study": "study", "n-revise": "revise", lang: "lang", "t-layers": "layers", "t-labels": "labels", "t-colour": "colour", mapTitle: "mapTitle", mapHint: "mapHint", "t-alld": "alld", "t-allsub": "allsub", "t-foot": "foot" };
  for (const [id, k] of Object.entries(ids)) $(id).textContent = t(k);
  $("t-credit").innerHTML = S.lang === "hi" ? `सीमाएँ © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap योगदानकर्ता</a> (ODbL), अनुमानित। नदियों की रेखाएँ रेखाचित्र हैं।` : `Boundaries © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> (ODbL), approximate. River lines are sketches.`;
  drawControls(); drawMap(); drawProfile(); drawTable(); drawStudy(); qDraw();
}
$("lang").addEventListener("click", () => { S.lang = S.lang === "en" ? "hi" : "en"; persist(); applyLang(); });
const VIEWS = ["map", "districts", "study", "revise"];
function route() {
  const v = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : "map";
  document.querySelectorAll("section[data-view]").forEach(s => s.classList.toggle("on", s.dataset.view === v));
  document.querySelectorAll("nav a").forEach(a => a.dataset.go === v ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
}
addEventListener("hashchange", route);

/* ---------- boot: open on a selected district so the profile is visible ---------- */
window.claude?.hot?.snapshot?.(() => ({ sel: S.sel, feat: S.feat }));
const boot = data => { S.sel = data?.sel ?? "Patna"; S.feat = data?.feat ?? null; route(); applyLang(); };
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data ?? {});
}
