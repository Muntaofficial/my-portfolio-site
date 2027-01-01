/* ==========================================================================
   WORK — filterable archive: search, format grouping, featured view, URL state
   Load after data.js and core.js. Only runs on work.html.
   ========================================================================== */
(function () {
  "use strict";
  const A = window.App;
  if (!A) return;

  const { DATA, ICON, qs, qsa, pad, esc, escAttr, videoMap, caseMap, formatMap, formatLabel, typeLabel } = A;
  const results = qs("#archiveResults");
  if (!results) return;

  const filterBar = qs("#archiveFilters");
  const formatBar = qs("#archiveFormats");
  const countEl = qs("#archiveCount");
  const searchInput = qs("#archiveSearch");
  const searchClear = qs("#searchClear");
  const clearAllBtn = qs("#archiveClear");
  const subRow = qs("#toolbarSub");
  const toolbar = qs(".archive-toolbar");

  const FILTERS = DATA.workFilters;
  const FORMATS = DATA.videoFormats;
  const ALLOWED_FILTERS = new Set(FILTERS.map((f) => f.key));
  const ALIASES = { videos: "video", scripts: "script" };

  const state = { filter: "all", format: "all", q: "" };
  let visibleVideoIds = [];
  let searchTimer = 0;

  /* ---------- helpers ---------- */
  const norm = (value) =>
    String(value || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  function videoHaystack(v) {
    return norm([
      v.title, v.category, v.client, v.description, (v.tags || []).join(" "),
      formatLabel(v.format), typeLabel("video"), v.source
    ].join(" "));
  }
  function caseHaystack(c) {
    const extras = [];
    if (c.beats) c.beats.forEach((b) => extras.push(b.label, b.text));
    if (c.details) c.details.forEach((d) => extras.push(d.label, d.text));
    if (c.deliverables) extras.push(c.deliverables.join(" "));
    if (c.visual && c.visual.pillars) extras.push(c.visual.pillars.join(" "));
    if (c.visual && c.visual.steps) extras.push(c.visual.steps.join(" "));
    return norm([
      c.title, c.client, c.role, c.period, c.summary, c.challenge, c.approach,
      (c.tags || []).join(" "), extras.join(" "), typeLabel(c.type)
    ].join(" "));
  }
  const videoMatches = (v, q) => !q || videoHaystack(v).includes(q);
  const caseMatches = (c, q) => !q || caseHaystack(c).includes(q);

  const filterCount = (key) => {
    if (key === "all") return DATA.videos.length + DATA.caseStudies.length;
    if (key === "video") return DATA.videos.length;
    return DATA.caseStudies.filter((c) => c.type === key).length;
  };

  /* ---------- cards ---------- */
  function caseCard(c, index) {
    return `<button type="button" class="case-card" data-open-case="${escAttr(c.id)}" data-reveal style="--rd:${Math.min(index, 6) * 45}ms" aria-label="Open case study: ${escAttr(c.title)}">
      <span class="case-card-media">${A.workVisual(c)}</span>
      <span class="case-card-meta"><span>${esc(typeLabel(c.type))}</span><span>${esc(c.period || "")}</span></span>
      <span class="case-card-title">${esc(c.title)}</span>
      <span class="case-card-summary">${esc(c.summary)}</span>
    </button>`;
  }

  function videoCard(v, index) {
    const f = formatMap.get(v.format);
    const ratio = f ? f.ratio : "Video";
    return `<button type="button" class="video-card" data-open-video="${escAttr(v.id)}" data-format="${escAttr(v.format)}" data-reveal style="--rd:${Math.min(index, 7) * 40}ms;--thumb:url('${new URL(v.thumb, document.baseURI).href}')" aria-label="Play video: ${escAttr(v.title)}">
      <span class="video-card-media">
        <img src="${escAttr(v.thumb)}" alt="" loading="lazy" decoding="async" width="640" height="480">
        <span class="video-top-chips">
          <span class="chip chip-glass">${esc(ratio)}</span>
          <span class="chip chip-glass">${esc(v.duration || v.source)}</span>
        </span>
        <span class="play-orb play-orb-sm video-play" aria-hidden="true">${ICON.play}</span>
      </span>
      <span class="video-card-body">
        <span class="video-card-cat"><i>${esc(v.category)}</i></span>
        <span class="video-card-title">${esc(v.title)}</span>
        <span class="video-card-meta">${esc(v.client || "Selected work")} · ${esc(v.source)}</span>
      </span>
    </button>`;
  }

  /* ---------- section builders ---------- */
  function sectionHTML({ title, note, items, kind, layout }) {
    if (!items.length) return "";
    const gridClass = kind === "video" ? `archive-grid video-grid is-${layout || "mixed"}` : "archive-grid archive-grid-3";
    const cards = items.map((item, i) => (kind === "video" ? videoCard(item, i) : caseCard(item, i))).join("");
    return `<section class="archive-section" aria-label="${escAttr(title.replace(/<[^>]+>/g, ""))}">
      <header class="archive-section-head" data-reveal>
        <h2 class="archive-section-title">${title}</h2>
        <span class="archive-section-note">${note}</span>
      </header>
      <div class="${gridClass}">${cards}</div>
    </section>`;
  }

  function exploreBanner() {
    return `<div class="explore-banner" data-reveal>
      <div class="explore-banner-copy">
        <span class="eyebrow">Full video library</span>
        <h3 class="explore-banner-title">${DATA.videos.length} videos — from six-second cuts to <em>long-form films.</em></h3>
      </div>
      <button type="button" class="btn btn-lime" data-explore-all>Explore all ${DATA.videos.length} videos ${ICON.arrowDown}</button>
    </div>`;
  }

  function emptyState() {
    const query = state.q.trim();
    return `<div class="archive-empty" data-reveal>
      <span class="archive-empty-mark" aria-hidden="true">${ICON.search}</span>
      <h3>No matches <em>yet.</em></h3>
      <p>${query ? `Nothing matches “<strong>${esc(query)}</strong>” inside this filter.` : "Nothing matches this combination right now."} Try a shorter search or clear the filters to see everything.</p>
      <button type="button" class="btn btn-ink" data-clear-all>Clear filters ${ICON.arrowRight}</button>
    </div>`;
  }

  /* ---------- toolbar rendering ---------- */
  function renderFilters() {
    if (!filterBar) return;
    filterBar.innerHTML = FILTERS.map((f) => `<button type="button" class="filter-pill ${f.key === state.filter ? "is-active" : ""}" data-archive-filter="${f.key}" aria-pressed="${f.key === state.filter}">${esc(f.label)}<span>${filterCount(f.key)}</span></button>`).join("");
  }

  function renderFormats() {
    if (!formatBar) return;
    const total = DATA.videos.length;
    const items = [{ key: "all", label: "All formats", count: total }].concat(
      FORMATS.map((f) => ({ key: f.key, label: `${f.label} · ${f.ratio}`, count: DATA.videos.filter((v) => v.format === f.key).length }))
    );
    formatBar.innerHTML = `<span class="format-label">Format</span>` + items.map((f) =>
      `<button type="button" class="format-chip ${f.key === state.format ? "is-active" : ""}" data-archive-format="${f.key}" aria-pressed="${f.key === state.format}">${esc(f.label)}<span>${f.count}</span></button>`
    ).join("");
  }

  function updateToolbar(total) {
    const searching = Boolean(state.q.trim());
    if (countEl) {
      if (searching) countEl.innerHTML = `<strong>${total}</strong> ${total === 1 ? "result" : "results"} for “${esc(state.q.trim())}”`;
      else if (state.filter === "all") countEl.innerHTML = `<strong>${DATA.workFeaturedVideos.length}</strong> featured videos + <strong>${DATA.caseStudies.length}</strong> case studies`;
      else countEl.innerHTML = `<strong>${total}</strong> ${total === 1 ? "piece" : "pieces"} shown`;
    }
    if (clearAllBtn) {
      const dirty = state.filter !== "all" || state.format !== "all" || searching;
      clearAllBtn.classList.toggle("is-visible", dirty);
    }
    if (searchClear) searchClear.classList.toggle("is-visible", searching);
    if (subRow) subRow.classList.toggle("is-video-mode", state.filter === "video");
    if (formatBar) formatBar.classList.toggle("is-visible", state.filter === "video");
  }

  function updateURL() {
    try {
      const p = new URLSearchParams();
      if (state.filter !== "all") p.set("filter", state.filter);
      if (state.filter === "video" && state.format !== "all") p.set("format", state.format);
      if (state.q.trim()) p.set("q", state.q.trim());
      const query = p.toString();
      const next = window.location.pathname + (query ? "?" + query : "") + window.location.hash;
      window.history.replaceState(null, "", next);
    } catch (err) { /* file:// or restricted history — ignore */ }
  }

  /* ---------- main render ---------- */
  function render() {
    const query = norm(state.q.trim());
    let html = "";
    let total = 0;
    visibleVideoIds = [];

    if (state.filter === "all") {
      if (query) {
        const caseHits = DATA.caseStudies.filter((c) => caseMatches(c, query));
        const videoHits = DATA.videos.filter((v) => videoMatches(v, query));
        visibleVideoIds = videoHits.map((v) => v.id);
        total = caseHits.length + videoHits.length;
        if (total) {
          if (caseHits.length) html += sectionHTML({ title: "Matching case studies", note: `${caseHits.length} ${caseHits.length === 1 ? "piece" : "pieces"}`, items: caseHits, kind: "case" });
          if (videoHits.length) html += sectionHTML({ title: "Matching videos", note: `${videoHits.length} of ${DATA.videos.length} videos`, items: videoHits, kind: "video" });
        }
      } else {
        // Videos lead the archive: the newest six YouTube long-forms, then the two Instagram reels.
        const cases = DATA.caseStudies;
        const featured = DATA.workFeaturedVideos.map((id) => videoMap.get(id)).filter(Boolean);
        visibleVideoIds = featured.map((v) => v.id);
        total = cases.length + featured.length;
        html = sectionHTML({ title: "Featured videos", note: `Newest first · ${featured.length} of ${DATA.videos.length} videos`, items: featured, kind: "video", layout: "featured" })
          + sectionHTML({ title: "Case studies", note: "Scripts · Social · AI & automation", items: cases, kind: "case" })
          + exploreBanner();
      }
    } else if (state.filter === "video") {
      let vids = DATA.videos.filter((v) => videoMatches(v, query));
      if (state.format !== "all") vids = vids.filter((v) => v.format === state.format);
      visibleVideoIds = vids.map((v) => v.id);
      total = vids.length;
      if (state.format === "all") {
        // Long-form first so the newest uploads open the full video library; then vertical, then square.
        const groupOrder = ["longform", "vertical", "square"].map((key) => formatMap.get(key)).filter(Boolean);
        groupOrder.forEach((f) => {
          const group = vids.filter((v) => v.format === f.key);
          if (!group.length) return;
          html += sectionHTML({
            title: `${f.title} <em>${f.ratio}</em>`,
            note: `${group.length} ${group.length === 1 ? "video" : "videos"} · ${f.note}`,
            items: group, kind: "video", layout: f.key
          });
        });
      } else {
        const f = formatMap.get(state.format);
        if (f) {
          html = sectionHTML({
            title: `${f.title} <em>${f.ratio}</em>`,
            note: `${vids.length} ${vids.length === 1 ? "video" : "videos"} · ${f.note}`,
            items: vids, kind: "video", layout: f.key
          });
        }
      }
    } else {
      const titles = {
        script: `Scripts & <em>writing.</em>`,
        social: `Social media <em>in practice.</em>`,
        ai: `AI & <em>automation.</em>`
      };
      const notes = {
        script: "Representative script beats & structure",
        social: "Channels, calendars & brand voice",
        ai: "Workflows, visuals & custom tools"
      };
      const cases = DATA.caseStudies.filter((c) => c.type === state.filter && caseMatches(c, query));
      total = cases.length;
      if (cases.length) html = sectionHTML({ title: titles[state.filter] || typeLabel(state.filter), note: notes[state.filter] || "", items: cases, kind: "case" });
    }

    results.innerHTML = html || emptyState();
    if (A.initReveal) A.initReveal(results);
    renderFilters();
    renderFormats();
    updateToolbar(total);
    updateURL();
  }

  /* ---------- state changes ---------- */
  function setState(patch, opts = {}) {
    Object.assign(state, patch);
    if (state.filter !== "video") state.format = "all";
    if (searchInput && typeof patch.q === "string" && searchInput.value !== patch.q) searchInput.value = patch.q;
    if (opts.instant) render(); else A.morph(results, render);
    if (opts.scroll) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  function readURL() {
    let changed = false;
    try {
      const p = new URLSearchParams(window.location.search);
      let f = p.get("filter") || p.get("type") || "all";
      f = ALIASES[f] || f;
      if (ALLOWED_FILTERS.has(f)) { state.filter = f; changed = true; }
      if (state.filter === "video") {
        const fm = p.get("format") || "all";
        if (fm === "all" || formatMap.has(fm)) { state.format = fm; changed = true; }
      }
      const q = p.get("q");
      if (q) { state.q = q; if (searchInput) searchInput.value = q; changed = true; }
    } catch (err) { /* ignore */ }
    return changed;
  }

  /* ---------- events ---------- */
  if (filterBar) {
    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-archive-filter]");
      if (!btn) return;
      const key = btn.dataset.archiveFilter;
      if (key === state.filter) return;
      setState({ filter: key, format: "all" });
    });
  }
  qsa("[data-jump-filter]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      setState({ filter: btn.dataset.jumpFilter, format: "all", q: "" }, { instant: true });
      A.scrollToEl(qs("#archive"));
    });
  });
  if (formatBar) {
    formatBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-archive-format]");
      if (!btn) return;
      const key = btn.dataset.archiveFormat;
      if (key === state.format) return;
      setState({ filter: "video", format: key });
    });
  }
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      clearTimeout(searchTimer);
      const value = searchInput.value;
      searchTimer = setTimeout(() => {
        state.q = value;
        render();
      }, 110);
    });
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && searchInput.value) {
        e.preventDefault();
        state.q = "";
        searchInput.value = "";
        render();
      }
    });
  }
  if (searchClear) {
    searchClear.addEventListener("click", () => {
      state.q = "";
      if (searchInput) { searchInput.value = ""; searchInput.focus({ preventScroll: true }); }
      render();
    });
  }
  if (clearAllBtn) {
    clearAllBtn.addEventListener("click", () => {
      setState({ filter: "all", format: "all", q: "" });
    });
  }
  results.addEventListener("click", (e) => {
    const explore = e.target.closest("[data-explore-all]");
    if (explore) {
      setState({ filter: "video", format: "all", q: "" }, { instant: true });
      A.scrollToEl(qs("#archive"));
      return;
    }
    const clear = e.target.closest("[data-clear-all]");
    if (clear) {
      setState({ filter: "all", format: "all", q: "" });
      return;
    }
    const caseBtn = e.target.closest("[data-open-case]");
    if (caseBtn) { A.openCase(caseBtn.dataset.openCase); return; }
    const videoBtn = e.target.closest("[data-open-video]");
    if (videoBtn) {
      const id = videoBtn.dataset.openVideo;
      A.openVideo(id, visibleVideoIds.length ? visibleVideoIds : [id]);
    }
  });

  // "/" focuses search when not typing elsewhere
  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
    if (document.documentElement.classList.contains("modal-open")) return;
    if (!searchInput) return;
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
  });

  // Live response to browser back/forward if query changes (e.g. pasted share links).
  window.addEventListener("popstate", () => {
    state.filter = "all"; state.format = "all"; state.q = "";
    if (searchInput) searchInput.value = "";
    readURL();
    render();
  });

  /* ---------- boot ---------- */
  const setText = (sel, val) => { const el = qs(sel); if (el) el.textContent = val; };
  setText("#statVideos", DATA.videos.length);
  setText("#statCases", DATA.caseStudies.length);
  setText("#statTotal", DATA.videos.length + DATA.caseStudies.length);
  qsa("[data-jump-count]").forEach((el) => { el.textContent = filterCount(el.dataset.jumpCount); });
  readURL();
  if (searchInput) searchInput.value = state.q;
  render();
})();
