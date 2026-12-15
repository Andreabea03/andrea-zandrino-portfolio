/* =========================================================
   Grafici SVG (nessuna libreria esterna).
   Ogni funzione ricostruisce il grafico nella lingua corrente.
   ========================================================= */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const C = {
    data: "#E8466E", pink: "#F2A7B5", blue: "#5B9BE0", neutral: "#3A3135",
    muted: "#5C4A50", surface: "#1A1013", text: "#F5EDE6"
  };

  function S(tag, attrs, parent) {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs || {}) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  }
  function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); }
  const fmt = (lang, v, d = 0) =>
    new Intl.NumberFormat(lang === "it" ? "it-IT" : "en-GB", { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: "always" }).format(v);

  /* Barra orizzontale: estremo dati arrotondato (4px), base squadrata */
  function hbar(x, y, w, h, r = 3) {
    r = Math.min(r, w, h / 2);
    return `M${x},${y} H${x + w - r} V${y + r} H${x + w} V${y + h - r} H${x + w - r} V${y + h} H${x} Z`;
  }

  /* ---------- tooltip condiviso ---------- */
  const tipEl = () => document.getElementById("tooltip");
  const Tip = {
    show(html, x, y) {
      const t = tipEl(); t.innerHTML = html; t.classList.add("show");
      const r = t.getBoundingClientRect();
      let left = x + 14, top = y + 14;
      if (left + r.width > innerWidth - 8) left = x - r.width - 14;
      if (top + r.height > innerHeight - 8) top = y - r.height - 14;
      t.style.left = left + "px"; t.style.top = top + "px";
    },
    hide() { tipEl().classList.remove("show"); }
  };
  function bindTip(el, htmlFn) {
    el.addEventListener("mousemove", e => Tip.show(htmlFn(), e.clientX, e.clientY));
    el.addEventListener("mouseleave", Tip.hide);
    el.addEventListener("focus", () => { const b = el.getBoundingClientRect(); Tip.show(htmlFn(), b.right, b.top); });
    el.addEventListener("blur", Tip.hide);
  }

  function table(container, head, rows) {
    container.innerHTML = `<table><thead><tr>${head.map((h, i) => `<th class="${i ? "num" : ""}">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td class="${i ? "num" : ""}">${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  }

  /* ======================================================
     GANTT — percorso
     ====================================================== */
  function ym(s) { const [y, m] = s.split("-").map(Number); return y + (m - 1) / 12; }

  function gantt(lang, T) {
    const svg = document.getElementById("gantt"); clear(svg);
    const items = CONTENT.timeline;
    const W = 900, left = 236, right = 30, top = 34, rowH = 38, H = top + items.length * rowH + 30;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("aria-label", T["journey.chart"]);
    const now = new Date(), today = now.getFullYear() + now.getMonth() / 12 + now.getDate() / 365;
    const x0 = Math.floor(Math.min(...items.map(it => ym(it.start)))), x1 = Math.max(2027, Math.ceil(today + .2));
    const x = v => left + (v - x0) / (x1 - x0) * (W - left - right);

    const grid = S("g", { class: "grid" }, svg);
    for (let y = x0; y <= x1; y++) {
      S("line", { x1: x(y), x2: x(y), y1: top - 6, y2: H - 22 }, grid);
      if (y < x1) S("text", { x: x(y) + 4, y: top - 14 }, svg).textContent = y;
    }
    // riferimento "oggi"
    const tg = S("g", { class: "today" }, svg);
    S("line", { x1: x(today), x2: x(today), y1: top - 6, y2: H - 20 }, tg);

    const colors = { edu: C.blue, work: C.data };
    items.forEach((it, i) => {
      const y = top + i * rowH, h = 16, by = y + (rowH - h) / 2;
      const s = ym(it.start), e = it.end ? ym(it.end) : today;
      const g = S("g", { class: "row", tabindex: 0, role: "listitem", "aria-label": `${it.name[lang]}: ${it.detail[lang]}, ${it.start} – ${it.end || T["journey.present"]}` }, svg);
      S("rect", { x: 0, y, width: W, height: rowH, fill: "transparent" }, g);
      S("text", { x: left - 14, y: y + rowH / 2 + 4, "text-anchor": "end", class: "t-label" }, g).textContent = it.name[lang];
      const bar = S("g", { class: "bar grow", fill: colors[it.type] }, g);
      const mw = (x(1) - x(0)) / 12;
      for (let t = s; t < e - 1e-6; t += 1 / 12) {
        S("rect", { x: x(t), y: by, width: Math.max(1, Math.min(mw, x(e) - x(t)) - 1), height: h }, bar);
      }
      bar.style.transitionDelay = (0.15 + i * 0.12) + "s";
      if (!it.end) {
        const dot = S("rect", { x: x(e) - 2, y: by - 2, width: 6, height: h + 4, fill: colors[it.type], stroke: C.surface, "stroke-width": 2, class: "fade" }, g);
        dot.style.transitionDelay = (0.4 + i * 0.12) + "s";
        S("rect", { x: x(e) - 2, y: by - 2, width: 6, height: h + 4, fill: "none", stroke: colors[it.type], class: "ping" }, g);
      }
      const dateTxt = (d) => d ? d.replace(/(\d{4})-(\d{2})/, (_, Y, M) => new Date(Y, M - 1).toLocaleDateString(lang === "it" ? "it-IT" : "en-GB", { month: "short", year: "numeric" })) : T["journey.present"];
      bindTip(g, () => `<b>${it.name[lang]}</b><br>${it.detail[lang]}<br><span class="tt-k">${it.place[lang]} · ${dateTxt(it.start)} – ${dateTxt(it.end)}</span>`);
    });
    S("text", { x: x(today) - 4, y: H - 6, "text-anchor": "end" }, tg).textContent = T["journey.present"];
    svg.setAttribute("role", "list");

    document.getElementById("ganttLegend").innerHTML =
      `<li><i style="background:${C.blue}"></i>${T["journey.edu"]}</li><li><i style="background:${C.data}"></i>${T["journey.work"]}</li>`;
  }

  /* ======================================================
     METRICHE — 6 card con mini box-plot (Tabella 3)
     ====================================================== */
  function metrics(lang, T) {
    const box = document.getElementById("metrics"); box.innerHTML = "";
    CONTENT.metrics.forEach((m, i) => {
      const card = document.createElement("article");
      card.className = "metric";
      card.innerHTML = `
        <div class="metric__top"><span class="metric__name">${m.key}</span>
          <span class="metric__method ${m.method}">${T["m." + m.method]}</span></div>
        <p class="metric__desc">${m.desc[lang]}</p>
        <div class="metric__val"><b data-count="${m.mean}" data-dec="${m.dec}">${fmt(lang, m.mean, m.dec)}</b>
          <span>${T["m.mean"]} · n = ${fmt(lang, m.n)}</span>
          <span class="metric__dir">${T["m.better." + m.better]}</span></div>`;
      const svg = S("svg", { viewBox: "0 0 300 42", preserveAspectRatio: "none", role: "img",
        "aria-label": `${m.key}: P25 ${m.p25}, ${T["m.median"]} ${m.med}, P75 ${m.p75}, ${T["m.mean"]} ${m.mean}` });
      const sx = v => 4 + (v - m.min) / (m.max - m.min) * 292;
      S("line", { x1: 4, x2: 296, y1: 16, y2: 16, stroke: "#4A343C", "stroke-width": 1 }, svg);
      const iqrW = Math.max(4, sx(m.p75) - sx(m.p25));
      const iqrX = Math.min(sx(m.p25), 296 - iqrW);
      const r = S("rect", { x: iqrX, y: 10, width: iqrW, height: 12, fill: C.data, opacity: .35, class: "grow-c" }, svg);
      r.style.transitionDelay = (0.2 + i * 0.08) + "s";
      S("line", { x1: sx(m.med), x2: sx(m.med), y1: 7, y2: 25, stroke: C.data, "stroke-width": 2, class: "fade" }, svg);
      const dot = S("rect", { x: sx(m.mean) - 4.5, y: 11.5, width: 9, height: 9, fill: C.text, stroke: C.surface, "stroke-width": 2, class: "fade" }, svg);
      dot.style.transitionDelay = (0.5 + i * 0.08) + "s";
      S("text", { x: 4, y: 40 }, svg).textContent = fmt(lang, m.min);
      S("text", { x: 296, y: 40, "text-anchor": "end" }, svg).textContent = fmt(lang, m.max);
      card.appendChild(svg);
      bindTip(svg, () => `<b>${m.key}</b><br><span class="tt-k">P25</span> ${fmt(lang, m.p25, m.dec)} · <span class="tt-k">${T["m.median"]}</span> ${fmt(lang, m.med, m.dec)} · <span class="tt-k">P75</span> ${fmt(lang, m.p75, m.dec)}<br><span class="tt-k">${T["m.mean"]}</span> ${fmt(lang, m.mean, m.dec)}`);
      svg.setAttribute("tabindex", 0);
      box.appendChild(card);
    });
  }

  /* ======================================================
     PILASTRI LEGALI (Tabella 7)
     ====================================================== */
  function pillars(lang, T) {
    const svg = document.getElementById("pillars"); clear(svg);
    const data = CONTENT.pillars, total = 869;
    const W = 560, left = 180, right = 56, top = 6, rowH = 42, H = top + data.length * rowH + 26;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("aria-label", T["t3.chart"]);
    const x = v => left + v / 100 * (W - left - right);
    const grid = S("g", { class: "grid" }, svg);
    [0, 25, 50, 75, 100].forEach(v => {
      S("line", { x1: x(v), x2: x(v), y1: top, y2: H - 22 }, grid);
      S("text", { x: x(v), y: H - 6, "text-anchor": "middle" }, svg).textContent = v + "%";
    });
    data.forEach((d, i) => {
      const share = d.present / total * 100;
      const y = top + i * rowH, h = 18, by = y + (rowH - h) / 2;
      const g = S("g", { tabindex: 0, "aria-label": `${d.name[lang]}: ${fmt(lang, share, 1)}%` }, svg);
      S("rect", { x: 0, y, width: W, height: rowH, fill: "transparent" }, g);
      S("text", { x: left - 12, y: by + h / 2 + 4, "text-anchor": "end", class: "t-label" }, g).textContent = d.name[lang];
      const b = S("path", { d: hbar(x(0), by, x(share) - x(0), h), fill: C.data, class: "grow" }, g);
      b.style.transitionDelay = (0.1 + i * 0.1) + "s";
      const t = S("text", { x: x(share) + 8, y: by + h / 2 + 4, class: "t-value fade" }, g);
      t.textContent = fmt(lang, share, 1) + "%"; t.style.transitionDelay = (0.6 + i * 0.1) + "s";
      bindTip(g, () => `<b>${d.name[lang]}</b><br>${fmt(lang, d.present)} / ${fmt(lang, total)} · ${fmt(lang, share, 1)}%`);
    });
    table(document.getElementById("pillarsTable"),
      [lang === "it" ? "Pilastro" : "Pillar", lang === "it" ? "Presente" : "Present", lang === "it" ? "Assente" : "Absent", "%"],
      data.map(d => [d.name[lang], fmt(lang, d.present), fmt(lang, d.absent), fmt(lang, d.present / total * 100, 1)]));
  }

  /* ======================================================
     HEATMAP SPEARMAN (Tabella 9) — scala divergente
     ====================================================== */
  function mix(a, b, t) {
    const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
    const A = p(a), B = p(b);
    return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("");
  }
  function diverge(r) {
    const t = Math.max(-1, Math.min(1, r / 0.7));
    return t < 0 ? mix(C.neutral, C.blue, -t) : mix(C.neutral, C.data, t);
  }

  function heatmap(lang, T) {
    const svg = document.getElementById("heatmap"); clear(svg);
    const L = CONTENT.corrLabels, n = L.length, cs = 66;
    const left = 112, top = 6, W = left + (n - 1) * cs + 6, H = top + (n - 1) * cs + 82;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("aria-label", T["t4.chart"]);
    const get = (a, b) => CONTENT.corr[a + "|" + b] ?? CONTENT.corr[b + "|" + a];
    for (let i = 1; i < n; i++) {
      S("text", { x: left - 10, y: top + (i - 1) * cs + cs / 2 + 4, "text-anchor": "end", class: "t-label" }, svg).textContent = L[i];
      for (let j = 0; j < i; j++) {
        const r = get(L[i], L[j]);
        const cx = left + j * cs, cy = top + (i - 1) * cs;
        const g = S("g", { class: "cell", tabindex: 0, "aria-label": `${L[i]} – ${L[j]}: ρ = ${fmt(lang, r, 3)}` }, svg);
        const rect = S("rect", { x: cx + 1, y: cy + 1, width: cs - 2, height: cs - 2, fill: diverge(r), class: "grow-c" }, g);
        rect.style.transitionDelay = (0.08 * (i + j)) + "s";
        if (Math.abs(r) >= 0.2) {
          const t = S("text", { x: cx + cs / 2, y: cy + cs / 2 + 4, "text-anchor": "middle", class: "t-value fade" }, g);
          t.textContent = fmt(lang, r, 2); t.style.transitionDelay = (0.4 + 0.08 * (i + j)) + "s";
        }
        bindTip(g, () => `<b>${L[i]} × ${L[j]}</b><br>Spearman ρ = ${fmt(lang, r, 3)}`);
      }
    }
    for (let j = 0; j < n - 1; j++) {
      const tx = left + j * cs + cs / 2, ty = top + (n - 1) * cs + 12;
      S("text", { x: tx, y: ty, "text-anchor": "end", transform: `rotate(-35 ${tx} ${ty})`, class: "t-label" }, svg).textContent = L[j];
    }
    document.getElementById("heatScale").innerHTML =
      `<span>−0,7</span><span class="scale__bar" style="background:linear-gradient(90deg, ${C.blue}, ${C.neutral}, ${C.data})"></span><span>+0,7</span>`.replace(/,7/g, lang === "it" ? ",7" : ".7");
    const rows = [];
    for (let i = 1; i < n; i++) for (let j = 0; j < i; j++) rows.push([`${L[j]} × ${L[i]}`, fmt(lang, get(L[i], L[j]), 3)]);
    rows.sort((a, b) => Math.abs(parseFloat(b[1].replace(",", "."))) - Math.abs(parseFloat(a[1].replace(",", "."))));
    table(document.getElementById("heatTable"), [lang === "it" ? "Coppia" : "Pair", "ρ"], rows);
  }

  /* ======================================================
     EARNINGS CALL — barre (Tabella 5)
     ====================================================== */
  function ectBars(lang, T) {
    const svg = document.getElementById("ectBars"); clear(svg);
    const data = CONTENT.ect, max = 2177;
    const W = 560, left = 170, right = 66, top = 6, rowH = 50, H = top + data.length * rowH + 8;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("aria-label", T["t5.chartA"]);
    const x = v => left + v / max * (W - left - right);
    S("line", { x1: left, x2: left, y1: top, y2: H - 6, stroke: "#4A343C" }, svg);
    data.forEach((d, i) => {
      const y = top + i * rowH, h = 20, by = y + (rowH - h) / 2;
      const g = S("g", { tabindex: 0, "aria-label": `${T[d.key]}: ${fmt(lang, d.n)} (${fmt(lang, d.share, 1)}%)` }, svg);
      S("rect", { x: 0, y, width: W, height: rowH, fill: "transparent" }, g);
      S("text", { x: left - 12, y: by + h / 2 + 4, "text-anchor": "end", class: "t-label" }, g).textContent = T[d.key];
      const b = S("path", { d: hbar(x(0), by, Math.max(4, x(d.n) - x(0)), h), fill: d.focus ? C.data : C.muted, class: "grow" }, g);
      b.style.transitionDelay = (0.1 + i * 0.15) + "s";
      const t = S("text", { x: x(d.n) + 8, y: by + h / 2 + 4, class: "t-value fade" }, g);
      t.textContent = d.focus ? fmt(lang, d.share, 1) + "%" : fmt(lang, d.n);
      t.style.transitionDelay = (0.7 + i * 0.15) + "s";
      bindTip(g, () => `<b>${T[d.key]}</b><br>${fmt(lang, d.n)} · ${fmt(lang, d.share, 1)}% ${T["ect.ofTotal"]}`);
    });
    table(document.getElementById("ectBarsTable"), [lang === "it" ? "Livello" : "Layer", lang === "it" ? "Trascrizioni" : "Transcripts", "%"],
      data.map(d => [T[d.key], fmt(lang, d.n), fmt(lang, d.share, 1)]));
  }

  /* ======================================================
     EARNINGS CALL — linee per anno (Tabella 10)
     ====================================================== */
  function ectLine(lang, T) {
    const svg = document.getElementById("ectLine"); clear(svg);
    const data = CONTENT.ectYears;
    const W = 560, H = 270, m = { l: 40, r: 128, t: 16, b: 30 };
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("aria-label", T["t5.chartB"]);
    const x = i => m.l + i / (data.length - 1) * (W - m.l - m.r);
    const y = v => H - m.b - v / 40 * (H - m.t - m.b);
    const grid = S("g", { class: "grid" }, svg);
    [0, 10, 20, 30, 40].forEach(v => {
      S("line", { x1: m.l, x2: W - m.r + 10, y1: y(v), y2: y(v) }, grid);
      S("text", { x: m.l - 8, y: y(v) + 4, "text-anchor": "end" }, svg).textContent = v + "%";
    });
    data.forEach((d, i) => S("text", { x: x(i), y: H - 8, "text-anchor": "middle" }, svg).textContent = d.y);

    const series = [
      { k: "broad", name: T["ect.broad"], color: C.data },
      { k: "strict", name: T["ect.strict"], color: C.blue }
    ];
    series.forEach((s, si) => {
      const d = data.map((p, i) => `${i ? "L" : "M"}${x(i)},${y(p[s.k])}`).join(" ");
      S("path", { d: d + ` L${x(data.length - 1)},${y(0)} L${x(0)},${y(0)} Z`, fill: s.color, "fill-opacity": .1, class: "fade" }, svg);
      const path = S("path", { d, fill: "none", stroke: s.color, "stroke-width": 2, "stroke-linejoin": "miter", "stroke-linecap": "square", pathLength: 1, class: "draw" }, svg);
      path.style.transitionDelay = (0.1 + si * 0.3) + "s";
      data.forEach((p, i) => {
        const c = S("rect", { x: x(i) - 4.5, y: y(p[s.k]) - 4.5, width: 9, height: 9, fill: s.color, stroke: C.surface, "stroke-width": 2, class: "fade" }, svg);
        c.style.transitionDelay = (0.5 + i * 0.08 + si * 0.3) + "s";
      });
      const last = data[data.length - 1];
      const lt = S("text", { x: x(data.length - 1) + 10, y: y(last[s.k]) + 4 + (si ? 6 : -4), class: "t-value fade" }, svg);
      lt.textContent = `${fmt(lang, last[s.k], 1)}%`; lt.style.transitionDelay = "1.2s";
      const ln = S("text", { x: x(data.length - 1) + 10, y: y(last[s.k]) + 18 + (si ? 6 : -4), class: "fade" }, svg);
      ln.textContent = s.name; ln.style.transitionDelay = "1.2s";
    });
    // etichetta del picco
    const pk = data.findIndex(d => d.y === 2020);
    const pt = S("text", { x: x(pk), y: y(data[pk].broad) - 12, "text-anchor": "middle", class: "t-value fade" }, svg);
    pt.textContent = fmt(lang, data[pk].broad, 1) + "%"; pt.style.transitionDelay = "1.2s";

    // crosshair + tooltip
    const cross = S("line", { y1: m.t, y2: H - m.b, stroke: "#8F7B81", "stroke-width": 1, opacity: 0 }, svg);
    const hit = S("rect", { x: m.l - 20, y: 0, width: W - m.l - m.r + 40, height: H - m.b, fill: "transparent", style: "cursor:crosshair" }, svg);
    hit.addEventListener("mousemove", e => {
      const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      const p = pt.matrixTransform(svg.getScreenCTM().inverse());
      const i = Math.max(0, Math.min(data.length - 1, Math.round((p.x - m.l) / (W - m.l - m.r) * (data.length - 1))));
      cross.setAttribute("x1", x(i)); cross.setAttribute("x2", x(i)); cross.setAttribute("opacity", 1);
      Tip.show(`<b>${data[i].y}</b><br>${series.map(s => `<span class="tt-sw" style="background:${s.color}"></span>${s.name}: ${fmt(lang, data[i][s.k], 1)}%`).join("<br>")}`, e.clientX, e.clientY);
    });
    hit.addEventListener("mouseleave", () => { cross.setAttribute("opacity", 0); Tip.hide(); });

    document.getElementById("ectLegend").innerHTML = series.map(s => `<li><i class="line" style="background:${s.color}"></i>${s.name}</li>`).join("");
    table(document.getElementById("ectLineTable"), [lang === "it" ? "Anno" : "Year", T["ect.broad"] + " %", T["ect.strict"] + " %"],
      data.map(d => [d.y, fmt(lang, d.broad, 1), fmt(lang, d.strict, 1)]));
  }

  /* ======================================================
     GRAFO COMPETENZE
     ====================================================== */
  function skillGraph(lang, T) {
    const svg = document.getElementById("skillGraph"); clear(svg);
    const sk = CONTENT.skills, cx = CONTENT.contexts;
    const W = 900, nodeH = 34, gap = 10, H = sk.length * (nodeH + gap) - gap + 4;
    const sW = 270, cW = 240, cX = W - cW;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("aria-label", T["skills.title"]);
    const sy = i => 2 + i * (nodeH + gap);
    const cH = 52, cGap = (H - cx.length * cH) / (cx.length - 1);
    const cy = i => i * (cH + cGap);
    const ctxIndex = Object.fromEntries(cx.map((c, i) => [c.id, i]));

    const linkG = S("g", {}, svg), nodeG = S("g", {}, svg);
    const links = [];
    sk.forEach((s, i) => s.to.forEach((id, k) => {
      const y1 = sy(i) + nodeH / 2, y2 = cy(ctxIndex[id]) + cH / 2;
      const p = S("path", { d: `M${sW},${y1} C${(sW + cX) / 2},${y1} ${(sW + cX) / 2},${y2} ${cX},${y2}`, class: "link draw", pathLength: 1 }, linkG);
      p.style.transitionDelay = (0.1 + i * 0.05 + k * 0.05) + "s";
      links.push({ el: p, s: i, c: id });
    }));

    const nodes = { s: [], c: {} };
    function focus(kind, key) {
      svg.classList.add("has-focus");
      const relS = new Set(), relC = new Set();
      links.forEach(l => {
        const on = kind === "s" ? l.s === key : l.c === key;
        l.el.classList.toggle("on", on);
        if (on) { relS.add(l.s); relC.add(l.c); }
      });
      nodes.s.forEach((n, i) => n.classList.toggle("on", relS.has(i)));
      Object.entries(nodes.c).forEach(([id, n]) => n.classList.toggle("on", relC.has(id)));
    }
    function blur() {
      svg.classList.remove("has-focus");
      links.forEach(l => l.el.classList.remove("on"));
      [...nodes.s, ...Object.values(nodes.c)].forEach(n => n.classList.remove("on"));
    }
    function wire(g, kind, key) {
      g.addEventListener("mouseenter", () => focus(kind, key));
      g.addEventListener("mouseleave", blur);
      g.addEventListener("focus", () => focus(kind, key));
      g.addEventListener("blur", blur);
      g.addEventListener("click", () => focus(kind, key));
    }

    sk.forEach((s, i) => {
      const g = S("g", { class: "node fade", tabindex: 0, "aria-label": `${s.name[lang]} → ${s.to.map(id => cx[ctxIndex[id]].name[lang]).join(", ")}` }, nodeG);
      g.style.transitionDelay = (i * 0.04) + "s";
      S("rect", { x: 0, y: sy(i), width: sW, height: nodeH }, g);
      S("text", { x: 14, y: sy(i) + nodeH / 2 + 5 }, g).textContent = s.name[lang];
      S("rect", { x: sW - 3, y: sy(i) + nodeH / 2 - 3, width: 6, height: 6, fill: C.data }, g);
      nodes.s.push(g); wire(g, "s", i);
    });
    cx.forEach((c, i) => {
      const g = S("g", { class: "node ctx fade", tabindex: 0, "aria-label": c.name[lang] }, nodeG);
      g.style.transitionDelay = (0.3 + i * 0.08) + "s";
      S("rect", { x: cX, y: cy(i), width: cW, height: cH }, g);
      S("text", { x: cX + 18, y: cy(i) + cH / 2 + 5 }, g).textContent = c.name[lang];
      S("rect", { x: cX - 4, y: cy(i) + cH / 2 - 4, width: 8, height: 8, fill: C.data }, g);
      nodes.c[c.id] = g; wire(g, "c", c.id);
    });
    svg.addEventListener("mouseleave", blur);

    const soft = document.getElementById("softSkills");
    soft.innerHTML = T["skills.soft"].map(s => `<li>${s}</li>`).join("");
  }

  /* ---------- sparkline decorativa nella card progetto ---------- */
  function projSpark() {
    const svg = document.getElementById("projSpark"); clear(svg);
    const d = CONTENT.ectYears.map(p => p.broad);
    const x = i => 10 + i / (d.length - 1) * 300, y = v => 110 - v / 36 * 90;
    const line = d.map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`).join(" ");
    const defs = S("defs", {}, svg);
    const lg = S("linearGradient", { id: "spk", x1: 0, x2: 0, y1: 0, y2: 1 }, defs);
    S("stop", { offset: 0, "stop-color": C.data, "stop-opacity": .35 }, lg);
    S("stop", { offset: 1, "stop-color": C.data, "stop-opacity": 0 }, lg);
    // colonne a pixel: ogni anno una pila di blocchi
    const bw = 300 / d.length;
    d.forEach((v, i) => {
      const n = Math.max(1, Math.round(v / 36 * 9));
      for (let k = 0; k < n; k++) {
        S("rect", { x: 10 + i * bw + 6, y: 112 - (k + 1) * 11, width: bw - 12, height: 9,
          fill: k === n - 1 ? C.data : "#B3143C", opacity: k === n - 1 ? 1 : 0.35 + k * 0.05 }, svg);
      }
    });
  }

  window.Charts = {
    renderAll(lang) {
      const T = I18N[lang];
      gantt(lang, T); metrics(lang, T); pillars(lang, T); heatmap(lang, T);
      ectBars(lang, T); ectLine(lang, T); skillGraph(lang, T); projSpark();
    },
    fmt
  };
})();
