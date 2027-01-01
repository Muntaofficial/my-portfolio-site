/* ==========================================================================
   WORK — every video, grouped by shape, with search. State lives in the URL.
   Load after data.js and core.js. Only runs on work.html.
   ========================================================================== */
(function () {
  "use strict";
  const A = window.App;
  if (!A) return;
  const { DATA, ICON, qs, qsa, esc, escAttr, formatMap } = A;
  const results = qs("#archiveResults"), filterBar = qs("#archiveFilters");
  const searchInput = qs("#archiveSearch"), searchClear = qs("#searchClear");
  if (!results || !filterBar) return;

  const ORDER = ["longform", "vertical", "square"];
  const state = { format: "all", q: "" };
  let shown = [];

  const norm = (value) => String(value || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const haystack = new Map(DATA.videos.map((v) => [v.id, norm([v.title, v.category, v.client, v.description, (v.tags || []).join(" "), v.source, formatMap.get(v.format).label, formatMap.get(v.format).ratio].join(" "))]));

  /* ---------- pieces ---------- */
  const sectionHTML = (title, body) => `<section class="archive-section" aria-label="${escAttr(title)}">
      <header class="archive-section-head" data-reveal><h2 class="archive-section-title">${esc(title)}</h2></header>
      ${body}
    </section>`;
  const gridHTML = (videos, format) => `<div class="video-grid is-${format}">${videos.map((v, i) => A.videoCard(v, i)).join("")}</div>`;
  const emptyHTML = () => `<div class="archive-empty" data-reveal>
      <span class="archive-empty-mark" aria-hidden="true">${ICON.search}</span>
      <h3>No matches <em>yet.</em></h3>
      <p>Nothing matches “<strong>${esc(state.q.trim())}</strong>”. Try a shorter word, or show everything again.</p>
      <button type="button" class="btn btn-ink" data-clear-all>Show all videos ${ICON.arrowRight}</button>
    </div>`;

  filterBar.innerHTML = [{ key: "all", label: "All" }].concat(DATA.videoFormats.map((f) => ({ key: f.key, label: `${f.label} ${f.ratio}` })))
    .map((f) => `<button type="button" class="filter-pill" data-archive-filter="${f.key}"><i class="shape-glyph is-${f.key}" aria-hidden="true"></i>${esc(f.label)}</button>`).join("");

  /* ---------- render ---------- */
  function render() {
    const q = norm(state.q.trim());
    const pool = DATA.videos.filter((v) => (state.format === "all" || v.format === state.format) && (!q || haystack.get(v.id).includes(q)));
    let html = "";
    if (q && state.format === "all") {
      shown = pool;
      html = pool.length ? sectionHTML(`Results for “${state.q.trim()}”`, `<div class="work-reel">${A.rowsHTML(A.packRows(pool, results.clientWidth))}</div>`) : "";
    } else {
      const groups = ORDER.map((key) => [formatMap.get(key), pool.filter((v) => v.format === key)]).filter((g) => g[1].length);
      shown = groups.flatMap((g) => g[1]);
      html = groups.map(([f, videos]) => sectionHTML(f.title, gridHTML(videos, f.key))).join("");
    }
    results.innerHTML = html || emptyHTML();
    A.initReveal(results);
    qsa("[data-archive-filter]", filterBar).forEach((b) => {
      const on = b.dataset.archiveFilter === state.format;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    if (searchClear) searchClear.classList.toggle("is-visible", Boolean(state.q.trim()));
    try {
      const p = new URLSearchParams();
      if (state.format !== "all") p.set("format", state.format);
      if (state.q.trim()) p.set("q", state.q.trim());
      const query = p.toString();
      history.replaceState(null, "", location.pathname + (query ? "?" + query : "") + location.hash);
    } catch (err) { /* file:// — ignore */ }
  }

  function readURL() {
    const p = new URLSearchParams(location.search);
    const f = p.get("format") || p.get("filter") || "all";   // old ?filter=… links open the full list
    state.format = formatMap.has(f) ? f : "all";
    state.q = p.get("q") || "";
    if (searchInput) searchInput.value = state.q;
  }
  const reset = () => { state.format = "all"; state.q = ""; if (searchInput) searchInput.value = ""; A.morph(results, render); };

  /* ---------- events ---------- */
  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-archive-filter]");
    if (!btn || btn.dataset.archiveFilter === state.format) return;
    state.format = btn.dataset.archiveFilter;
    A.morph(results, render);
  });
  results.addEventListener("click", (e) => {
    if (e.target.closest("[data-clear-all]")) { reset(); return; }
    const card = e.target.closest("[data-open-video]");
    if (card) A.openVideo(card.dataset.openVideo, shown.map((v) => v.id));
  });
  if (searchInput) {
    let timer = 0;
    searchInput.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(() => { state.q = searchInput.value; render(); }, 110); });
    searchInput.addEventListener("keydown", (e) => { if (e.key === "Escape" && searchInput.value) { e.preventDefault(); searchInput.value = state.q = ""; render(); } });
    if (searchClear) searchClear.addEventListener("click", () => { searchInput.value = state.q = ""; searchInput.focus({ preventScroll: true }); render(); });
    // "/" focuses the search box when not typing elsewhere
    document.addEventListener("keydown", (e) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey || document.documentElement.classList.contains("modal-open")) return;
      if (e.target.matches && e.target.matches("input, textarea, select")) return;
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    });
  }
  window.addEventListener("popstate", () => { readURL(); render(); });

  readURL();
  render();
})();
