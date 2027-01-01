/* ==========================================================================
   HOME — hero reel, trust strip, about, services, selected work, process, AI
   Load after data.js and core.js.
   ========================================================================== */
(function () {
  "use strict";
  const A = window.App;
  if (!A) return;
  const { DATA, ICON, qs, qsa, pad, esc, escAttr, reducedMotion, videoMap, formatMap, formatLabel } = A;

  const HOME_WIDE = new Set(["v32", "v33"]);

  /* ========================================================================
     HERO — a working edit timeline: clips play through, the playhead can be dragged
     ======================================================================== */
  function initHero() {
    const visual = qs("#heroVisual");
    if (!visual) return;
    const hero = DATA.hero;
    const clips = hero.timeline.map((id) => videoMap.get(id)).filter(Boolean);
    if (!clips.length) return;
    const n = clips.length;
    const clipLabel = (v) => v.duration || formatMap.get(v.format).ratio;
    const lane = (key) => clips.map((v, i) => {
      const upper = v.format !== "longform";
      if ((key === "V2") !== upper) return "";
      return `<button type="button" class="clip ${upper ? "is-short" : ""}" data-clip="${i}" style="--i:${i};--thumb:url('${new URL(v.thumb, document.baseURI).href}')" aria-label="Show clip ${i + 1} of ${n}: ${escAttr(v.title)}"><span>${clipLabel(v)}</span></button>`;
    }).join("");
    // Deterministic waveform so the audio lane looks the same on every visit.
    const bars = Array.from({ length: 132 }, (_, i) => {
      const h = 0.18 + 0.82 * Math.abs(Math.sin(i * 0.37) * Math.sin(i * 0.083 + 1) * Math.cos(i * 1.9));
      return `<rect x="${i * 3}" y="${(20 - h * 18).toFixed(1)}" width="1.6" height="${(h * 36).toFixed(1)}" rx=".8"/>`;
    }).join("");

    visual.innerHTML = `
      <div class="suite" id="suite">
        <span class="suite-sheet suite-sheet-a" aria-hidden="true"></span>
        <span class="suite-sheet suite-sheet-b" aria-hidden="true"></span>
        <div class="suite-body" id="heroReel" role="group" aria-roledescription="carousel" aria-label="Featured work reel">
          <div class="suite-bar">
            <span class="suite-rec"><i aria-hidden="true"></i>Now showing</span>
            <span class="suite-tc" id="heroTc" aria-hidden="true">00:00:00:00</span>
            <span class="suite-index"><b id="heroIdx">01</b> / ${pad(n)}</span>
          </div>
          <button type="button" class="suite-screen" id="heroPlay" data-cursor="Play">
            <span class="suite-frames">
              ${clips.map((v, i) => `<span class="suite-frame ${v.format === "longform" ? "" : "is-contain"} ${i === 0 ? "is-active" : ""}" style="--thumb:url('${new URL(v.thumb, document.baseURI).href}')"><img src="${v.thumb}" alt="" ${i === 0 ? 'fetchpriority="high"' : ""} decoding="async" width="1100" height="619"></span>`).join("")}
            </span>
            <span class="suite-shade"></span>
            <span class="play-orb play-orb-lg">${ICON.play}</span>
          </button>
          <div class="suite-caption">
            <span class="suite-kicker" id="heroKicker"></span>
            <span class="suite-title" id="heroReelTitle"></span>
          </div>
          <div class="suite-timeline">
            <div class="suite-transport">
              <button type="button" id="heroPrev" aria-label="Previous clip">${ICON.arrowLeft}</button>
              <button type="button" id="heroToggle" aria-label="Pause the reel">${ICON.pause}${ICON.play}</button>
              <button type="button" id="heroNext" aria-label="Next clip">${ICON.arrowRight}</button>
            </div>
            <div class="suite-tracks" id="heroTracks" style="--n:${n}">
              <div class="suite-ruler" aria-hidden="true"></div>
              <div class="suite-lane">${lane("V2")}</div>
              <div class="suite-lane">${lane("V1")}</div>
              <div class="suite-lane suite-audio" aria-hidden="true"><svg viewBox="0 0 396 40" preserveAspectRatio="none">${bars}</svg></div>
              <span class="suite-playhead" id="heroHead" aria-hidden="true"></span>
            </div>
          </div>
        </div>
        <div class="hero-seal" aria-hidden="true">
          <svg viewBox="0 0 100 100" class="seal-ring"><defs><path id="sealCircle" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"/></defs>
            <text><textPath href="#sealCircle" startOffset="0">IDEA → SCRIPT → VIDEO → SOCIAL → AI → REPEAT → </textPath></text></svg>
          <span class="seal-center">${ICON.asterisk}</span>
        </div>
      </div>`;

    const reel = qs("#heroReel"), playBtn = qs("#heroPlay"), tracks = qs("#heroTracks"), head = qs("#heroHead");
    const frames = qsa(".suite-frame", reel), clipBtns = qsa(".clip", reel).sort((x, y) => x.dataset.clip - y.dataset.clip);
    const kickerEl = qs("#heroKicker"), titleEl = qs("#heroReelTitle"), idxEl = qs("#heroIdx"), tcEl = qs("#heroTc"), toggle = qs("#heroToggle");
    const SECONDS = 4.6;           // time each clip holds
    let pos = 0;                   // playhead position, measured in clips
    let current = -1;
    let width = 0;
    let playing = !reducedMotion.matches;
    let hold = false, modalOpen = false, onScreen = true, scrubbing = false;
    let last = 0, raf = 0, z = 1;

    const measure = () => { width = tracks.clientWidth; place(); };
    function place() {
      head.style.transform = `translate3d(${(pos / n) * width}px, 0, 0)`;
      const f = Math.floor((pos * SECONDS) * 25);
      tcEl.textContent = `00:00:${pad(Math.floor(f / 25))}:${pad(f % 25)}`;
    }

    function show(i, cut) {
      if (i === current) return;
      const first = current < 0;
      const prev = frames[current];
      const forward = i > current || (current === n - 1 && i === 0);
      current = i;
      const v = clips[i], frame = frames[i];
      frames.forEach((f, k) => f.classList.toggle("is-active", k === i));
      clipBtns.forEach((b, k) => { b.classList.toggle("is-active", k === i); b.setAttribute("aria-current", String(k === i)); });
      frame.style.zIndex = ++z;
      idxEl.textContent = pad(i + 1);
      kickerEl.textContent = `${v.category === "Cinematic & Docs" ? "Documentary" : v.source} · ${v.client || v.category}`;
      titleEl.textContent = v.title;
      playBtn.setAttribute("aria-label", `Play video: ${v.title}`);
      if (first || reducedMotion.matches || !frame.animate) return;
      const ease = "cubic-bezier(0.76, 0, 0.18, 1)";
      const time = cut ? 260 : 820;
      const from = forward ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)";
      frame.animate([{ clipPath: from }, { clipPath: "inset(0 0 0 0)" }], { duration: time, easing: ease });
      qs("img", frame).animate([{ transform: `translateX(${forward ? 18 : -18}%) scale(1.18)` }, { transform: "none" }], { duration: time + 160, easing: ease });
      if (prev) qs("img", prev).animate([{ transform: "none" }, { transform: `translateX(${forward ? -14 : 14}%)` }], { duration: time, easing: ease });
      [kickerEl, titleEl].forEach((el, k) => el.animate(
        [{ transform: "translateY(110%)", opacity: 0 }, { transform: "none", opacity: 1 }],
        { duration: cut ? 220 : 620, delay: cut ? 0 : 140 + k * 70, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "backwards" }
      ));
    }

    function seek(next, cut) {
      pos = Math.max(0, Math.min(n - 0.001, next));
      place();
      show(Math.floor(pos), cut);
    }

    const running = () => playing && !hold && !modalOpen && !scrubbing && onScreen && !document.hidden;
    function frameLoop(now) {
      raf = 0;
      if (!running()) return;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const next = pos + dt / SECONDS;
      seek(next >= n ? 0 : next);
      raf = requestAnimationFrame(frameLoop);
    }
    function sync() {
      toggle.classList.toggle("is-paused", !playing);
      toggle.setAttribute("aria-label", playing ? "Pause the reel" : "Play the reel");
      reel.classList.toggle("is-playing", playing);
      if (running() && !raf) { last = performance.now(); raf = requestAnimationFrame(frameLoop); }
    }

    playBtn.addEventListener("click", () => A.openVideo(clips[current].id, hero.timeline));
    toggle.addEventListener("click", () => { playing = !playing; sync(); });
    const jump = (d) => { seek((current + d + n) % n); sync(); };
    qs("#heroPrev").addEventListener("click", () => jump(-1));
    qs("#heroNext").addEventListener("click", () => jump(1));
    clipBtns.forEach((b, i) => b.addEventListener("click", () => seek(i)));

    // Drag anywhere on the tracks to scrub. A tap still selects the clip underneath.
    let startX = 0, pressed = false;
    const toPos = (e) => { const r = tracks.getBoundingClientRect(); return ((e.clientX - r.left) / r.width) * n; };
    tracks.addEventListener("pointerdown", (e) => { if (e.button) return; pressed = true; startX = e.clientX; });
    window.addEventListener("pointermove", (e) => {
      if (!pressed) return;
      if (!scrubbing && Math.abs(e.clientX - startX) < 5) return;
      scrubbing = true;
      tracks.classList.add("is-scrubbing");
      seek(toPos(e), true);
    });
    const release = () => {
      if (!pressed) return;
      pressed = false;
      if (!scrubbing) return;
      setTimeout(() => { scrubbing = false; tracks.classList.remove("is-scrubbing"); sync(); }, 0);
    };
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    tracks.addEventListener("click", (e) => { if (scrubbing) { e.stopPropagation(); e.preventDefault(); } else if (!e.target.closest(".clip")) seek(toPos(e)); }, true);

    // Hovering the picture holds the frame so the title can be read.
    playBtn.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") hold = true; });
    playBtn.addEventListener("pointerleave", () => { hold = false; sync(); });
    document.addEventListener("modalopen", () => { modalOpen = true; });
    document.addEventListener("modalclose", () => { modalOpen = false; hold = false; sync(); });
    document.addEventListener("visibilitychange", sync);
    if ("IntersectionObserver" in window) new IntersectionObserver((en) => { onScreen = en[0].isIntersecting; sync(); }).observe(reel);
    if ("ResizeObserver" in window) new ResizeObserver(measure).observe(tracks);
    else window.addEventListener("resize", measure);

    measure();
    seek(0);
    sync();
  }

  /* ========================================================================
     TRUST — clients marquee + stats
     ======================================================================== */
  function initTrust() {
    const marquee = qs("#clientMarquee");
    const ticker = qs("#heroMarquee");
    const star = `<span class="marquee-star" aria-hidden="true">${ICON.star}</span>`;
    const toggle = qs("#marqueeToggle");
    if (toggle && ticker) {
      toggle.addEventListener("click", () => {
        const paused = toggle.closest(".ticker").classList.toggle("is-paused");
        toggle.setAttribute("aria-pressed", String(paused));
        toggle.setAttribute("aria-label", paused ? "Resume scrolling ticker" : "Pause scrolling ticker");
      });
    }

    if (marquee && DATA.clients.length) {
      const half = DATA.clients.map((c) => `<span class="client-item">${c}${star}</span>`).join("");
      marquee.innerHTML = half + `<span aria-hidden="true" class="marquee-half">${half}</span>`;
    }
    if (ticker && DATA.hero.marquee.length) {
      const half = DATA.hero.marquee.map((t) => `<span class="ticker-item">${t}${star}</span>`).join("");
      ticker.innerHTML = half + `<span aria-hidden="true" class="marquee-half">${half}</span>`;
    }

    const grid = qs("#statsGrid");
    if (!grid) return;
    const stats = DATA.stats.map((s) => {
      let value = s.value;
      if (s.auto === "videos") value = DATA.videos.length;
      if (s.auto === "experience") value = DATA.experience.length;
      if (s.auto === "services") value = DATA.services.length;
      return { ...s, value };
    });
    grid.innerHTML = stats.map((s, i) => `<div class="stat" data-reveal style="--rd:${i * 70}ms">
        <div class="stat-value"><span data-count="${s.value}" data-suffix="${s.suffix || ""}">${s.value}${s.suffix || ""}</span></div>
        <p class="stat-label">${s.label}</p>
      </div>`).join("");
    A.initCounters(grid);
    A.initReveal(grid);
  }

  /* ========================================================================
     ABOUT + EXPERIENCE
     ======================================================================== */
  function initAbout() {
    const lead = qs("#aboutLead");
    if (!lead) return;
    const about = DATA.about;
    lead.textContent = about.lead;
    const paras = qs("#aboutParagraphs");
    if (paras) paras.innerHTML = about.paragraphs.map((p) => `<p>${p}</p>`).join("");
    const facts = qs("#aboutFacts");
    if (facts) {
      facts.innerHTML = about.facts.map((f) => `<div class="fact"><dt>${f.label}</dt><dd>${f.value}</dd></div>`).join("");
    }
    const list = qs("#expList");
    if (!list) return;
    list.innerHTML = DATA.experience.map((job, i) => `<article class="exp-item ${job.current ? "is-current" : ""}" data-reveal style="--rd:${Math.min(i, 5) * 40}ms">
        <div class="exp-date">
          <span class="exp-date-text">${job.period}</span>
          ${job.current ? '<span class="now-chip">Now</span>' : ""}
        </div>
        <div class="exp-marker" aria-hidden="true"><span></span></div>
        <div class="exp-body">
          <div class="exp-head-row">
            <h3 class="exp-role">${job.role}</h3>
            <span class="exp-company">${job.company}</span>
          </div>
          <p class="exp-summary">${job.summary}</p>
        </div>
      </article>`).join("");
    A.initReveal(list);
  }

  /* ========================================================================
     SERVICES — interactive accordion
     ======================================================================== */
  function initServices() {
    const list = qs("#servicesList");
    if (!list) return;
    const ctaText = (title) => {
      const map = {
        "Content Strategy & Planning": "Plan my content",
        "Scripts & Copywriting": "Shape my script",
        "Video Production & Motion": "Make a video",
        "Social Media Management": "Run my channel",
        "Design & Creative Direction": "Direct my visuals",
        "AI & Automation": "Build an AI workflow"
      };
      return map[title] || "Start a conversation";
    };

    list.innerHTML = DATA.services.map((s, i) => `<div class="service-item ${i === 0 ? "is-open" : ""}" data-preview-img="${s.image || ""}" data-reveal style="--rd:${i * 45}ms">
        <h3 class="service-h">
          <button type="button" class="service-trigger" id="service-trigger-${s.id}" aria-expanded="${i === 0}" aria-controls="service-panel-${s.id}">
            <span class="service-num">${s.num}</span>
            <span class="service-name"><span class="service-title">${s.title}</span><span class="service-tagline">${s.tagline}</span></span>
            <span class="service-icon" aria-hidden="true"><i></i><i></i></span>
          </button>
        </h3>
        <div class="service-panel" id="service-panel-${s.id}" role="region" aria-labelledby="service-trigger-${s.id}">
          <div class="service-panel-inner">
            <div class="service-content">
              <p class="service-desc">${s.description}</p>
              <div class="service-meta">
                <div class="service-deliverables">
                  <span class="micro-label">What you get</span>
                  <ul class="tag-list">${s.deliverables.map((d) => `<li>${d}</li>`).join("")}</ul>
                </div>
                <div class="service-fit">
                  <span class="micro-label">A good fit if…</span>
                  <p>${s.goodFor}</p>
                </div>
              </div>
              <button type="button" class="text-link service-cta" data-inquire="${s.id}" data-cursor="Go">${ctaText(s.title)} ${ICON.arrowUpRight}</button>
            </div>
          </div>
        </div>
      </div>`).join("");

    list.addEventListener("click", (e) => {
      const trigger = e.target.closest(".service-trigger");
      if (!trigger) return;
      const item = trigger.closest(".service-item");
      const wasOpen = item.classList.contains("is-open");
      qsa(".service-item", list).forEach((it) => {
        it.classList.remove("is-open");
        qs(".service-trigger", it).setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
    A.initReveal(list);
  }

  /* ========================================================================
     SELECTED WORK — filterable bento grid
     ======================================================================== */
  function homeVideoCard(v, index) {
    const layout = HOME_WIDE.has(v.id) ? "layout-wide" : "layout-std";
    const contain = v.format !== "longform" ? "media-contain" : "";
    return `<button type="button" class="work-card ${layout}" data-open-video="${v.id}" data-cursor="Play" data-reveal style="--rd:${Math.min(index, 5) * 50}ms;--thumb:url('${new URL(v.thumb, document.baseURI).href}')" aria-label="Play video: ${escAttr(v.title)}">
      <span class="card-media ${contain}">
        <img src="${v.thumb}" alt="" loading="lazy" decoding="async">
        <span class="card-shade"></span>
        <span class="card-top">
          <span class="chip chip-glass">${v.category}</span>
          ${layout === "layout-wide" ? "" : `<span class="chip chip-glass">${v.duration || formatLabel(v.format)}</span>`}
        </span>
        <span class="play-orb">${ICON.play}</span>
        <span class="card-bottom">
          <span class="card-kicker">${v.client || "Selected video"} · ${v.source}${layout === "layout-wide" && v.duration ? ` · ${v.duration}` : ""}</span>
          <span class="card-title">${v.title}</span>
        </span>
      </span>
    </button>`;
  }

  function homeCaseCard(c, index) {
    return `<button type="button" class="work-card layout-std work-card-case" data-open-case="${c.id}" data-cursor="Open" data-reveal style="--rd:${Math.min(index, 5) * 50}ms" aria-label="Open case study: ${escAttr(c.title)}">
      <span class="card-media card-media-visual">${A.workVisual(c)}</span>
    </button>`;
  }

  function ctaTileHTML(delay) {
    const total = DATA.videos.length + DATA.caseStudies.length;
    return `<a class="work-cta" href="work.html" data-reveal style="--rd:${delay}ms">
      <span class="work-cta-top"><span class="eyebrow">Full archive</span><span class="work-cta-icon">${ICON.arrowUpRight}</span></span>
      <span class="work-cta-title">See all <em>${total}</em> pieces of work.</span>
      <span class="work-cta-foot">Video · Scripts · Social · AI <span class="work-cta-arrow">${ICON.arrowRight}</span></span>
    </a>`;
  }

  function initHomeWork() {
    const grid = qs("#workBento");
    const filterBar = qs("#homeFilters");
    if (!grid || !filterBar) return;
    const all = DATA.homeSelected.map((id) => A.workMap.get(id)).filter(Boolean);
    let active = "all";

    const countFor = (key) => (key === "all" ? all.length : all.filter((item) => item.type === key).length);

    function renderFilters() {
      filterBar.innerHTML = DATA.homeFilters.map((f) => `<button type="button" class="filter-pill ${f.key === active ? "is-active" : ""}" data-home-filter="${f.key}" aria-pressed="${f.key === active}">${f.label}<span>${countFor(f.key)}</span></button>`).join("");
    }

    function render() {
      const items = active === "all" ? all : all.filter((item) => item.type === active);
      const cards = items.map((item, i) => (item.type === "video" ? homeVideoCard(item, i) : homeCaseCard(item, i))).join("");
      grid.innerHTML = cards + ctaTileHTML(Math.min(items.length, 6) * 50);
      A.initReveal(grid);
    }

    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-home-filter]");
      if (!btn || btn.dataset.homeFilter === active) return;
      active = btn.dataset.homeFilter;
      renderFilters();
      A.morph(grid, render);
    });

    // Opening cards in the modal context (hero / minis / bento).
    document.addEventListener("click", (e) => {
      const caseBtn = e.target.closest("[data-open-case]");
      if (caseBtn) { A.openCase(caseBtn.dataset.openCase); return; }
      const videoBtn = e.target.closest("[data-open-video]");
      if (!videoBtn) return;
      const id = videoBtn.dataset.openVideo;
      const bento = videoBtn.closest("#workBento");
      if (bento) {
        const list = qsa("[data-open-video]", bento).map((b) => b.dataset.openVideo);
        A.openVideo(id, list);
      } else {
        if (videoBtn.closest("#workModal")) return;
        A.openVideo(id, [id]);
      }
    });
    renderFilters();
    render();
  }

  /* ========================================================================
     PROCESS — tabbed content engine
     ======================================================================== */
  function initProcess() {
    const tabs = qs("#processTabs");
    const detail = qs("#processDetail");
    if (!tabs || !detail) return;
    const steps = DATA.process;
    if (!steps.length) return;

    tabs.innerHTML = steps.map((p, i) => `<button type="button" class="process-tab ${i === 0 ? "is-active" : ""}" id="process-tab-${i}" role="tab" aria-selected="${i === 0}" aria-controls="processDetail" tabindex="${i === 0 ? 0 : -1}" data-process-index="${i}">
        <span class="process-tab-num">${p.num}</span>
        <span class="process-tab-name">${p.title}</span>
        <span class="process-tab-line" aria-hidden="true"></span>
      </button>`).join("");

    let active = 0;
    function render(index, animate) {
      active = (index + steps.length) % steps.length;
      const p = steps[active];
      qsa(".process-tab", tabs).forEach((btn, i) => {
        btn.classList.toggle("is-active", i === active);
        btn.setAttribute("aria-selected", String(i === active));
        btn.tabIndex = i === active ? 0 : -1;
      });
      // On phones the steps are a horizontal strip: keep the chosen one in view.
      if (animate && tabs.scrollWidth > tabs.clientWidth) {
        const t = tabs.children[active];
        tabs.scrollTo({ left: t.offsetLeft - (tabs.clientWidth - t.offsetWidth) / 2, behavior: A.scrollBehavior() });
      }
      detail.setAttribute("aria-labelledby", `process-tab-${active}`);
      detail.innerHTML = `<div class="process-detail-inner ${animate ? "is-entering" : ""}">
        <span class="process-ghost" aria-hidden="true">${p.num}</span>
        <div class="process-detail-top">
          <p class="process-step-label">Step ${p.num} <span>/ ${pad(steps.length)}</span></p>
          <div class="process-dots" aria-hidden="true">${steps.map((_, i) => `<i class="${i === active ? "is-active" : ""}"></i>`).join("")}</div>
        </div>
        <h3 class="process-title">${p.title}</h3>
        <p class="process-tagline">${p.tagline}</p>
        <p class="process-text">${p.text}</p>
        <div class="process-outputs">
          <span class="micro-label">What you walk away with</span>
          <ul class="tag-list">${p.outputs.map((o) => `<li>${o}</li>`).join("")}</ul>
        </div>
        <blockquote class="process-question">${ICON.quote}<span>${p.question}</span></blockquote>
      </div>`;
    }

    // motion.js drives these steps from the scroll position on large screens.
    A.process = {
      count: steps.length,
      go(index) { if (index !== active) render(index, true); },
      onPick: null
    };
    const pick = (index) => {
      if (A.process.onPick) A.process.onPick(index);
      else if (index !== active) render(index, true);
    };

    tabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".process-tab");
      if (!btn) return;
      pick(Number(btn.dataset.processIndex));
    });
    tabs.addEventListener("keydown", (e) => {
      const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"];
      if (!keys.includes(e.key)) return;
      e.preventDefault();
      let next = active;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") next = active + 1;
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = active - 1;
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = steps.length - 1;
      next = (next + steps.length) % steps.length;
      pick(next);
      const tab = qs(`#process-tab-${next}`, tabs);
      if (tab) tab.focus({ preventScroll: true });
    });

    render(0, false);
  }

  /* ========================================================================
     AI & AUTOMATION
     ======================================================================== */
  function initAI() {
    const lead = qs("#aiLead");
    if (!lead) return;
    lead.textContent = DATA.ai.lead;

    const terminal = qs("#aiTerminal");
    if (terminal) {
      terminal.innerHTML = DATA.ai.terminal.map((l) => {
        const tag = l.tag ? `<span class="tline-tag tag-${l.tag.replace(/\s+/g, "-")}">${l.tag}</span>` : "";
        return `<div class="tline ${l.cmd.startsWith("$") ? "is-cmd" : ""}"><span class="tline-text">${esc(l.cmd)}</span>${tag}</div>`;
      }).join("") + '<span class="tline-cursor" aria-hidden="true"></span>';
    }

    const stack = qs("#aiStack");
    if (stack) {
      stack.innerHTML = DATA.ai.stack.map((g, i) => `<article class="stack-card" data-reveal style="--rd:${i * 70}ms">
          <div class="stack-head">
            <span class="stack-icon">${ICON[g.icon] || ICON.spark}</span>
            <span class="stack-index">0${i + 1}</span>
          </div>
          <h3>${g.label}</h3>
          <p class="stack-note">${g.note}</p>
          <ul class="stack-items">${g.items.map((it) => `<li>${it}</li>`).join("")}</ul>
        </article>`).join("");
      A.initReveal(stack);
    }
  }

  function bootHome() {
    initHero();
    initTrust();
    initAbout();
    initServices();
    initHomeWork();
    initProcess();
    initAI();
  }

  bootHome();
})();
