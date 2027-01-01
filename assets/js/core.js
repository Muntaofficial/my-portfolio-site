/* ==========================================================================
   CORE — shared helpers, navigation, reveal, cursor and the work modal
   Vanilla JS. No dependencies. Load after data.js and before page scripts.
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  /* ---------- tiny helpers ---------- */
  const qs = (sel, ctx = document) => ctx.querySelector(sel);
  const qsa = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (value) =>
    String(value == null ? "" : value).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  const escAttr = esc;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const scrollBehavior = () => (reducedMotion.matches ? "auto" : "smooth");

  /* ---------- data maps ---------- */
  const videoMap = new Map(DATA.videos.map((v) => [v.id, v]));
  const caseMap = new Map(DATA.caseStudies.map((c) => [c.id, c]));
  const workMap = new Map([...DATA.caseStudies, ...DATA.videos].map((w) => [w.id, w]));
  const formatMap = new Map(DATA.videoFormats.map((f) => [f.key, f]));
  const formatLabel = (key) => {
    const f = formatMap.get(key);
    return f ? `${f.label} · ${f.ratio}` : "Video";
  };
  const typeLabel = (type) => DATA.typeLabels[type] || type;

  /* ---------- icons ---------- */
  const stroke = (paths) =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  const fill = (paths) =>
    `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${paths}</svg>`;

  const ICON = {
    arrowUpRight: stroke('<path d="M7 17 17 7M8 7h9v9"/>'),
    arrowRight: stroke('<path d="M4 12h15M13 6l6 6-6 6"/>'),
    arrowLeft: stroke('<path d="M20 12H5M11 6l-6 6 6 6"/>'),
    arrowDown: stroke('<path d="M12 4v15M6 13l6 6 6-6"/>'),
    play: fill('<path d="M8 5.1v13.8c0 .7.8 1.1 1.4.7l10.4-6.9c.6-.4.6-1.2 0-1.6L9.4 4.4C8.8 4 8 4.4 8 5.1Z"/>'),
    pause: fill('<rect x="7" y="5" width="3.6" height="14" rx="1"/><rect x="13.4" y="5" width="3.6" height="14" rx="1"/>'),
    close: stroke('<path d="M6 6l12 12M18 6 6 18"/>'),
    check: stroke('<path d="m5 12.5 4.3 4.3L19 6.8"/>'),
    copy: stroke('<rect x="9" y="9" width="11" height="11" rx="2.2"/><path d="M5 15V5.5A2.5 2.5 0 0 1 7.5 3H17"/>'),
    search: stroke('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>'),
    quote: fill('<path d="M9.5 6C6.5 7.2 4.5 10 4.5 13.4c0 2.7 1.7 4.6 4 4.6 2 0 3.5-1.4 3.5-3.4 0-1.9-1.3-3.2-3.1-3.2-.3 0-.7 0-.9.1.4-1.4 1.5-2.5 3-3.2L9.5 6Zm8.5 0c-3 1.2-5 4-5 7.4 0 2.7 1.7 4.6 4 4.6 2 0 3.5-1.4 3.5-3.4 0-1.9-1.3-3.2-3.1-3.2-.3 0-.7 0-.9.1.4-1.4 1.5-2.5 3-3.2L18 6Z"/>'),
    asterisk: fill('<path d="M11 2h2l.4 6.4 5.1-3.9 1.1 1.7-5.4 3.8 5.4 3.8-1.1 1.7-5.1-3.9L13 22h-2l-.4-7.4-5.1 3.9-1.1-1.7 5.4-3.8-5.4-3.8 1.1-1.7 5.1 3.9L11 2Z"/>'),
    star: fill('<path d="M12 2.5c.5 5.4 4.1 9 9.5 9.5-5.4.5-9 4.1-9.5 9.5-.5-5.4-4.1-9-9.5-9.5 5.4-.5 9-4.1 9.5-9.5Z"/>'),
    terminal: stroke('<path d="m5 7 5 5-5 5M12 17h7"/>'),
    spark: fill('<path d="M12 2.8 13.9 8.7 19.8 10.6 13.9 12.5 12 18.4 10.1 12.5 4.2 10.6 10.1 8.7 12 2.8ZM19 15.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6Z"/>'),
    layers: stroke('<path d="m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5M3 17l9 5 9-5"/>'),
    sliders: stroke('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'),
    mail: stroke('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7.5 8.5 5.7 8.5-5.7"/>'),
    phone: stroke('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>'),
    pin: stroke('<path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>'),
    download: stroke('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
    chat: stroke('<path d="M20 15a3 3 0 0 1-3 3H9l-5 3V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v8Z"/><path d="M8.5 9.5h7M8.5 13h4.5"/>')
  };

  /* ---------- profile bindings (single source of truth: data.js) ---------- */
  function bindProfile() {
    const p = DATA.profile;
    qsa("[data-contact-email]").forEach((a) => {
      if (!("keepText" in a.dataset)) a.textContent = p.email;
      if (a.tagName === "A") a.href = `mailto:${p.email}`;
    });
    qsa("[data-contact-phone]").forEach((a) => {
      if (a.tagName === "A") {
        a.href = `tel:${p.phone}`;
        a.textContent = p.phoneDisplay;
      }
    });
    qsa("[data-whatsapp]").forEach((a) => {
      a.href = `https://wa.me/${p.whatsapp}`;
      if (!a.dataset.whatsappKeep) a.target = "_blank";
      a.rel = "noopener";
    });
    qsa("[data-cv]").forEach((a) => {
      a.href = p.cv;
      a.setAttribute("download", "");
    });
    qsa("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
    qsa("[data-site-name]").forEach((el) => (el.textContent = p.name));
  }

  /* ---------- header, progress bar and mobile menu ---------- */
  function initChrome() {
    const header = qs("#siteHeader");
    const progress = qs("#scrollProgress");
    let lastY = window.scrollY || 0;
    const update = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      if (header) {
        header.classList.toggle("is-scrolled", y > 24);
        if (Math.abs(y - lastY) > 6) {
          const hide = y > lastY && y > 420 && !document.body.classList.contains("menu-open") && !header.contains(document.activeElement);
          document.documentElement.classList.toggle("header-away", hide);
          lastY = y;
        }
      }
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        progress.style.transform = `scaleX(${pct})`;
      }
    };
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { update(); ticking = false; });
    }, { passive: true });
    window.addEventListener("resize", update);
    update();

    const toggle = qs("#navToggle");
    const menu = qs("#mobileMenu");
    if (!toggle || !menu) return;

    if (header) header.addEventListener("focusin", () => document.documentElement.classList.remove("header-away"));

    const setMenu = (open) => {
      if (open === document.body.classList.contains("menu-open")) return;
      document.documentElement.classList.remove("header-away");
      document.body.classList.toggle("menu-open", open);
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", String(!open));
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.dispatchEvent(new CustomEvent(open ? "scrolllock" : "scrollunlock"));
      if (open) {
        const first = qs("a, button", menu);
        if (first) setTimeout(() => first.focus({ preventScroll: true }), 180);
      }
    };

    toggle.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
    menu.addEventListener("click", (e) => {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && document.body.classList.contains("menu-open")) {
        setMenu(false);
        toggle.focus({ preventScroll: true });
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 1024 && document.body.classList.contains("menu-open")) setMenu(false);
    });
    // Close the menu if someone opens the work modal via keyboard/hash.
    document.addEventListener("modalopen", () => setMenu(false));
  }

  /* ---------- reveal on scroll ---------- */
  let revealObserver = null;
  function finishReveal(el) {
    // While the attribute is present the element carries a slow, delayed transition.
    // Removing it afterwards hands hover and press states back their own fast timing.
    const delay = parseFloat(getComputedStyle(el).getPropertyValue("--rd")) || 0;
    setTimeout(() => {
      el.removeAttribute("data-reveal");
      el.classList.remove("is-visible");
    }, 1300 + delay);
  }
  function initReveal(scope = document) {
    const els = qsa("[data-reveal]:not(.is-visible)", scope);
    if (!els.length) return;
    if (!("IntersectionObserver" in window) || reducedMotion.matches) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
            finishReveal(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -5% 0px" });
    }
    els.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- animated counters ---------- */
  function animateCounter(el) {
    if (el.dataset.counted === "1") return;
    el.dataset.counted = "1";
    const target = parseFloat(el.dataset.count || "0");
    const suffix = el.dataset.suffix || "";
    const prefix = el.dataset.prefix || "";
    if (reducedMotion.matches) {
      el.textContent = prefix + target.toLocaleString("en-US") + suffix;
      return;
    }
    const duration = 1400;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(target * eased).toLocaleString("en-US") + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  function initCounters(scope = document) {
    const els = qsa("[data-count]", scope);
    if (!els.length) return;
    if (!("IntersectionObserver" in window) || reducedMotion.matches) {
      els.forEach(animateCounter);
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.45 });
    els.forEach((el) => io.observe(el));
  }

  /* ---------- custom cursor (desktop, fine pointer only) ---------- */
  function initCursor() {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || reducedMotion.matches) return;
    const dot = document.createElement("div");
    dot.className = "cursor-dot";
    dot.setAttribute("aria-hidden", "true");
    const ring = document.createElement("div");
    ring.className = "cursor-ring";
    ring.setAttribute("aria-hidden", "true");
    ring.innerHTML = '<span class="cursor-label"></span>';
    document.body.append(dot, ring);
    document.body.classList.add("has-cursor");
    const label = qs(".cursor-label", ring);

    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my, shown = false, raf = 0;
    const show = () => { if (!shown) { shown = true; dot.classList.add("is-visible"); ring.classList.add("is-visible"); } };

    document.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      show();
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    });
    document.addEventListener("mouseleave", () => {
      shown = false;
      dot.classList.remove("is-visible");
      ring.classList.remove("is-visible");
    });
    document.addEventListener("mousedown", () => ring.classList.add("is-down"));
    document.addEventListener("mouseup", () => ring.classList.remove("is-down"));

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    loop();

    const setState = (target) => {
      const labelled = target && target.closest("[data-cursor]");
      const active = target && target.closest("a, button, [role='button'], .filter-pill, .service-trigger, summary");
      ring.classList.toggle("is-label", Boolean(labelled));
      ring.classList.toggle("is-link", Boolean(active) && !labelled);
      if (labelled) label.textContent = labelled.dataset.cursor || "View";
      else label.textContent = "";
    };
    document.addEventListener("mouseover", (e) => setState(e.target));
    document.addEventListener("mouseout", (e) => {
      if (!e.relatedTarget) setState(null);
    });
    // Keep the cursor layer from interfering with focus/scroll iframe interactions.
    window.addEventListener("blur", () => { dot.classList.remove("is-visible"); ring.classList.remove("is-visible"); cancelAnimationFrame(raf); raf = 0; });
    window.addEventListener("focus", () => { if (shown) { dot.classList.add("is-visible"); ring.classList.add("is-visible"); } if (!raf) loop(); });
    document.addEventListener("modalopen", () => setState(null));
  }

  /* ---------- shared visual renderers for case-study cards ---------- */
  function workVisual(item) {
    const v = item.visual || {};
    if (v.kind === "script") {
      return `<span class="visual visual-script theme-${esc(v.theme || "cobalt")}">
        <span class="visual-top"><span class="visual-kicker">${v.kicker}</span><span class="visual-meta">${v.meta}</span></span>
        <span class="visual-line">${v.line}</span>
        <span class="visual-foot"><span>${v.caption}</span><span class="visual-arrow">${ICON.arrowUpRight}</span></span>
      </span>`;
    }
    if (v.kind === "social") {
      const style = v.bg ? ` style="--bg:url('${new URL(v.bg, document.baseURI).href}')"` : "";
      return `<span class="visual visual-social theme-${esc(v.theme || "ink")}"${style}>
        <span class="social-backdrop"></span>
        <span class="visual-top"><span class="visual-kicker">${v.kicker}</span><span class="social-mono">${v.monogram}</span></span>
        <span class="social-body">
          <span class="social-brand">${v.brand}</span>
          <span class="visual-line">${v.line}</span>
          <span class="social-pillars">${v.pillars.map((p) => `<span>${p}</span>`).join("")}</span>
        </span>
        <span class="visual-foot"><span>${v.brand} · Case study</span><span class="visual-arrow">${ICON.arrowUpRight}</span></span>
      </span>`;
    }
    if (v.kind === "image") {
      return `<span class="visual visual-image">
        <img src="${v.image}" alt="" loading="lazy" decoding="async">
        <span class="visual-image-shade"></span>
        <span class="visual-top"><span class="visual-kicker">${v.kicker}</span><span class="visual-arrow visual-arrow-solid">${ICON.arrowUpRight}</span></span>
        <span class="visual-image-bottom"><span class="visual-line">${v.line}</span><span class="visual-caption">${v.caption}</span></span>
      </span>`;
    }
    if (v.kind === "pipeline") {
      return `<span class="visual visual-pipeline">
        <span class="visual-top"><span class="visual-kicker">${v.kicker}</span><span class="visual-meta">AI × HUMAN</span></span>
        <span class="pipe-steps">${v.steps.map((s, i) => `<span class="pipe-chip"><i>${pad(i + 1)}</i>${s}</span>`).join("")}</span>
        <span class="visual-line">${v.line}</span>
        <span class="visual-foot"><span>${item.title} · System</span><span class="visual-arrow">${ICON.arrowUpRight}</span></span>
      </span>`;
    }
    // terminal
    return `<span class="visual visual-terminal">
      <span class="visual-terminal-bar"><span class="tdots"><i></i><i></i><i></i></span><span>${v.filename || "workflow.log"}</span><span>illustrative</span></span>
      <span class="visual-terminal-body">${(v.lines || []).map((l) => `<span class="tline ${l.startsWith("$") ? "is-cmd" : ""}">${esc(l)}</span>`).join("")}</span>
      <span class="visual-foot"><span>${item.title} · System</span><span class="visual-arrow">${ICON.arrowUpRight}</span></span>
    </span>`;
  }

  /* ---------- modal: video player + case study reader ---------- */
  const modal = qs("#workModal");
  const modalPanel = qs("#modalPanel");
  const modalContent = qs("#modalContent");
  let modalState = { open: false, lastFocus: null, type: null, list: [], index: 0, related: [] };
  let hideTimer = 0;

  function videoPanelClass(v) {
    const source = String(v.source || "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    return `modal-panel is-video is-${v.format} is-src-${source}`;
  }

  function buildEmbed(item) {
    const src = typeof item === "string" ? item : item.video;
    const sep = src.includes("?") ? "&" : "?";
    // Instagram reels use their public embed view — no autoplay params needed.
    if (src.includes("instagram.com")) return src + sep + "utm_source=ig_embed&utm_campaign=loading";
    const params = src.includes("vimeo")
      ? "autoplay=1&title=0&byline=0&portrait=0&dnt=1&playsinline=1"
      : "autoplay=1&rel=0&modestbranding=1&playsinline=1";
    return src + sep + params;
  }

  let lastPointerCard = null;
  document.addEventListener("click", (e) => {
    lastPointerCard = e.target.closest("[data-open-video], [data-open-case], #heroPlay");
  }, true);

  /* Grow the dialog out of the card that opened it. */
  function growFromCard() {
    const card = lastPointerCard;
    if (!card || reducedMotion.matches || !modalPanel.animate) return;
    const from = (qs(".card-media, .video-card-media, .case-card-media", card) || card).getBoundingClientRect();
    const to = modalPanel.getBoundingClientRect();
    if (!from.width || !to.width) return;
    const dx = from.left + from.width / 2 - (to.left + to.width / 2);
    const dy = from.top + from.height / 2 - (to.top + to.height / 2);
    const scale = Math.max(0.2, Math.min(1, from.width / to.width));
    modalPanel.animate([
      { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 0.2 },
      { opacity: 1, offset: 0.35 },
      { transform: "none", opacity: 1 }
    ], { duration: 620, easing: "cubic-bezier(0.16, 1, 0.3, 1)" });
  }

  function openModal() {
    if (!modal) return;
    clearTimeout(hideTimer);
    const fresh = !modalState.open;
    if (fresh) {
      modalState.lastFocus = document.activeElement;
      const bar = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.setProperty("--scrollbar-w", `${bar}px`);
    }
    modalState.open = true;
    modal.hidden = false;
    modalPanel.scrollTop = 0;
    document.documentElement.classList.add("modal-open");
    if (fresh) growFromCard();
    requestAnimationFrame(() => {
      modal.classList.add("is-open");
      const closeBtn = qs(".modal-close", modal);
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    });
    document.dispatchEvent(new CustomEvent("modalopen"));
  }

  function closeModal() {
    if (!modal || !modalState.open) return;
    modalState.open = false;
    modal.classList.remove("is-open");
    document.documentElement.classList.remove("modal-open");
    const frame = qs("iframe", modalContent);
    if (frame) frame.src = "about:blank";
    hideTimer = setTimeout(() => {
      if (modalState.open) return;
      modal.hidden = true;
      modalContent.innerHTML = "";
      modalPanel.className = "modal-panel";
    }, 220);
    if (modalState.lastFocus && document.contains(modalState.lastFocus)) {
      modalState.lastFocus.focus({ preventScroll: true });
    }
    document.dispatchEvent(new CustomEvent("modalclose"));
  }

  function videoModalHTML(v) {
    const total = modalState.list.length;
    const hasNav = total > 1;
    const idx = Math.max(0, modalState.list.indexOf(v.id));
    const chips = [
      `<span class="chip chip-lime">${typeLabel("video")}</span>`,
      `<span class="chip chip-outline">${v.category}</span>`,
      `<span class="chip chip-outline">${formatLabel(v.format)}</span>`,
      v.duration ? `<span class="chip chip-outline">${v.duration}</span>` : ""
    ].join("");
    return `<div class="modal-media">
        <iframe src="${buildEmbed(v)}" title="${escAttr(v.title)}" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media" loading="eager" referrerpolicy="strict-origin-when-cross-origin"></iframe>
      </div>
      <div class="modal-info">
        <div class="modal-info-top">
          <div class="modal-chips">${chips}</div>
          ${hasNav ? `<div class="modal-nav">
            <button type="button" class="icon-btn" data-modal-prev aria-label="Previous video">${ICON.arrowLeft}</button>
            <span class="modal-counter">${pad(idx + 1)} / ${pad(total)}</span>
            <button type="button" class="icon-btn" data-modal-next aria-label="Next video">${ICON.arrowRight}</button>
          </div>` : ""}
        </div>
        <h2 id="modalTitle">${v.title}</h2>
        <p class="modal-desc">${v.description}</p>
        <div class="modal-foot">
          <ul class="tag-list">${v.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
          <div class="modal-ext">
            ${v.client ? `<span class="modal-client">Client · ${v.client}</span>` : ""}
            <a href="${v.external}" target="_blank" rel="noopener">Open on ${v.source} ${ICON.arrowUpRight}</a>
          </div>
        </div>
      </div>`;
  }

  function openVideo(id, list) {
    const v = videoMap.get(id);
    if (!v) return;
    let ids = Array.isArray(list) && list.length ? list.filter((x) => videoMap.has(x)) : [id];
    ids = Array.from(new Set(ids));
    if (!ids.includes(id)) ids.unshift(id);
    modalState = { ...modalState, type: "video", list: ids, index: ids.indexOf(id), related: [] };
    modalPanel.className = videoPanelClass(v);
    modalContent.innerHTML = videoModalHTML(v);
    openModal();
  }

  function stepVideo(dir) {
    if (modalState.type !== "video" || modalState.list.length < 2) return;
    const next = (modalState.index + dir + modalState.list.length) % modalState.list.length;
    const v = videoMap.get(modalState.list[next]);
    if (!v) return;
    modalState.index = next;
    modalPanel.className = videoPanelClass(v);
    modalContent.innerHTML = videoModalHTML(v);
    // Keep focus on the same control so the arrows can be pressed repeatedly.
    const again = qs(dir < 0 ? "[data-modal-prev]" : "[data-modal-next]", modalContent);
    if (again) again.focus({ preventScroll: true });
    if (modalState.open) document.dispatchEvent(new CustomEvent("modalopen"));
  }

  function caseBodyHTML(c) {
    let body = "";
    if (c.type === "script") {
      body = `<div class="script-sheet">
          <div class="script-sheet-head"><span>Script beats</span><span>${c.visual.meta || ""}</span></div>
          <ol class="beat-list">${c.beats.map((b, i) => `<li>
            <span class="beat-num">${pad(i + 1)}</span>
            <div><span class="beat-label">${b.label}</span><p>${b.text}</p></div>
          </li>`).join("")}</ol>
          ${c.note ? `<p class="case-note">${c.note}</p>` : ""}
        </div>
        <div class="case-two-col">
          <div><h3>The brief</h3><p>${c.challenge}</p></div>
          <div><h3>The approach</h3><p>${c.approach}</p></div>
        </div>
        <div class="case-block"><h3>What I delivered</h3><ul class="tag-list">${c.deliverables.map((d) => `<li>${d}</li>`).join("")}</ul></div>`;
    } else if (c.type === "social") {
      body = `<div class="case-poster">${workVisual(c)}</div>
        <div class="case-detail-list">${c.details.map((d) => `<div class="case-detail"><h3>${d.label}</h3><p>${d.text}</p></div>`).join("")}</div>`;
    } else {
      let visual = "";
      if (c.visual.kind === "image") {
        visual = `<div class="case-gallery">${c.gallery.map((g) => `<figure><img src="${g.src}" alt="${escAttr(g.alt)}" loading="lazy" decoding="async"></figure>`).join("")}</div>`;
      } else if (c.visual.kind === "pipeline") {
        visual = `<div class="case-pipeline">${c.visual.steps.map((s, i) => `<span class="case-pipe-step"><i>${pad(i + 1)}</i>${s}</span>${i < c.visual.steps.length - 1 ? `<span class="case-pipe-arrow">${ICON.arrowRight}</span>` : ""}`).join("")}</div>`;
      } else {
        visual = `<div class="terminal case-terminal">
          <div class="terminal-bar"><span class="tdots"><i></i><i></i><i></i></span><span>${c.visual.filename || "workflow.log"}</span><span class="terminal-status">illustrative</span></div>
          <div class="terminal-body">${c.visual.lines.map((l) => `<div class="tline ${l.startsWith("$") ? "is-cmd" : ""}">${esc(l)}</div>`).join("")}</div>
        </div>`;
      }
      body = `${visual}
        <div class="case-detail-list">${c.details.map((d) => `<div class="case-detail"><h3>${d.label}</h3><p>${d.text}</p></div>`).join("")}</div>
        ${c.note ? `<p class="case-note">${c.note}</p>` : ""}`;
    }

    const related = (c.relatedVideoIds || []).map((id) => videoMap.get(id)).filter(Boolean);
    const relatedHTML = related.length ? `<div class="case-related">
        <h3>Watch the work</h3>
        <div class="related-list">${related.map((v) => `<button type="button" class="related-video" data-modal-video="${v.id}">
          <span class="rel-thumb"><img src="${v.thumb}" alt="" loading="lazy" decoding="async"><span class="rel-play">${ICON.play}</span></span>
          <span class="rel-text"><em>${v.category}${v.duration ? ` · ${v.duration}` : ""}</em><strong>${v.title}</strong></span>
        </button>`).join("")}</div>
      </div>` : "";

    return `${body}
      ${relatedHTML}
      <footer class="case-foot">
        <ul class="tag-list">${c.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
        <a class="btn btn-ink" href="index.html#contact">Start a project like this ${ICON.arrowUpRight}</a>
      </footer>`;
  }

  function openCase(id) {
    const c = caseMap.get(id);
    if (!c) return;
    modalState = { ...modalState, type: "case", id, list: [], index: 0, related: c.relatedVideoIds || [] };
    modalPanel.className = "modal-panel is-case";
    modalContent.innerHTML = `<article class="case-modal">
        <header class="case-head">
          <div class="modal-chips">
            <span class="chip chip-blue">${typeLabel(c.type)}</span>
            <span class="chip chip-soft">${c.period}</span>
          </div>
          <h2 id="modalTitle">${c.title}</h2>
          <p class="case-summary">${c.summary}</p>
          <dl class="case-meta">
            <div><dt>Client / context</dt><dd>${c.client}</dd></div>
            <div><dt>Role</dt><dd>${c.role}</dd></div>
          </dl>
        </header>
        ${caseBodyHTML(c)}
      </article>`;
    openModal();
  }

  function initModal() {
    if (!modal) return;
    modal.addEventListener("click", (e) => {
      if (e.target.closest("[data-modal-close]")) { closeModal(); return; }
      const prev = e.target.closest("[data-modal-prev]");
      if (prev) { stepVideo(-1); return; }
      const next = e.target.closest("[data-modal-next]");
      if (next) { stepVideo(1); return; }
      const related = e.target.closest("[data-modal-video]");
      if (related) {
        const id = related.dataset.modalVideo;
        const list = modalState.related && modalState.related.includes(id) ? modalState.related : [id];
        openVideo(id, list);
      }
    });
    document.addEventListener("keydown", (e) => {
      if (!modalState.open) return;
      if (e.key === "Escape") { e.preventDefault(); closeModal(); return; }
      if (e.key === "ArrowLeft") { stepVideo(-1); return; }
      if (e.key === "ArrowRight") { stepVideo(1); return; }
      if (e.key !== "Tab") return;
      const focusables = qsa("button:not([disabled]), a[href], iframe, [tabindex]:not([tabindex='-1'])", modal)
        .filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === modalPanel)) {
        e.preventDefault(); last.focus({ preventScroll: true });
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus({ preventScroll: true });
      }
    });
  }

  /* ---------- filter morph: cards glide to their new places ---------- */
  function morph(container, update) {
    if (!document.startViewTransition || reducedMotion.matches || document.hidden) { update(); return; }
    const name = (on) => qsa("[data-open-video], [data-open-case], .work-cta", container).forEach((el) => {
      if (!on) { el.style.viewTransitionName = ""; return; }
      const r = el.getBoundingClientRect();
      if (r.bottom < -80 || r.top > window.innerHeight + 80) return;
      el.style.viewTransitionName = "card-" + (el.dataset.openVideo || el.dataset.openCase || "cta");
    });
    const root = document.documentElement;
    root.classList.add("is-morphing");
    name(true);
    const vt = document.startViewTransition(() => {
      update();
      qsa("[data-reveal]", container).forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight + 80) el.removeAttribute("data-reveal");
      });
      name(true);
    });
    vt.ready.catch(() => {});
    vt.finished.finally(() => { name(false); root.classList.remove("is-morphing"); });
  }

  /* ---------- clipboard helper ---------- */
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (err) { /* fall through to legacy path */ }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch (err) {
      return false;
    }
  }

  /* Smooth scroll to an element; motion.js swaps in the eased version. */
  function scrollToEl(el) {
    if (el) el.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  }

  /* ---------- boot ---------- */
  bindProfile();
  initChrome();
  initCursor();
  initModal();
  initReveal();

  window.App = {
    DATA, ICON, qs, qsa, pad, esc, escAttr, reducedMotion, scrollBehavior,
    videoMap, caseMap, workMap, formatMap, formatLabel, typeLabel,
    morph, initReveal, initCounters, animateCounter, workVisual, copyText,
    openVideo, openCase, scrollToEl, closeModal, buildEmbed
  };
})();
