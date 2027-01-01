# Mohammad Moontasir — Portfolio (2026)

A zero-build static portfolio for **Mohammad Moontasir**, positioned as a video content strategist and creator who covers idea → delivery (with video as one of several services). Every page is plain HTML, CSS and JavaScript — no framework, no bundler, no server code. Upload the folder to any static host and it works.

- **Live pages:** `index.html` (home), `work.html` (full archive), `404.html`
- **Total work in the archive:** 44 pieces — **35 videos** (17 long-form 16:9, 10 vertical 9:16, 8 square 1:1) and **9 case studies** (3 scripts, 3 social media, 3 AI)
- **Video sources:** YouTube 13 (6 new NDG long-form explainers), Instagram 2 (new Insights & Deen reels), Vimeo 20

---

## 1. Run it locally

Any static file server works. From this folder:

```bash
python -m http.server 4173 --bind 127.0.0.1
# then open http://127.0.0.1:4173/
```

Opening `index.html` directly from disk works for reading, but http(s) is recommended so clipboard, embeds and fonts behave like production.

## 2. Deploy it

The site is fully relative-path based, so it runs from a domain root **or** any sub-folder.

1. Upload everything in this folder (including the hidden `.nojekyll` file) to your host.
2. **GitHub Pages:** push the folder to a repository, enable Pages from the branch root. `.nojekyll` keeps the `assets/` path untouched.
3. **Netlify / Vercel / Cloudflare Pages:** drag-and-drop the folder or point the service at it. No build command, no output directory.
4. **Canonical domain:** `index.html`, `work.html`, `sitemap.xml`, `robots.txt` and the JSON-LD block use `https://www.moontasir.com.bd/`. If the site goes live on another domain, find-and-replace that string in those files (and in `assets/js/data.js` → `profile.site`).
5. **404 page:** most hosts pick up `404.html` automatically (GitHub Pages, Netlify, Cloudflare Pages). On Apache, add `ErrorDocument 404 /404.html`.

### Custom domain checklist
- Replace `https://www.moontasir.com.bd/` everywhere if the domain differs (see above).
- Update `og:image` / `twitter:image` if the domain differs — social cards need absolute URLs.
- Vimeo embeds are public/unlisted player URLs with their share hashes; if a Vimeo video is ever made private or domain-restricted, update its `video` / `external` fields in `data.js`.

## 3. Folder map

```
moontasir-portfolio/
├── index.html                  Home — hero reel, trust/stats, about, experience, 6 services,
│                               filterable bento (6 videos + 6 case studies), process tabs,
│                               AI workflow, project-brief form, footer
├── work.html                   Full archive — 35 videos + 9 case studies, search, type filters,
│                               format chips, URL state (?filter=&format=&q=), featured view
├── 404.html                    “This page took a different cut.” with routes back
├── site.webmanifest            PWA basics (name, icons, theme colour)
├── robots.txt / sitemap.xml    Crawler hints for the two public pages
├── .nojekyll                   GitHub Pages passthrough
└── assets/
    ├── css/styles.css          One stylesheet: tokens, layout, components, responsive, a11y
    ├── js/
    │   ├── data.js             ✏️ Single source of truth — profile, services, experience,
    │   │                       videos (35), case studies (9), selections, process, AI stack
    │   ├── core.js             Shared helpers, header/menu, reveal & counters, video & case modals,
    │   │                       case-study visuals (workVisual), copy, modal routing
    │   ├── home.js             Home hero reel, marquee, stats, accordion, bento filters, process tabs, AI
    │   ├── work.js             Archive rendering, filters, search, format grouping, URL sync
    │   ├── motion.js           Smooth scroll, entrances, scroll scenes, hover previews
    │   ├── vendor/             GSAP, ScrollTrigger, Lenis
    │   └── contact.js          Project brief builder → mailto / WhatsApp / copy, copy email, prefill
    ├── img/
    │   ├── thumbs/work-XX.webp 35 video thumbnails (16:9, 9:16 or 1:1 to match the video)
    │   ├── portraits/, work/  Case-study art and portrait photos
    │   └── og-cover.jpg        1200×630 social card
    ├── docs/Mohammad_Moontasir_CV_2027.pdf   Downloadable CV
    ├── favicon.ico / favicon.svg / favicon.png / apple-touch-icon.png / icon-192.png / icon-512.png
    └── logo*.png               Brand lock-ups
```

