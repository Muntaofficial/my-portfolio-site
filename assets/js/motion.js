/* ==========================================================================
   MOTION — smooth scroll, title entrances, scroll-linked scenes, hover previews
   Optional layer: the site is complete without it. Loads last.
   Uses GSAP + ScrollTrigger and Lenis (assets/js/vendor).
   ========================================================================== */
(function () {
  "use strict";
  const A = window.App, gsap = window.gsap, ScrollTrigger = window.ScrollTrigger;
  if (!A || !gsap || !ScrollTrigger) return;
  const { qs, qsa, reducedMotion } = A;

  if (reducedMotion.matches) return;              // calm version: content only
  const root = document.documentElement;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  root.classList.add("motion");

  /* ---------- smooth scrolling (wheel only; touch keeps its native feel) ---------- */
  let lenis = null;
  if (window.Lenis && fine) {
    lenis = new window.Lenis({ lerp: 0.11, wheelMultiplier: 1, autoRaf: false });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    const lock = () => lenis.stop(), unlock = () => lenis.start();
    document.addEventListener("modalopen", lock);
    document.addEventListener("modalclose", unlock);
    document.addEventListener("scrolllock", lock);
    document.addEventListener("scrollunlock", unlock);
  }
  const goTo = (target, opts) => {
    if (lenis) { lenis.start(); lenis.scrollTo(target, { duration: 1.3, easing: (t) => 1 - Math.pow(1 - t, 4), ...opts }); }
    else if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" });
    else target.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  A.scrollToEl = (el) => { if (el) goTo(el); };

  /* ---------- split text into masked words, keeping <em> and <br> intact ---------- */
  function splitWords(el) {
    const words = [];
    const walk = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(" "); return; }
            const mask = document.createElement("span");
            const inner = document.createElement("i");
            mask.className = "w";
            inner.textContent = part;
            mask.append(inner);
            frag.append(mask);
            words.push(inner);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1 && child.tagName !== "BR") walk(child);
      });
    };
    walk(el);
    return words;
  }

  /* ---------- hero entrance ---------- */
  function heroEntrance() {
    const title = qs(".hero-title") || qs(".archive-title");
    if (!title) return;
    const em = qs("em", title);
    const words = [];
    qsa(".line", title).forEach((line) => {
      // The serif phrase stays in one piece so it can be "cut".
      Array.from(line.childNodes).forEach((n) => {
        if (n.nodeType === 3 && n.textContent.trim()) {
          const s = document.createElement("span");
          s.textContent = n.textContent;
          n.replaceWith(s);
          words.push(...splitWords(s));
        }
      });
    });
    if (em) { em.dataset.text = em.textContent; em.classList.add("cut"); words.push(em); }
    const holder = title.closest("[data-reveal]");
    if (holder) { holder.removeAttribute("data-reveal"); }

    gsap.set(words, { yPercent: 125, rotate: 5, transformOrigin: "0% 100%" });
    const rest = qsa(".hero-availability, .hero-roles, .hero-lead, .hero-actions, .hero-proof, .hero-foot");
    if (rest.length) gsap.set(rest, { autoAlpha: 0, y: 30 });
    const suite = qs("#suite");
    if (suite) {
      gsap.set(".suite-body", { rotationY: -24, rotationX: 10, z: -160, autoAlpha: 0, transformOrigin: "50% 60%" });
      gsap.set(".suite-sheet", { rotate: 0, x: 0, y: 0, z: -70, scale: 1.065, autoAlpha: 0 });
      gsap.set(".hero-seal", { scale: 0, rotate: -120 });
      gsap.set(".suite .clip", { scaleX: 0, transformOrigin: "0% 50%" });
      gsap.set(".suite-audio svg", { clipPath: "inset(0 100% 0 0)" });
    }
    const slice = () => {
      if (!em || em.classList.contains("is-cutting")) return;
      em.classList.add("is-cutting");
      setTimeout(() => em.classList.remove("is-cutting"), 1020);
    };

    const play = () => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.to(words, { yPercent: 0, rotate: 0, duration: 1.25, stagger: 0.075, clearProps: "transform" }, 0.05);
      if (rest.length) tl.to(rest, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.07, clearProps: "all" }, 0.45);
      if (suite) {
        tl.to(".suite-body", { rotationY: 0, rotationX: 0, z: 0, autoAlpha: 1, duration: 1.5 }, 0.2);
        tl.to(".suite-sheet-a", { autoAlpha: 1, rotate: -4.2, xPercent: -1.4, yPercent: 1, duration: 1.3 }, 0.75);
        tl.to(".suite-sheet-b", { autoAlpha: 1, rotate: 3.4, xPercent: 1.6, duration: 1.3 }, 0.82);
        tl.to(".suite .clip", { scaleX: 1, duration: 0.9, stagger: 0.06, clearProps: "transform" }, 0.7);
        tl.to(".suite-audio svg", { clipPath: "inset(0 0% 0 0)", duration: 1.3, ease: "power2.inOut", clearProps: "clipPath" }, 0.8);
        tl.to(".hero-seal", { scale: 1, rotate: 0, duration: 1.2, ease: "back.out(1.6)" }, 1.05);
      }
      tl.add(slice, 1.15);
    };
    if (em && fine) em.addEventListener("pointerenter", slice);
    // Wait for the display face so words never re-flow mid-entrance (but never wait long).
    const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.race([ready, new Promise((r) => setTimeout(r, 900))]).then(play);

    if (!suite) return;
    gsap.to(".hero-copy", { yPercent: -12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to("#heroVisual", { yPercent: 9, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    if (!fine) return;
    const rx = gsap.quickTo(suite, "rotationX", { duration: 0.9, ease: "power3" });
    const ry = gsap.quickTo(suite, "rotationY", { duration: 0.9, ease: "power3" });
    const shA = gsap.quickTo(".suite-sheet-a", "x", { duration: 1.2, ease: "power3" });
    const shB = gsap.quickTo(".suite-sheet-b", "x", { duration: 1.2, ease: "power3" });
    qs(".hero").addEventListener("pointermove", (e) => {
      const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
      ry(nx * 9); rx(-ny * 7); shA(nx * -26); shB(nx * 26);
    });
    qs(".hero").addEventListener("pointerleave", () => { rx(0); ry(0); shA(0); shB(0); });
  }

  /* ---------- section titles ---------- */
  function titles() {
    qsa(".section-title, .contact-title, .closing-title, .trust-head h2, .exp-head h3").forEach((h) => {
      const words = splitWords(h);
      const holder = h.closest("[data-reveal]");
      if (holder) holder.classList.add("has-split");
      gsap.set(words, { yPercent: 120, rotate: 4, transformOrigin: "0% 100%" });
      ScrollTrigger.create({
        trigger: h, start: "top 88%", once: true,
        onEnter: () => gsap.to(words, { yPercent: 0, rotate: 0, duration: 1.15, ease: "expo.out", stagger: 0.055, clearProps: "transform,willChange" })
      });
    });
  }

  /* ---------- marquees: always full, faster while you scroll, follow its direction ---------- */
  function marquees() {
    const tracks = qsa(".ticker-track").map((track, i) => {
      const items = Array.from(track.children).filter((c) => !c.classList.contains("marquee-half"));
      if (!items.length) return null;
      const group = document.createElement("div");
      group.className = "ticker-group";
      items.forEach((c) => group.append(c));
      track.replaceChildren(group);
      const box = track.parentElement;
      const m = { track, group, box, x: 0, w: 1, dir: i % 2 ? 1 : -1, speed: i % 2 ? 46 : 70, hover: 1, seen: true };
      const fill = () => {
        m.w = group.getBoundingClientRect().width || 1;
        const need = Math.ceil(window.innerWidth / m.w) + 2;
        while (track.children.length < need) { const c = group.cloneNode(true); c.setAttribute("aria-hidden", "true"); track.append(c); }
      };
      fill();
      window.addEventListener("resize", fill);
      if (document.fonts) document.fonts.ready.then(fill);
      track.classList.add("is-live");
      if (fine) {
        box.addEventListener("pointerenter", () => gsap.to(m, { hover: 0.15, duration: 0.6 }));
        box.addEventListener("pointerleave", () => gsap.to(m, { hover: 1, duration: 0.6 }));
      }
      new IntersectionObserver((e) => { m.seen = e[0].isIntersecting; }).observe(box);
      return m;
    }).filter(Boolean);
    let boost = 0, way = 1, prevY = window.scrollY;
    gsap.ticker.add((t, dtMs) => {
      const dt = Math.min(50, dtMs) / 1000;
      const y = window.scrollY, v = (y - prevY) / Math.max(dt, 0.001);
      prevY = y;
      if (Math.abs(v) > 40) way = v > 0 ? 1 : -1;
      boost += (Math.min(7, Math.abs(v) / 260) - boost) * 0.09;
      tracks.forEach((m) => {
        if (!m.seen || m.box.classList.contains("is-paused")) return;
        m.x += m.dir * way * m.speed * (1 + boost) * m.hover * dt;
        m.x = ((m.x % m.w) - m.w) % m.w;
        m.track.style.transform = `translate3d(${m.x}px,0,0) skewX(${(-boost * way * 1.1).toFixed(2)}deg)`;
      });
    });
  }

  /* ---------- about + experience ---------- */
  function about() {
    const lead = qs("#aboutLead");
    if (lead) {
      lead.innerHTML = lead.textContent.trim().split(/\s+/).map((w) => `<span class="lw">${A.esc(w)}</span>`).join(" ");
      gsap.fromTo(".about-lead .lw", { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: lead, start: "top 82%", end: "bottom 48%", scrub: true } });
    }
    const scrub = { trigger: ".about-collage", start: "top bottom", end: "bottom top", scrub: true };
    if (qs(".about-collage")) {
      gsap.fromTo(".about-photo-main img", { scale: 1.22, yPercent: -6 }, { scale: 1.06, yPercent: 5, ease: "none", scrollTrigger: scrub });
      gsap.fromTo(".about-photo-sub", { y: 70, rotate: 8 }, { y: -50, rotate: 1, ease: "none", scrollTrigger: scrub });
      gsap.fromTo(".about-sticker", { y: -20, rotate: -14 }, { y: 50, rotate: 26, ease: "none", scrollTrigger: scrub });
    }
    qsa(".exp-item").forEach((item) => ScrollTrigger.create({
      trigger: item, start: "top 66%",
      onEnter: () => item.classList.add("is-passed"),
      onLeaveBack: () => item.classList.remove("is-passed")
    }));
  }

  /* ---------- services: picture that trails the pointer over closed rows ---------- */
  function services() {
    const list = qs("#servicesList");
    if (!list || !fine) return;
    const items = qsa(".service-item", list).filter((i) => i.dataset.previewImg);
    if (!items.length) return;
    const box = document.createElement("div");
    box.className = "service-float";
    box.setAttribute("aria-hidden", "true");
    document.body.append(box);
    const imgs = new Map();
    let filled = false;
    const fill = () => {
      if (filled) return;
      filled = true;
      items.forEach((it) => { const im = new Image(); im.alt = ""; im.decoding = "async"; im.src = it.dataset.previewImg; box.append(im); imgs.set(it, im); });
    };
    const x = gsap.quickTo(box, "x", { duration: 0.7, ease: "power3" }), y = gsap.quickTo(box, "y", { duration: 0.7, ease: "power3" }), r = gsap.quickTo(box, "rotation", { duration: 0.8, ease: "power3" });
    let px = 0, settle = 0;
    list.addEventListener("pointermove", (e) => {
      fill();
      const it = e.target.closest(".service-item");
      const on = Boolean(it && imgs.has(it) && !it.classList.contains("is-open"));
      box.classList.toggle("is-on", on);
      imgs.forEach((im, k) => im.classList.toggle("is-on", k === it));
      x(Math.min(window.innerWidth - 290, e.clientX + 60)); y(e.clientY - 156);
      r(gsap.utils.clamp(-12, 12, (e.clientX - px) * 0.9)); px = e.clientX;
      clearTimeout(settle); settle = setTimeout(() => r(0), 90);
    });
    const off = () => { box.classList.remove("is-on"); r(0); };
    list.addEventListener("pointerleave", off);
    list.addEventListener("click", off);
    window.addEventListener("scroll", off, { passive: true });
  }

  /* ---------- work cards: tilt + live video preview on hover ---------- */
  function cards() {
    if (!fine) return;
    let active = null;
    const tilt = (card, e) => {
      const b = card.getBoundingClientRect();
      const nx = (e.clientX - b.left) / b.width, ny = (e.clientY - b.top) / b.height;
      card.style.setProperty("--gx", `${nx * 100}%`);
      card.style.setProperty("--gy", `${ny * 100}%`);
      gsap.to(card, { rotationY: (nx - 0.5) * 9, rotationX: (0.5 - ny) * 8, y: -6, transformPerspective: 1000, duration: 0.6, ease: "power3.out", overwrite: "auto" });
    };
    const rest = (card) => { card.classList.remove("is-tilting"); gsap.to(card, { rotationY: 0, rotationX: 0, y: 0, duration: 0.9, ease: "power3.out", overwrite: "auto", clearProps: "transform" }); };
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest ? e.target.closest(".work-card") : null;
      if (active && active !== card) { rest(active); active = null; }
      if (!card || card.hasAttribute("data-reveal") || root.classList.contains("is-morphing")) return;
      active = card;
      card.classList.add("is-tilting");
      tilt(card, e);
    }, { passive: true });
    document.addEventListener("pointerleave", () => { if (active) { rest(active); active = null; } });
  }

  function previews() {
    const net = navigator.connection;
    if (!fine || (net && (net.saveData || /2g/.test(net.effectiveType || "")))) return;
    let host = null, timer = 0, frame = null, box = null;

    const stop = () => {
      clearTimeout(timer);
      host = null;
      if (!box) return;
      const old = box;
      old.classList.remove("is-playing");
      setTimeout(() => old.remove(), 450);
      box = frame = null;
    };
    // Vimeo's player expects plain objects; YouTube's expects JSON strings.
    const say = (msg) => { if (frame && frame.contentWindow) frame.contentWindow.postMessage(msg.method ? msg : JSON.stringify(msg), "*"); };

    function start(card) {
      const v = A.videoMap.get(card.dataset.openVideo);
      const media = qs(".card-media, .video-card-media", card);
      if (!v || !media || /instagram/.test(v.video)) return;
      const vimeo = /vimeo/.test(v.video);
      const id = v.video.split("/").pop().split("?")[0];
      const src = vimeo
        ? `${v.video}&background=1&autoplay=1&muted=1&loop=1&dnt=1`
        : `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&controls=0&playsinline=1&rel=0&loop=1&playlist=${id}&start=12&enablejsapi=1&disablekb=1&iv_load_policy=3`;
      // Long-form fills the card like its thumbnail; vertical and square sit whole, as their thumbnails do.
      const ratio = v.format === "vertical" ? 9 / 16 : v.format === "square" ? 1 : 16 / 9;
      const W = media.clientWidth, H = media.clientHeight;
      const fillBox = v.format === "longform";
      let w = W, h = W / ratio;
      if (fillBox ? h < H : h > H) { h = H; w = H * ratio; }
      if (!vimeo) { w *= 1.02; h *= 1.02; }
      box = document.createElement("span");
      box.className = "live-preview";
      box.setAttribute("aria-hidden", "true");
      frame = document.createElement("iframe");
      frame.tabIndex = -1;
      frame.title = "";
      frame.allow = "autoplay; encrypted-media";
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.style.cssText = `width:${Math.ceil(w)}px;height:${Math.ceil(h)}px`;
      frame.src = src;
      const mine = frame;
      frame.addEventListener("load", () => {
        if (mine !== frame) return;
        if (vimeo) say({ method: "addEventListener", value: "timeupdate" });
        else say({ event: "listening", id: 1, channel: "widget" });
      });
      box.append(frame);
      const img = qs("img", media);
      if (img) img.after(box); else media.prepend(box);
    }

    // The picture only swaps to video once the player reports that it is really playing.
    window.addEventListener("message", (e) => {
      if (!frame || e.source !== frame.contentWindow) return;
      let d = e.data;
      if (typeof d === "string") { try { d = JSON.parse(d); } catch (err) { return; } }
      if (!d) return;
      if (d.event === "ready") say({ method: "addEventListener", value: "timeupdate" });
      const time = d.event === "timeupdate" ? d.data && d.data.seconds : d.info && d.info.currentTime;
      const state = d.info && d.info.playerState;
      if ((d.event === "timeupdate" && time > 0.15) || state === 1 || (d.event === "onStateChange" && d.info === 1)) {
        const b = box;
        setTimeout(() => { if (b === box && b) b.classList.add("is-playing"); }, d.event === "timeupdate" ? 0 : 500);
      }
    });
    document.addEventListener("pointerover", (e) => {
      const card = e.target.closest ? e.target.closest(".work-card[data-open-video], .video-card") : null;
      if (card === host) return;
      stop();
      if (!card) return;
      host = card;
      timer = setTimeout(() => { if (host === card && document.contains(card)) start(card); }, 380);
    });
    document.addEventListener("pointerleave", stop);
    document.addEventListener("modalopen", stop);
  }

  /* ---------- process: scroll moves through the six steps ---------- */
  function process() {
    const track = qs("#processTrack"), section = qs("#process");
    if (!track || !A.process || !CSS.supports("overflow", "clip")) return;
    const n = A.process.count;
    gsap.matchMedia().add("(min-width: 1025px) and (min-height: 660px)", () => {
      track.classList.add("is-scrolly");
      section.classList.add("has-scrolly");
      const tabs = qsa(".process-tab", track);
      const st = ScrollTrigger.create({
        trigger: track,
        start: () => `top ${Math.max(24, window.innerHeight / 2 - 280)}px`,
        end: () => `+=${Math.max(1, track.offsetHeight - qs(".process-shell", track).offsetHeight)}`,
        onUpdate: (self) => {
          const p = Math.min(n - 0.001, self.progress * n);
          const i = Math.floor(p);
          tabs.forEach((t, k) => t.style.setProperty("--fill", k < i ? 1 : k === i ? (p - i).toFixed(3) : 0));
          A.process.go(i);
        }
      });
      A.process.onPick = (i) => goTo(st.start + ((i + 0.35) / n) * (st.end - st.start), { duration: 0.9 });
      return () => {
        A.process.onPick = null;
        track.classList.remove("is-scrolly");
        section.classList.remove("has-scrolly");
        tabs.forEach((t) => t.style.removeProperty("--fill"));
      };
    });
  }

  /* ---------- AI terminal types itself once ---------- */
  function terminal() {
    const body = qs("#aiTerminal");
    if (!body) return;
    const lines = qsa(".tline", body);
    body.classList.add("is-waiting");
    ScrollTrigger.create({
      trigger: body, start: "top 78%", once: true,
      onEnter: () => {
        const tl = gsap.timeline();
        lines.forEach((line, i) => {
          const el = qs(".tline-text", line), full = el.textContent, o = { c: 0 };
          const cmd = line.classList.contains("is-cmd");
          tl.call(() => { el.textContent = ""; line.classList.add("is-on"); }, null, i ? "+=0.16" : 0);
          tl.to(o, { c: full.length, duration: full.length * (cmd ? 0.03 : 0.013), ease: "none", onUpdate: () => { el.textContent = full.slice(0, Math.round(o.c)); } });
        });
        tl.call(() => body.classList.remove("is-waiting"));
      }
    });
  }

  /* ---------- dark and blue sections rise over the one before ---------- */
  function handoffs() {
    ["#process", "#contact", ".site-footer"].forEach((sel) => {
      const el = qs(sel);
      if (!el || (sel === ".site-footer" && qs("#contact"))) return;
      if (sel === "#contact") { gsap.set(el, { marginTop: -56 }); gsap.set("#ai", { paddingBottom: "+=56" }); }
      gsap.fromTo(el, { clipPath: "inset(0% 5% 0% 5% round 56px 56px 0px 0px)" }, {
        clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)", ease: "none",
        scrollTrigger: { trigger: el, start: "top 92%", end: "top 30%", scrub: true }
      });
    });
  }

  /* ---------- small touches ---------- */
  function magnetic() {
    if (!fine) return;
    qsa(".btn-lg, .header-cta, .ai-actions .btn, .closing-actions .btn").forEach((b) => {
      b.classList.add("is-magnetic");
      const x = gsap.quickTo(b, "x", { duration: 0.5, ease: "power3" }), y = gsap.quickTo(b, "y", { duration: 0.5, ease: "power3" });
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.24); y((e.clientY - r.top - r.height / 2) * 0.34);
      });
      b.addEventListener("pointerleave", () => { x(0); y(0); });
    });
  }

  function wordmark() {
    const el = qs(".footer-mega");
    if (!el) return;
    el.innerHTML = Array.from(el.textContent.trim()).map((c) => `<span class="fl">${c}</span>`).join("");
    gsap.fromTo(".footer-mega .fl", { yPercent: 110 }, { yPercent: 0, stagger: 0.08, ease: "power2.out", scrollTrigger: { trigger: ".site-footer", start: "top 55%", end: "bottom bottom", scrub: 0.6 } });
    if (fine) el.addEventListener("pointerover", (e) => {
      const l = e.target.closest(".fl");
      if (!l) return;
      l.classList.add("is-hot");
      setTimeout(() => l.classList.remove("is-hot"), 420);
    });
  }

  function scrollspy() {
    if (!document.body.classList.contains("page-home")) return;
    const links = qsa(".main-nav a");
    const map = { home: "index.html", about: "#about", services: "#services", work: "work.html", contact: "#contact" };
    Object.keys(map).forEach((id) => {
      const sec = document.getElementById(id);
      if (!sec) return;
      ScrollTrigger.create({
        trigger: sec, start: "top 45%", end: "bottom 45%",
        onToggle: (s) => { if (s.isActive) links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === map[id])); }
      });
    });
  }

  /* ---------- boot ---------- */
  heroEntrance();
  titles();
  marquees();
  about();
  services();
  cards();
  previews();
  process();
  terminal();
  handoffs();
  magnetic();
  wordmark();
  scrollspy();

  // Archive filters change the page height; keep trigger positions honest.
  let t = 0;
  if ("ResizeObserver" in window) new ResizeObserver(() => { clearTimeout(t); t = setTimeout(() => ScrollTrigger.refresh(), 200); }).observe(qs("#main") || document.body);
})();
