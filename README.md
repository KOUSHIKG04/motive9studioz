# Studio Master by Motive9

Single-page marketing site. Plain HTML, CSS and JavaScript, no build step. Open `index.html` or serve the folder.

| To change | Edit |
|---|---|
| Copy, six jobs, nine divisions, styles, skill packs, FAQ, WhatsApp number | `js/data.js` |
| Colours, type, layout | `css/style.css` (tokens at the top) |
| Character files, stills and style previews | `js/art.js` |
| Behaviour: ring, filters, process, form, film player | `js/main.js` |
| Motion: team flight, desk timeline, reveals, tilt | `js/motion.js` |

**Assets:** characters (background removed, otherwise unaltered) are in `assets/team/`. Films and short silent loops are in `assets/work/`; each loop `c-name.mp4` has a still `c-name.webp`.

**Tools tabs:** edit `TOOLS` in `js/data.js`; logos are in `assets/tools/`. Google Flow and VoiceStudio are redrawn from screenshots, without their dark tiles. A tool with no icon, such as VN, shows its name in large type.

**Add a film:** put the video in `assets/work/` and add a line to `FILMS` in `js/data.js`. To show it in the hero ring, add its loop to `RING`. The numbers in `DESK` are measured from the Bevazza film; update them if you change that film.

**Divisions:** edit `DIVISIONS` in `js/data.js`. Each one has its own link, such as `/#talking-head`. The five YouTube styles are in the file but hidden; see `HIDDEN`.

**Six characters:** `assets/team/` has one cut-out per job, plus `six.webp` (no labels) and `six-labelled.webp`, both cropped from the supplied group picture.

**Before launch, confirm:** payment provider, pack prices, licence and refunds, revision policy, legal page texts, macOS install steps, permission wording for the sample films, domain, analytics tool. CTA, division, pack and form events are already pushed to `window.dataLayer`.
