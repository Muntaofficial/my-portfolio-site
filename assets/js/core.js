/* ==========================================================================
   CORE — shared helpers, navigation, reveal, cursor and the work modal
   Vanilla JS. No dependencies. Load after data.js and before page scripts.
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA) return;
  DATA.videos = DATA.videos.filter((v) => !v.hidden);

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
  const formatMap = new Map(DATA.videoFormats.map((f) => [f.key, f]));
  const formatLabel = (key) => {
    const f = formatMap.get(key);
    return f ? `${f.label} · ${f.ratio}` : "Video";
  };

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
    sound: stroke('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500H4Z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/>'),
    muted: stroke('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500H4Z"/><path d="m16 9.500 5 5M21 9.500l-5 5"/>'),
    expand: stroke('<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>'),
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

  /* ---------- video cards: every box takes the exact shape of its video ---------- */
  const RATIO = { longform: 16 / 9, square: 1, vertical: 9 / 16 };
  const ratioOf = (v) => RATIO[v.format] || 16 / 9;

  function videoCard(v, index = 0) {
    const meta = [v.client || v.category, v.duration || v.source].filter(Boolean).join(" · ");
    return `<button type="button" class="video-card" data-open-video="${escAttr(v.id)}" data-format="${escAttr(v.format)}" data-cursor="Play" data-reveal style="--r:${ratioOf(v).toFixed(4)};--rd:${Math.min(index, 7) * 70}ms" aria-label="Play video: ${escAttr(v.title)}">
      <span class="video-card-media">
        <img src="${escAttr(v.thumb)}" alt="" loading="lazy" decoding="async">
      </span>
      <span class="video-card-body">
        <span class="video-card-text">
          <span class="video-card-title">${esc(v.title)}</span>
          <span class="video-card-meta">${esc(meta)}</span>
        </span>
        <span class="video-play" aria-hidden="true">${ICON.play}</span>
      </span>
    </button>`;
  }

  /* Rows share one height: each card grows by its own ratio, so nothing is cropped or padded. */
  function rowsHTML(rows) {
    return rows.map((row) => {
      const ids = Array.isArray(row) ? row : row.items;
      const gap = !Array.isArray(row) && row.fill ? `<i class="reel-gap" style="--r:${row.fill.toFixed(3)}"></i>` : "";
      const shapes = Array.from(new Set(ids.map((v) => v.format))).join(" ");
      return `<div class="reel-row" data-shapes="${shapes}" data-count="${ids.length}">${ids.map((v, i) => videoCard(v, i)).join("")}${gap}</div>`;
    }).join("");
  }

  /* For mixed lists (search results): fill rows up to a comfortable total width. */
  function packRows(items, width) {
    const target = width > 1000 ? 3.5 : width > 600 ? 2.5 : 1.6;
    const rows = [];
    let row = [], sum = 0;
    items.forEach((v) => {
      const r = ratioOf(v);
      if (row.length && sum + r / 2 > target) { rows.push({ items: row }); row = []; sum = 0; }
      row.push(v); sum += r;
    });
    if (row.length) rows.push({ items: row, fill: sum < target * 0.8 ? target - sum : 0 });
    return rows;
  }

  /* ---------- light and dark ---------- */
  function initTheme() {
    const root = document.documentElement;
    const buttons = qsa("[data-theme-toggle]");
    const paint = () => {
      const dark = root.dataset.theme === "dark";
      buttons.forEach((b) => {
        b.setAttribute("aria-pressed", String(dark));
        b.setAttribute("aria-label", dark ? "Switch to the light version" : "Switch to the dark version");
      });
      const meta = qs('meta[name="theme-color"]');
      if (meta) meta.content = dark ? "#0a0a0e" : "#f3f0e8";
    };
    const apply = (theme) => { root.dataset.theme = theme; paint(); };
    buttons.forEach((b) => b.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("theme", next); } catch (err) { /* private mode: lasts for this page only */ }
      if (!document.startViewTransition || reducedMotion.matches) { apply(next); return; }
      // The new version opens as a circle from the button.
      const r = b.getBoundingClientRect();
      const x = r.left + r.width / 2, y = r.top + r.height / 2;
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.classList.add("is-theming");
      const t = document.startViewTransition(() => apply(next));
      t.ready.then(() => root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 750, easing: "cubic-bezier(0.65, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
      )).catch(() => {});
      t.finished.catch(() => {}).then(() => root.classList.remove("is-theming"));
    }));
    // Follow the device until the visitor picks a version.
    const sys = window.matchMedia("(prefers-color-scheme: dark)");
    if (sys.addEventListener) sys.addEventListener("change", (e) => {
      let saved = null;
      try { saved = localStorage.getItem("theme"); } catch (err) { /* ignore */ }
      if (!saved) apply(e.matches ? "dark" : "light");
    });
    paint();
  }

  /* ---------- modal: video player ---------- */
  const modal = qs("#workModal");
  const modalPanel = qs("#modalPanel");
  const modalContent = qs("#modalContent");
  let modalState = { open: false, lastFocus: null, list: [], index: 0 };
  let hideTimer = 0;

  function videoPanelClass(v) {
    const source = String(v.source || "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    return `modal-panel is-video is-${v.format} is-src-${source}`;
  }

  /* ---------- clean player ----------
     YouTube and Vimeo draw their titles and buttons over the picture. Here the
     picture stays empty: the player's own bars fall outside the visible frame and
     the controls live in a bar underneath. */
  const isVimeo = (v) => v.video.includes("vimeo");
  const isInstagram = (v) => v.video.includes("instagram.com");
  function buildEmbed(v) {
    const sep = v.video.includes("?") ? "&" : "?";
    if (isInstagram(v)) return `${v.video}${sep}utm_source=ig_embed&utm_campaign=loading`;
    const origin = /^http/.test(location.origin) ? `&origin=${encodeURIComponent(location.origin)}` : "";
    return v.video + sep + (isVimeo(v)
      ? "autoplay=1&controls=0&title=0&byline=0&portrait=0&badge=0&dnt=1&playsinline=1&autopause=0"
      : `autoplay=1&controls=0&rel=0&playsinline=1&iv_load_policy=3&fs=0&disablekb=1&enablejsapi=1${origin}`);
  }

  const clock = (t) => `${Math.floor(t / 60)}:${pad(Math.floor(t % 60))}`;
  let player = null;
  function stopPlayer() { if (player) player.destroy(); player = null; }

  function startPlayer(v) {
    stopPlayer();
    const media = qs(".modal-media", modalContent), bar = qs(".player-bar", modalContent);
    if (!media || !bar) return;
    const frame = qs("iframe", media);
    const vimeo = isVimeo(v);
    const btn = qs("[data-player-toggle]", bar), mute = qs("[data-player-mute]", bar), full = qs("[data-player-full]", bar);
    const range = qs("input", bar), time = qs("[data-player-time]", bar);
    let playing = false, muted = false, duration = 0, now = 0, dragging = false, started = false, idle = 0;

    const say = (msg) => { if (frame.contentWindow) frame.contentWindow.postMessage(vimeo ? msg : JSON.stringify(msg), "*"); };
    const call = (yt, vm, value) => say(vimeo
      ? (value === undefined ? { method: vm } : { method: vm, value })
      : { event: "command", func: yt, args: value === undefined ? [] : [value, true] });
    const paint = () => {
      media.classList.toggle("is-playing", playing);
      btn.innerHTML = playing ? ICON.pause : ICON.play;
      btn.setAttribute("aria-label", playing ? "Pause" : "Play");
      mute.innerHTML = muted ? ICON.muted : ICON.sound;
      mute.setAttribute("aria-label", muted ? "Turn sound on" : "Turn sound off");
      if (!dragging && duration) range.value = String(Math.round((now / duration) * 1000));
      range.style.setProperty("--p", `${range.value / 10}%`);
      time.textContent = duration ? `${clock(now)} / ${clock(duration)}` : (v.duration || "");
      range.setAttribute("aria-valuetext", time.textContent);
    };
    const began = () => { started = true; media.classList.add("has-started"); media.classList.remove("is-ended", "needs-tap"); };
    const ended = () => { playing = false; media.classList.add("is-ended"); paint(); };
    const toggle = () => {
      if (!started) { call("playVideo", "play"); return; }
      if (media.classList.contains("is-ended")) { seek(0); call("playVideo", "play"); return; }
      call(playing ? "pauseVideo" : "playVideo", playing ? "pause" : "play");
      playing = !playing; paint();
    };
    const seek = (t) => { now = t; call("seekTo", "setCurrentTime", t); media.classList.remove("is-ended"); paint(); };

    const onMessage = (e) => {
      if (e.source !== frame.contentWindow) return;
      let d = e.data;
      if (typeof d === "string") { try { d = JSON.parse(d); } catch (err) { return; } }
      if (!d) return;
      if (vimeo) {
        if (d.event === "ready") hello();
        if (d.event === "timeupdate" && d.data) { now = d.data.seconds; duration = d.data.duration || duration; if (!started && now > 0) { playing = true; } if (now > 0) began(); paint(); }
        if (d.event === "play" || d.event === "playing") { playing = true; paint(); }
        if (d.event === "pause") { playing = false; paint(); }
        if (d.event === "ended" || d.event === "finish") ended();
        return;
      }
      if (d.event === "onReady") hello();
      const info = d.info;
      const state = d.event === "onStateChange" ? info : info && info.playerState;
      if (info && typeof info === "object") {
        if (info.duration) duration = info.duration;
        if (typeof info.currentTime === "number") now = info.currentTime;
        if (typeof info.muted === "boolean") muted = info.muted;
      }
      if (state === 1) { playing = true; began(); }
      if (state === 2) playing = false;
      if (state === 0) { ended(); return; }
      paint();
    };
    function hello() {
      if (vimeo) ["play", "pause", "timeupdate", "ended"].forEach((value) => say({ method: "addEventListener", value }));
      else say({ event: "listening", id: 1, channel: "widget" });
    }
    const onKey = (e) => {
      if (e.target.closest && e.target.closest("button, a, input")) return;
      if (e.key === " " || e.key === "k") { e.preventDefault(); toggle(); }
    };
    const wake = () => {
      media.classList.add("is-awake");
      clearTimeout(idle);
      idle = setTimeout(() => media.classList.remove("is-awake"), 1800);
    };
    const onFull = () => {
      const on = document.fullscreenElement === media;
      media.classList.toggle("is-full", on);
      // In full screen the bar moves in with the picture and hides when the pointer rests.
      if (on) media.append(bar); else media.after(bar);
      if (on) wake();
    };

    window.addEventListener("message", onMessage);
    document.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFull);
    frame.addEventListener("load", hello);
    const retry = setInterval(() => { if (started) clearInterval(retry); else hello(); }, 600);
    // Some phones refuse to start with sound: let the first tap reach the player itself.
    const tap = setTimeout(() => { if (!started) media.classList.add("needs-tap"); }, 2600);
    btn.addEventListener("click", toggle);
    media.addEventListener("click", (e) => { if (!e.target.closest(".player-bar")) toggle(); });
    media.addEventListener("pointermove", wake);
    mute.addEventListener("click", () => {
      muted = !muted;
      if (vimeo) say({ method: "setMuted", value: muted }); else call(muted ? "mute" : "unMute");
      paint();
    });
    range.addEventListener("input", () => { dragging = true; range.style.setProperty("--p", `${range.value / 10}%`); if (duration) time.textContent = `${clock((range.value / 1000) * duration)} / ${clock(duration)}`; });
    range.addEventListener("change", () => { dragging = false; if (duration) seek((range.value / 1000) * duration); });
    if (!document.fullscreenEnabled || !media.requestFullscreen) full.hidden = true;
    full.addEventListener("click", () => { if (document.fullscreenElement) document.exitFullscreen(); else media.requestFullscreen().catch(() => {}); });
    paint();

    player = { destroy() {
      clearInterval(retry); clearTimeout(tap); clearTimeout(idle);
      window.removeEventListener("message", onMessage);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFull);
      if (document.fullscreenElement === media) document.exitFullscreen().catch(() => {});
    } };
  }

  let lastPointerCard = null;
  document.addEventListener("click", (e) => {
    lastPointerCard = e.target.closest("[data-open-video], #heroPlay");
  }, true);

  /* Grow the dialog out of the card that opened it. */
  function growFromCard() {
    const card = lastPointerCard;
    if (!card || reducedMotion.matches || !modalPanel.animate) return;
    const from = (qs(".video-card-media, .suite-screen", card) || card).getBoundingClientRect();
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
    stopPlayer();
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
    const meta = [v.client || v.category, formatMap.get(v.format).ratio, v.duration].filter(Boolean).join(" · ");
    const ig = isInstagram(v);
    return `<div class="modal-media">
        <iframe src="${buildEmbed(v)}" title="${escAttr(v.title)}" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" ${ig ? 'scrolling="no"' : ""} loading="eager" referrerpolicy="strict-origin-when-cross-origin"></iframe>
        ${ig ? "" : `<img class="modal-poster" src="${escAttr(v.thumb)}" alt="">`}
      </div>
      ${ig ? "" : `<div class="player-bar">
        <button type="button" class="player-btn is-main" data-player-toggle aria-label="Play">${ICON.play}</button>
        <input type="range" min="0" max="1000" value="0" step="1" aria-label="Video position">
        <span class="player-time" data-player-time></span>
        <button type="button" class="player-btn" data-player-mute aria-label="Turn sound off">${ICON.sound}</button>
        <button type="button" class="player-btn" data-player-full aria-label="Full screen">${ICON.expand}</button>
      </div>`}
      <div class="modal-info">
        <div class="modal-info-top">
          <div>
            <h2 id="modalTitle">${v.title}</h2>
            <p class="modal-meta">${meta}</p>
          </div>
          ${total > 1 ? `<div class="modal-nav">
            <button type="button" class="icon-btn" data-modal-prev aria-label="Previous video">${ICON.arrowLeft}</button>
            <button type="button" class="icon-btn" data-modal-next aria-label="Next video">${ICON.arrowRight}</button>
          </div>` : ""}
        </div>
        <p class="modal-desc">${v.description}</p>
        <a class="modal-ext" href="${v.external}" target="_blank" rel="noopener">Open on ${v.source} ${ICON.arrowUpRight}</a>
      </div>`;
  }
  function showVideo(v) {
    modalPanel.className = videoPanelClass(v);
    modalContent.innerHTML = videoModalHTML(v);
    startPlayer(v);
  }

  function openVideo(id, list) {
    const v = videoMap.get(id);
    if (!v) return;
    let ids = Array.isArray(list) && list.length ? list.filter((x) => videoMap.has(x)) : [id];
    ids = Array.from(new Set(ids));
    if (!ids.includes(id)) ids.unshift(id);
    modalState = { ...modalState, list: ids, index: ids.indexOf(id) };
    showVideo(v);
    openModal();
  }

  function stepVideo(dir) {
    if (modalState.list.length < 2) return;
    const next = (modalState.index + dir + modalState.list.length) % modalState.list.length;
    const v = videoMap.get(modalState.list[next]);
    if (!v) return;
    modalState.index = next;
    showVideo(v);
    // Keep focus on the same control so the arrows can be pressed repeatedly.
    const again = qs(dir < 0 ? "[data-modal-prev]" : "[data-modal-next]", modalContent);
    if (again) again.focus({ preventScroll: true });
    if (modalState.open) document.dispatchEvent(new CustomEvent("modalopen"));
  }

  function initModal() {
    if (!modal) return;
    modal.addEventListener("click", (e) => {
      if (e.target.closest("[data-modal-close]")) { closeModal(); return; }
      const prev = e.target.closest("[data-modal-prev]");
      if (prev) { stepVideo(-1); return; }
      const next = e.target.closest("[data-modal-next]");
      if (next) { stepVideo(1); return; }
    });
    document.addEventListener("keydown", (e) => {
      if (!modalState.open) return;
      if (e.key === "Escape") { e.preventDefault(); closeModal(); return; }
      if (e.target.matches && e.target.matches("input")) { if (e.key !== "Tab") return; }
      if (e.key === "ArrowLeft") { stepVideo(-1); return; }
      if (e.key === "ArrowRight") { stepVideo(1); return; }
      if (e.key !== "Tab") return;
      const focusables = qsa("button:not([disabled]), a[href], input, [tabindex]:not([tabindex='-1'])", modal)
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
    const name = (on) => qsa("[data-open-video]", container).forEach((el) => {
      if (!on) { el.style.viewTransitionName = ""; return; }
      const r = el.getBoundingClientRect();
      if (r.bottom < -80 || r.top > window.innerHeight + 80) return;
      el.style.viewTransitionName = "card-" + el.dataset.openVideo;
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
  initTheme();
  initChrome();
  initCursor();
  initModal();
  initReveal();

  window.App = {
    DATA, ICON, qs, qsa, pad, esc, escAttr, reducedMotion, scrollBehavior,
    videoMap, formatMap, formatLabel, ratioOf,
    morph, initReveal, initCounters, animateCounter, videoCard, rowsHTML, packRows, copyText,
    openVideo, scrollToEl, closeModal, buildEmbed
  };
})();
