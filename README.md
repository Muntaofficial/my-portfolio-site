# Mohammad Moontasir — portfolio

Plain HTML, CSS and JavaScript. No build step. Pushing to `main` publishes to https://www.moontasir.com.bd through Vercel.

| File | What it is |
|---|---|
| `index.html`, `work.html`, `404.html` | Home, all videos, not-found page |
| `assets/js/data.js` | **All content**: videos, numbers, clients, services, process, experience |
| `assets/js/core.js` | Video cards, clean player, light/dark switch, menu, reveals |
| `assets/js/home.js`, `work.js`, `contact.js` | Page logic |
| `assets/js/art.js` | The six service motion graphics (drawn in code) |
| `assets/js/motion.js` | Scroll effects, hover previews (optional layer) |
| `assets/css/theme.css` | Light and dark colours, video boxes, player, service art |
| `assets/css/styles.css`, `motion.css`, `fonts.css` | Base design |

## Add a video
1. Save the thumbnail in its true shape as `assets/img/thumbs/work-XX.webp` (16:9, 9:16 or 1:1).
2. In `data.js` copy a line in `videos`, give it a new `id`, set `format` to `longform`, `vertical` or `square`, and paste the YouTube or Vimeo **embed** link in `video`.
3. It now appears on the videos page. To show it on the home page, put its id in `homeRows` (desktop, tablet and phone); for the hero, in `hero.timeline`.
4. `hidden: true` keeps a video off the site without deleting it.

## Rules this design follows
- Every box has the exact shape of its video. Nothing is cropped or padded.
- No text on thumbnails. Title and details sit underneath.
- Nothing on top of a playing video. The controls sit in a bar below it.
- AI photos of Moontasir are never a main element, only a soft blurred backdrop.
- Three numbers only: 250+ projects, millions of views, 7+ years.