There is no build step and no dependency to install. Fonts are self-hosted in `assets/fonts`.

## 4. Editing content (the 5-minute guide)

Everything editorial lives in **`assets/js/data.js`**. You should not need to touch HTML or CSS for normal updates.

### Change a stat, bio line, service or job
- `profile`, `hero`, `about`, `experience`, `services`, `process`, `ai`, `clients`, `stats` are plain objects/arrays at the top of `data.js`.
- Stats with `"auto": "videos"` (archive count), `"auto": "experience"` (number of roles) or `"auto": "services"` are computed at runtime; the numbers in the HTML are only fallbacks.

### Add a video
1. Save its thumbnail as `assets/img/thumbs/work-40.webp` (16:9 → 1100×619, vertical → 640×1136, square → 800×800).
2. Append one object to `SITE_DATA.videos`:

```js
{
  "id": "v40", "type": "video",
  "title": "Your video title",
  "category": "AI & Motion",              // AI & Motion | Talking Head | Cinematic & Docs
  "format": "longform",                   // longform 16:9 | vertical 9:16 | square 1:1
  "duration": "8:05",                     // optional badge
  "thumb": "assets/img/thumbs/work-40.webp",
  "video": "https://www.youtube.com/embed/VIDEO_ID",   // or https://player.vimeo.com/video/ID?h=HASH or https://www.instagram.com/reel/CODE/embed/
  "external": "https://www.youtube.com/watch?v=VIDEO_ID",
  "source": "YouTube",                    // YouTube | Vimeo | Instagram
  "client": "Client name",                // optional
  "description": "One or two sentences shown in the modal.",
  "tags": ["AI & Motion", "Finance", "YouTube"],
  "featured": true
}
```

3. To place it on the home page, add its id to `homeSelected` (12 tiles + CTA tile are designed to stay balanced: 6 videos / 6 case studies). To pin it first in the archive's featured videos, add the id to `workFeaturedVideos`.
4. Counts (35 videos, 44 pieces, filter pills, archive stats, `See all 44 pieces of work`) update automatically from `data.js`. If you add a video, also update the static fallback numbers in `index.html` / `work.html` (`35`, `44`, meta descriptions) for SEO and no-JS correctness.

### Add a case study
Append to `SITE_DATA.caseStudies` with `type` one of `script`, `social`, `ai`, and optionally `relatedVideoIds` so the case modal can deep-link into related videos. Add its id to `homeSelected` if it should appear on the home page. Case-study art is rendered from tokens in `data.js` (`theme`, `kick, title, em, etc.`) or from a `bg` image path — see existing entries.

### Remove or swap a video
Delete or comment out its object in `data.js` and remove its id from `hero.timeline`, `homeSelected`, `workFeaturedVideos` and any case study's `relatedVideoIds`. `work.js` and `home.js` read whatever is in `data.js`, so the grids, filters and counts follow automatically.

### Update the CV
Replace `assets/docs/Mohammad_Moontasir_CV_2027.pdf` (keep the filename) or change `profile.cv` in `data.js` and the two "Download CV" links in `index.html` / `work.html` footers.

## 5. How the interactive parts work

