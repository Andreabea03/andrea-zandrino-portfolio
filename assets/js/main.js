/* =========================================================
   Interazioni: lingua, nav, reveal, contatori, hero k-means,
   percorso, evidenziatore NLP.
   ========================================================= */
(function () {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // inglese di default; si ricorda solo la lingua scelta con i pulsanti IT/EN
  let lang = localStorage.getItem("lang-choice") === "it" ? "it" : "en";

  /* ---------------- reveal on scroll ---------------- */
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      revealIO.unobserve(e.target);
      // dopo l'entrata, gli hover non devono ereditare i ritardi dell'animazione
      setTimeout(() => e.target.classList.add("settled"), 2600);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  function observeReveals() { $$(".reveal:not(.in)").forEach(el => revealIO.observe(el)); }

  /* ---------------- contatori ---------------- */
  const counterIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      counterIO.unobserve(e.target);
      runCounter(e.target);
    });
  }, { threshold: 0.5 });
  function runCounter(el) {
    const end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0);
    el.dataset.counted = "1";
    if (reduced) { el.textContent = Charts.fmt(lang, end, dec); return; }
    const dur = 1600, t0 = performance.now();
    (function tick(t) {
      const p = Math.min(1, (t - t0) / dur), k = 1 - Math.pow(1 - p, 4);
      el.textContent = Charts.fmt(lang, end * k, dec);
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }
  function observeCounters() {
    $$("[data-count]").forEach(el => {
      if (el.dataset.counted) el.textContent = Charts.fmt(lang, parseFloat(el.dataset.count), +(el.dataset.dec || 0));
      else counterIO.observe(el);
    });
  }

  /* ---------------- lingua ---------------- */
  function applyLang(l) {
    lang = l;
    const T = I18N[l];
    document.documentElement.lang = l;
    $$("[data-i18n]").forEach(el => { const v = T[el.dataset.i18n]; if (typeof v === "string") el.innerHTML = v; });
    $$("[data-cv]").forEach(a => a.setAttribute("href", T.cv));
    $$(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === l));
    renderCefr(); renderXp(); renderQuoteTabs();
    Charts.renderAll(l);
    observeCounters();
  }
  $$(".lang button").forEach(b => b.addEventListener("click", () => { localStorage.setItem("lang-choice", b.dataset.lang); applyLang(b.dataset.lang); }));

  /* ---------------- nav ---------------- */
  const nav = $("#nav");
  addEventListener("scroll", () => nav.classList.toggle("is-scrolled", scrollY > 30), { passive: true });
  const burger = $("#burger"), links = $("#navLinks");
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", open); links.classList.toggle("open", open);
  });
  links.addEventListener("click", e => { if (e.target.tagName === "A") { burger.setAttribute("aria-expanded", false); links.classList.remove("open"); } });
  const secIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      $$(".nav__links a").forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => secIO.observe(s));

  /* ---------------- typing ---------------- */
  (function typing() {
    const el = $("#typed"), txt = I18N[lang]["hero.typed"];
    if (reduced) { el.textContent = txt; return; }
    let i = 0;
    setTimeout(function step() {
      el.textContent = txt.slice(0, ++i);
      if (i < txt.length) setTimeout(step, 55 + Math.random() * 60);
    }, 500);
  })();

  /* ---------------- lingue (QCER) ---------------- */
  function renderCefr() {
    $("#cefr").innerHTML = CONTENT.cefr.map(c => `
      <li><span>${c.lang[lang]}</span>
        <span class="cefr__dots" aria-hidden="true">${Array.from({ length: 7 }, (_, i) =>
          `<i class="${i < c.level ? "on" : ""}" style="transition-delay:${0.2 + i * 0.07}s"></i>`).join("")}</span>
        <span class="cefr__lvl">${c.label[lang]}</span></li>`).join("");
  }

  /* ---------------- esperienze ---------------- */
  function renderXp() {
    $("#xpList").innerHTML = CONTENT.experience.map(x => `
      <article class="xp__card reveal ${document.querySelector("#xpList .in") ? "in settled" : ""}">
        <span class="xp__dates">${x.current ? '<span class="pulse"></span>' : ""}${x.dates[lang]}</span>
        <h3>${x.role[lang]}</h3>
        <div class="xp__org">${x.org} · ${x.place[lang]}</div>
        <ul class="bul">${x.bullets[lang].map(b => `<li>${b}</li>`).join("")}</ul>
        <ul class="chips chips--sm mono">${x.tags.map(t => `<li>${t}</li>`).join("")}</ul>
      </article>`).join("");
    observeReveals();
  }

  /* ---------------- evidenziatore NLP ---------------- */
  const TABS = ["hedging", "specificity", "actionability", "mixed"];
  let currentTab = "hedging", quotesSeen = false;
  const markup = s => s.replace(/\[\[(h|s|a|o):(.+?)\]\]/g, '<span class="mk mk--$1">$2</span>');

  function renderQuoteTabs() {
    const T = I18N[lang];
    $("#quoteTabs").innerHTML = TABS.map(k =>
      `<button type="button" role="tab" data-tab="${k}" aria-selected="${k === currentTab}">${T["tab." + k]}</button>`).join("");
    $$("#quoteTabs button").forEach(b => b.addEventListener("click", () => { currentTab = b.dataset.tab; renderQuoteTabs(); }));
    $("#markLegend").innerHTML = ["h", "s", "a", "o"].map(k =>
      `<li><span class="mk mk--${k} on">${T["mark." + { h: "hedge", s: "strong", a: "anchor", o: "action" }[k]]}</span></li>`).join("");
    renderQuotes();
  }
  function renderQuotes() {
    const T = I18N[lang];
    const lvlTxt = { high: lang === "it" ? "punteggio alto" : "high example", low: lang === "it" ? "punteggio basso" : "low example", mix: lang === "it" ? "profilo misto" : "mixed profile" };
    const box = $("#quotes");
    box.innerHTML = CONTENT.quotes[currentTab].map(q => `
      <article class="quote">
        <span class="quote__lvl ${q.level}"><i></i>${lvlTxt[q.level]}</span>
        <blockquote lang="fr">“${markup(q.text)}”</blockquote>
        <p class="quote__note">${q.note[lang]}</p>
        <div class="quote__meta"><span>${q.company} · ${q.year}</span><b>${q.score}</b></div>
      </article>`).join("");
    if (quotesSeen) highlight();
  }
  function highlight() {
    const marks = $$("#quotes .mk");
    if (reduced) { marks.forEach(m => m.classList.add("on")); return; }
    $$("#quotes .quote").forEach(q => { q.classList.remove("scan"); void q.offsetWidth; q.classList.add("scan"); });
    marks.forEach((m, i) => setTimeout(() => m.classList.add("on"), 350 + i * 140));
  }
  new IntersectionObserver((entries, io) => {
    if (entries[0].isIntersecting) { quotesSeen = true; highlight(); io.disconnect(); }
  }, { threshold: 0.35 }).observe($("#quotes"));

  /* ======================================================
     HERO — k-means dal vivo
     ====================================================== */
  (function hero() {
    const cv = $("#heroCanvas"), ctx = cv.getContext("2d");
    const COLORS = ["#E8466E", "#F2A7B5", "#5B9BE0", "#F5EDE6", "#B3143C"];
    const GREY = [92, 74, 80];
    const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
    const RGB = COLORS.map(hex);
    let W, H, dpr, pts = [], cents = [], k = 4, iter = 0, phase = "assign", holdUntil = 0, lastStep = 0, running = true, gridPat = null;
    const PX = 4, sn = v => Math.round(v / PX) * PX;   // tutto agganciato a una griglia di pixel
    const mouse = { x: -1e4, y: -1e4 };

    function size() {
      dpr = Math.min(2, devicePixelRatio || 1);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // griglia di puntini, come carta millimetrata
      const tile = document.createElement("canvas"); tile.width = tile.height = 24;
      const tc = tile.getContext("2d"); tc.fillStyle = "rgba(245,237,230,0.06)"; tc.fillRect(0, 0, 2, 2);
      gridPat = ctx.createPattern(tile, "repeat");
    }
    const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

    function seed() {
      const wide = W > 860;
      const xa = wide ? W * 0.5 : W * 0.08, xb = wide ? W * 0.94 : W * 0.92, ya = H * 0.16, yb = H * 0.86;
      k = 3 + Math.floor(Math.random() * 3);
      const n = Math.round(Math.min(340, Math.max(160, (xb - xa) * (yb - ya) / 1500)));
      const blobs = Array.from({ length: k }, () => ({
        x: xa + Math.random() * (xb - xa), y: ya + Math.random() * (yb - ya),
        s: Math.min(W, H) * (0.05 + Math.random() * 0.06)
      }));
      const old = pts;
      pts = Array.from({ length: n }, (_, i) => {
        const b = blobs[i % k];
        let tx, ty, tries = 0;   // ricampiona invece di schiacciare sui bordi
        do { tx = b.x + gauss() * b.s * 1.4; ty = b.y + gauss() * b.s; }
        while ((tx < xa || tx > xb || ty < ya || ty > yb) && ++tries < 20);
        tx = Math.max(xa, Math.min(xb, tx)); ty = Math.max(ya, Math.min(yb, ty));
        const o = old[i];
        return { x: o ? o.x : tx, y: o ? o.y : ty, tx, ty, ox: 0, oy: 0, c: null, col: o ? o.col : [...GREY] };
      });
      pts.forEach(p => { p.c = null; });
      // inizializzazione Forgy: k punti a caso come centroidi
      const pick = [...pts].sort(() => Math.random() - 0.5).slice(0, k);
      cents = pick.map((p, i) => ({ x: p.tx, y: p.ty, dx: p.tx, dy: p.ty, trail: [[p.tx, p.ty]], color: i }));
      iter = 0; phase = "assign"; lastStep = performance.now() + 900;
      $("#roK").textContent = k; $("#roN").textContent = n; $("#roIter").textContent = 0; $("#roInertia").textContent = "—";
    }

    function step() {
      let changed = false, inertia = 0;
      pts.forEach(p => {
        let best = 0, bd = Infinity;
        cents.forEach((c, j) => { const d = (p.tx - c.x) ** 2 + (p.ty - c.y) ** 2; if (d < bd) { bd = d; best = j; } });
        if (p.c !== best) { p.c = best; changed = true; }
        inertia += bd;
      });
      cents.forEach((c, j) => {
        const m = pts.filter(p => p.c === j);
        if (m.length) {
          c.x = m.reduce((s, p) => s + p.tx, 0) / m.length;
          c.y = m.reduce((s, p) => s + p.ty, 0) / m.length;
          c.trail.push([c.x, c.y]);
        }
      });
      iter++;
      $("#roIter").textContent = String(iter).padStart(2, "0");
      $("#roInertia").textContent = Math.round(inertia / 100).toLocaleString(lang === "it" ? "it-IT" : "en-GB");
      return changed;
    }

    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = gridPat; ctx.fillRect(0, 0, W, H);
      // punti -> centroide
      pts.forEach(p => {
        const dx = p.x + p.ox - mouse.x, dy = p.y + p.oy - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 110 * 110) { const f = (1 - Math.sqrt(d2) / 110) * 2.2; p.ox += dx / Math.sqrt(d2 + 1) * f; p.oy += dy / Math.sqrt(d2 + 1) * f; }
        p.ox *= 0.92; p.oy *= 0.92;
        p.x += (p.tx - p.x) * 0.05; p.y += (p.ty - p.y) * 0.05;
        const target = p.c == null ? GREY : RGB[p.c];
        for (let i = 0; i < 3; i++) p.col[i] += (target[i] - p.col[i]) * 0.08;
      });
      ctx.lineWidth = 1;
      pts.forEach(p => {
        if (p.c == null) return;
        const c = cents[p.c];
        ctx.strokeStyle = `rgba(${p.col.map(Math.round).join(",")},0.09)`;
        ctx.beginPath(); ctx.moveTo(p.x + p.ox, p.y + p.oy); ctx.lineTo(c.dx, c.dy); ctx.stroke();
      });
      pts.forEach(p => {
        ctx.fillStyle = `rgb(${p.col.map(Math.round).join(",")})`;
        ctx.fillRect(sn(p.x + p.ox) - PX / 2, sn(p.y + p.oy) - PX / 2, PX, PX);
      });
      // centroidi con scia
      cents.forEach(c => {
        c.dx += (c.x - c.dx) * 0.12; c.dy += (c.y - c.dy) * 0.12;
        const col = COLORS[c.color];
        // scia: blocchi lungo il percorso del centroide
        ctx.fillStyle = col; ctx.globalAlpha = 0.5;
        c.trail.forEach(([x, y]) => ctx.fillRect(sn(x) - 3, sn(y) - 3, 6, 6));
        ctx.setLineDash([PX, PX]); ctx.strokeStyle = col; ctx.lineCap = "butt";
        ctx.beginPath(); c.trail.forEach(([x, y], i) => i ? ctx.lineTo(sn(x), sn(y)) : ctx.moveTo(sn(x), sn(y)));
        ctx.lineTo(sn(c.dx), sn(c.dy)); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
        // mirino pixel: cornice quadrata che "respira" a scatti + croce
        const cx = sn(c.dx), cy = sn(c.dy), r = Math.floor(t / 400 + c.color) % 2 ? 14 : 18;
        ctx.fillStyle = col;
        [[-r, -r], [r - 6, -r], [-r, r - 2], [r - 6, r - 2]].forEach(([x, y]) => ctx.fillRect(cx + x, cy + y, 6, 2));
        [[-r, -r], [r - 2, -r], [-r, r - 6], [r - 2, r - 6]].forEach(([x, y]) => ctx.fillRect(cx + x, cy + y, 2, 6));
        ctx.fillRect(cx - 6, cy - 1, 12, 2); ctx.fillRect(cx - 1, cy - 6, 2, 12);
      });
    }

    function loop(t) {
      if (!running) return;
      if (phase === "assign" && t - lastStep > 750) {
        lastStep = t;
        if (!step() && iter > 1) { phase = "hold"; holdUntil = t + 3800; }
      } else if (phase === "hold" && t > holdUntil) seed();
      draw(t);
      requestAnimationFrame(loop);
    }

    size(); seed();
    if (reduced) {
      pts.forEach(p => { p.x = p.tx; p.y = p.ty; });
      for (let i = 0; i < 30 && step(); i++);
      cents.forEach(c => { c.dx = c.x; c.dy = c.y; c.trail = [[c.x, c.y]]; });
      pts.forEach(p => { p.col = [...RGB[p.c]]; });
      draw(0);
      return;
    }
    requestAnimationFrame(loop);

    let lastW = W;
    addEventListener("resize", () => { size(); if (Math.abs(W - lastW) > 40) { lastW = W; seed(); } });
    cv.addEventListener("mousemove", e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    cv.addEventListener("mouseleave", () => { mouse.x = mouse.y = -1e4; });
    cv.addEventListener("click", seed);
    new IntersectionObserver(([e]) => {
      const was = running; running = e.isIntersecting && !document.hidden;
      if (running && !was) requestAnimationFrame(loop);
    }).observe(cv);
    document.addEventListener("visibilitychange", () => {
      const was = running; running = !document.hidden;
      if (running && !was) requestAnimationFrame(loop);
    });
  })();

  /* ---------------- avvio ---------------- */
  applyLang(lang);
  observeReveals();
})();
