# Studio Master by Motive9

Single-page marketing site. Plain HTML, CSS and JavaScript, no build step. Open `index.html` or serve the folder.

| To change | Edit |
|---|---|
| Copy, styles, team, FAQ, WhatsApp number | `js/data.js` |
| Colours, type, layout | `css/style.css` (tokens at the top) |
| Character files, stills and style previews | `js/art.js` |
| Behaviour: ring, filters, process, form, film player | `js/main.js` |
| Motion: team flight, desk timeline, reveals, tilt | `js/motion.js` |

**Assets:** characters (background removed, otherwise unaltered) are in `assets/team/`. Films and short silent loops are in `assets/work/`; each loop `c-name.mp4` has a still `c-name.webp`.

**Tools tabs:** edit `TOOLS` in `js/data.js`; logos are in `assets/tools/`. Google Flow and VoiceStudio are redrawn from screenshots, without their dark tiles. A tool with no icon, such as VN, shows its name in large type.

**Add a film:** put the video in `assets/work/` and add a line to `FILMS` in `js/data.js`. To show it in the hero ring, add its loop to `RING`. The numbers in `DESK` are measured from the Bevazza film; update them if you change that film.

**Before launch, confirm:** revision policy, pricing display, waitlist, domain, analytics tool. CTA, style and form events are already pushed to `window.dataLayer`.
