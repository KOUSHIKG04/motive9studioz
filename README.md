# Studio Master by Motive9

Single-page marketing site. Plain HTML, CSS and JavaScript, no build step. Open `index.html` or serve the folder.

| To change | Edit |
|---|---|
| Copy, styles, team, FAQ, WhatsApp number | `js/data.js` |
| Colours, type, layout | `css/style.css` (tokens at the top) |
| Drawn characters and style previews | `js/art.js` |
| Behaviour | `js/main.js` |

**Swap in the real character renders:** put them in `assets/team/` and add `img: 'assets/team/01-producer.png'` to that agent in `js/data.js`.

**Before launch, confirm:** WhatsApp number (`CONFIG.whatsapp`), email, revision policy, pricing display, waitlist, domain, analytics tool. CTA, style and form events are already pushed to `window.dataLayer`.