- **Hero timeline (home):** the clips in `hero.timeline` (data.js) play through on a small edit timeline. Visitors can press play, pause, step, tap a clip or drag the playhead. It pauses off-screen, while a video is open and for reduced-motion users.
- **Hover previews:** on computers, resting on a YouTube or Vimeo card for a moment plays the real video, muted, inside the card. The picture only swaps once the player reports it is playing, so a blocked video simply leaves the thumbnail. Skipped on phones and data-saver connections.
- **Motion layer:** `assets/js/motion.js` + `assets/css/motion.css` (GSAP, ScrollTrigger and Lenis, stored in `assets/js/vendor`). The site works without it.
- **Video modal (shared, `core.js`):** one dialog for every play button on both pages. It builds the right embed per source — YouTube (`autoplay=1&rel=0&modestbranding=1&playsinline=1`), Vimeo (+`dnt=1`), Instagram (public `/embed/` URL, no autoplay params; opens inside a tall card with the "Open on Instagram" link below). Prev/next steps through the list the card was opened from, keyboard `←`/`→`/`Esc` work, focus is trapped and restored, background scroll locks.
- **Archive (`work.html`):** default view = *Featured videos* (newest 8: the six 2026 YouTube explainers + two Instagram reels) then *Case studies* (9). "Explore all" switches to all 35 videos grouped Long-form 16:9 → Vertical 9:16 → Square 1:1. Type pills and format chips combine; search covers titles, descriptions, tags, clients, categories and source. State is reflected in the URL (`?filter=video&format=longform&q=gold`) so views are shareable and the back button works. If JavaScript is off, the page still shows the hero, stats, links to both pages and the contact CTA.
- **Bento (home):** 12 tiles in order `v32, v38, v07, script-dream-europe, v14, v33, social-rajdhani-tea, v01, ai-product-visuals, script-financial-documents, social-insights-deen, ai-production-stack`, followed by the archive CTA. `v32` and `v33` are wide; vertical/square thumbs use a contained treatment (blurred backdrop + full image) instead of cropping. Filter pills rebuild the grid from `homeSelected`.
- **Project brief (`contact.js`):** no backend and nothing is auto-sent. The form validates 4 fields in-page, then packages the note into a ready-to-send **mailto:** link, a **wa.me** link and a **Copy brief** button. `?service=video` pre-fills the dropdown, and every service row's CTA ("Make a video", "Run my channel", …) pre-fills and scrolls to the form.
- **Accessibility:** semantic landmarks and headings, skip link, visible `:focus-visible` rings, `aria-expanded` / `aria-controls` on accordion, tabs, search, modals and mobile menu, `prefers-reduced-motion` support (reel autoplay, smooth scrolling and reveal animations switch off), decorative art marked `aria-hidden`.

## 6. Browser support & performance notes

- Evergreen Chrome, Edge, Firefox and Safari (2023+). Uses `aspect-ratio`, `clamp()`, `:focus-visible` and `text-wrap: balance` (progressive enhancement), with plain CSS custom properties instead of newer colour functions so older browsers still render correctly.
- No images are lazy-loaded above the fold: the hero card is preloaded on `index.html`. Thumbnails below the fold use `loading="lazy" decoding="async"`. Thumbnails are WebP; the only JPEG is the social card.
- Embeds are only requested when a visitor opens a video or rests the mouse on a card (preview). Nothing third-party loads with the page.
- **Instagram embeds** are the public embed view. They are subject to Instagram's own login/cookie behaviour in some regions or private sessions; the modal always shows a direct **Open on Instagram** link as a fallback.
- **Vimeo embeds** are public/unlisted player URLs. They may briefly show Vimeo's spinner while Vimeo's player boots, and some corporate networks or strict privacy extensions block them; the modal also exposes an "Open on Vimeo" link.

## 7. Content & source of truth notes

- All bio, roles, dates, services and project descriptions were written from **`Mohammad_Moontasir_CV_2027.pdf`** and the existing project material. Metrics on the page are limited to defensible counts (7+ years, 35 videos, 7 experience entries, 7 brands & teams, 6 services) rather than invented engagement numbers.
- Social links: LinkedIn (`/in/moontasir17`), Instagram (`@moontasir17`), Facebook (`/Moontasir017`), Dribbble and Layers (`moontaorababil`). There is no generic YouTube channel link on purpose — each YouTube video links to its own watch page.
- Contact: `mohmoontasir@gmail.com` · WhatsApp `+880 1601-706017` · Chattogram, Bangladesh (GMT+6).
