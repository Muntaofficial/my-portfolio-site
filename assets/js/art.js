/* ==========================================================================
   SERVICE ART — six small motion graphics, drawn in code (no photos).
   Each scene is an SVG; its movement lives in assets/css/theme.css (.art-*).
   ========================================================================== */
(function () {
  "use strict";
  const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  const svg = (name, body) => `<svg class="art art-${name}" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${body}</svg>`;

  window.SERVICE_ART = {
    /* a calendar that fills itself */
    strategy: svg("strategy", `
      <rect class="bg" width="320" height="200"/>
      <g class="sheet"><rect x="42" y="24" width="236" height="160" rx="16" fill="#fffdf8"/>
        <rect x="58" y="38" width="74" height="10" rx="5" fill="#101014"/><circle cx="252" cy="43" r="5" fill="#2b45ff"/><circle cx="236" cy="43" r="5" fill="#101014" opacity=".18"/>
        ${times(15, (i) => `<rect x="${58 + (i % 5) * 42}" y="${62 + Math.floor(i / 5) * 38}" width="36" height="32" rx="8" fill="#101014" opacity=".08"/>`)}
        ${[0, 2, 3, 6, 8, 9, 10, 13].map((i, k) => `<rect class="slot" style="--d:${k}" x="${58 + (i % 5) * 42}" y="${62 + Math.floor(i / 5) * 38}" width="36" height="32" rx="8" fill="${["#2b45ff", "#d8ff3e", "#101014"][k % 3]}"/>`).join("")}
      </g>`),
    /* a hook being written */
    scripts: svg("scripts", `
      <rect class="bg" width="320" height="200"/>
      <rect class="back" x="88" y="22" width="150" height="176" rx="14" fill="#2b45ff"/>
      <g class="page"><rect x="84" y="20" width="152" height="180" rx="14" fill="#fffdf8"/>
        <rect class="type" style="--d:0" x="102" y="42" width="112" height="18" rx="6" fill="#2b45ff"/>
        <rect class="type" style="--d:1" x="102" y="66" width="78" height="18" rx="6" fill="#2b45ff"/>
        ${[116, 96, 108, 62].map((w, i) => `<rect class="type" style="--d:${i + 2}" x="102" y="${100 + i * 18}" width="${w}" height="8" rx="4" fill="#101014" opacity=".8"/>`).join("")}
        <rect class="caret" x="172" y="150" width="4" height="16" rx="2" fill="#101014"/>
      </g>`),
    /* one cut, three shapes, one playhead */
    video: svg("video", `
      <rect class="bg" width="320" height="200"/>
      ${[["a", 96, 30, 128, 72, "#2b45ff"], ["b", 115, 21, 90, 90, "#d8ff3e"], ["c", 131, 16, 58, 100, "#fffdf8"]].map(([k, x, y, w, h, c]) => `<g class="shape shape-${k}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${c}"/><path d="M153 56v20l18-10z" fill="${k === "a" ? "#fff" : "#101014"}"/></g>`).join("")}
      <rect x="34" y="134" width="252" height="20" rx="6" fill="#fff" opacity=".08"/><rect x="34" y="160" width="252" height="20" rx="6" fill="#fff" opacity=".08"/>
      <rect x="34" y="134" width="84" height="20" rx="6" fill="#2b45ff"/><rect x="121" y="160" width="80" height="20" rx="6" fill="#d8ff3e"/><rect x="204" y="134" width="82" height="20" rx="6" fill="#fffdf8"/>
      <g class="head"><rect x="33" y="126" width="3" height="60" rx="1.5" fill="#ff4b3e"/><rect x="28.500" y="122" width="12" height="12" rx="4" fill="#ff4b3e"/></g>`),
    /* a feed that keeps moving */
    social: svg("social", `
      <rect class="bg" width="320" height="200"/>
      <defs><clipPath id="artPhone"><rect x="112" y="14" width="96" height="176" rx="18"/></clipPath></defs>
      <rect x="106" y="8" width="108" height="200" rx="24" fill="#101014"/>
      <g clip-path="url(#artPhone)"><rect x="112" y="14" width="96" height="190" fill="#fffdf8"/>
        <g class="feed">${times(4, (i) => `<rect x="120" y="${24 + i * 100}" width="80" height="${78}" rx="10" fill="${["#2b45ff", "#101014", "#d8ff3e", "#2b45ff"][i]}"/><rect x="120" y="${107 + i * 100}" width="44" height="6" rx="3" fill="#101014" opacity=".25"/>`)}</g></g>
      <g class="like"><circle cx="234" cy="66" r="24" fill="#fffdf8"/><path d="M234 78c-10-7-14-11-14-17a7.500 7.500 0 0 1 14-3.500A7.500 7.500 0 0 1 248 61c0 6-4 10-14 17z" fill="#ff4b3e"/></g>
      <g class="chat"><rect x="44" y="108" width="74" height="38" rx="14" fill="#d8ff3e"/><path d="M98 140l14 16v-20z" fill="#d8ff3e"/>${times(3, (i) => `<circle class="dot" style="--d:${i}" cx="${66 + i * 15}" cy="127" r="4.500" fill="#101014"/>`)}</g>`),
    /* a layout being nudged into place */
    design: svg("design", `
      <rect class="bg" width="320" height="200"/>
      <circle class="disc" cx="112" cy="104" r="58" fill="#2b45ff"/>
      <g class="obj"><rect x="126" y="44" width="128" height="104" rx="6" fill="#101014"/>
        <text x="190" y="118" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="700" font-size="64" letter-spacing="-3" fill="#d8ff3e">Aa</text>
        <rect x="120" y="38" width="140" height="116" fill="none" stroke="#2b45ff" stroke-width="2"/>
        ${[[120, 38], [260, 38], [120, 154], [260, 154]].map(([x, y]) => `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" rx="2" fill="#fffdf8" stroke="#2b45ff" stroke-width="2"/>`).join("")}
        <path d="M262 156l7 22 5-9 10-2z" fill="#101014" stroke="#fffdf8" stroke-width="2" stroke-linejoin="round"/></g>`),
    /* inputs, one decision point, finished outputs */
    ai: svg("ai", `
      <rect class="bg" width="320" height="200"/>
      ${["M72 48C120 48 116 100 160 100", "M72 100H160", "M72 152C120 152 116 100 160 100", "M160 100C204 100 200 66 248 66", "M160 100C204 100 200 134 248 134"].map((d, i) => `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="3"/><path class="pulse" style="--d:${i < 3 ? i : i + 1}" pathLength="100" d="${d}" fill="none" stroke="#d8ff3e" stroke-width="4" stroke-linecap="round"/>`).join("")}
      ${[48, 100, 152].map((y, i) => `<rect x="38" y="${y - 17}" width="34" height="34" rx="10" fill="${["#2b45ff", "#fffdf8", "#2b45ff"][i]}"/>`).join("")}
      <g class="core"><circle cx="160" cy="100" r="31" fill="#d8ff3e"/><path d="M160 80c1.800 12 8 18.200 20 20-12 1.800-18.200 8-20 20-1.800-12-8-18.200-20-20 12-1.800 18.200-8 20-20z" fill="#101014"/></g>
      ${[66, 134].map((y, i) => `<g class="out" style="--d:${i}"><rect x="248" y="${y - 18}" width="44" height="36" rx="10" fill="#fffdf8"/><path d="M264 ${y - 8}v16l14-8z" fill="#101014"/></g>`).join("")}`)
  };
})();
