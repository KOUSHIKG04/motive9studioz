/* Scroll and pointer motion. The page is complete and readable without this file. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, hover = matchMedia('(hover:hover)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;

/* 1. The team walks on, then each one flies into its place in the sentence */
const lit = $('.lit'), pin = $('.litpin'), spans = $$('#lit>span'), slots = spans.filter(s => s.classList.contains('in')), fly = $('#fly');
const ids = ['producer', 'narrator', 'editor', 'light', 'stylist', 'media', 'qc'];
if (calm) spans.forEach(s => s.style.setProperty('--o', 1));
else {
  slots.forEach(s => s.innerHTML = '');
  fly.innerHTML = ids.map(i => `<div>${puff(i)}</div>`).join('');
  $$('img', fly).forEach(i => i.loading = 'eager');
  const men = [...fly.children]; let geo = [];
  const measure = () => {
    const P = pin.getBoundingClientRect(), W = P.width, H = P.height, narrow = W < 700, big = narrow ? W / 3.1 : Math.min(250, W / 6.2);
    fly.style.setProperty('--big', big + 'px');
    /* close the empty bands above and below the centred sentence */
    const T = $('#lit').getBoundingClientRect(), gap = narrow ? 56 : 72;
    lit.style.marginTop = -Math.max(0, T.top - P.top - gap) + 'px'; lit.style.marginBottom = -Math.max(0, P.bottom - T.bottom - gap) + 'px';
    geo = slots.map((s, i) => {
      const r = s.getBoundingClientRect(), row = narrow ? i % 2 : 0, n = narrow ? (row ? 3 : 4) : 7, col = narrow ? i >> 1 : i;
      return { x0: (col + .5) * W / n - big / 2, y0: H - big * (narrow ? (row ? 1.62 : .98) : 1.06) , x1: r.left - P.left + r.width / 2 - big / 2, y1: r.top - P.top + r.height / 2 - big / 2, s: r.width * 1.12 / big };
    });
    draw();
  };
  const draw = () => {
    const top = lit.offsetTop, H = innerHeight, run = lit.offsetHeight - H, p = (scrollY - top) / run, intro = (scrollY - top + H * .75) / (H * .75);
    if (intro < -.3 || p > 1.4) return;
    const read = clamp((p - .1) / .62) * (spans.length + 3);
    spans.forEach((s, i) => { if (!s.classList.contains('in')) s.style.setProperty('--o', .26 + clamp(read - i) * .74); });
    men.forEach((m, i) => {
      const g = geo[i]; if (!g) return;
      const at = spans.indexOf(slots[i]), t = ease(clamp((read - at + 5) / 5)), up = 1 - (1 - clamp(intro * 1.7 - i * .1)) ** 3, off = clamp((p - .84 - i * .012) / .16);
      const x = mix(g.x0, g.x1, t) + off * (i % 2 ? 90 : -90), y = mix(g.y0 + (1 - up) * 460, g.y1, t) - Math.sin(Math.PI * t) * 110 + off * off * H * 1.1 - Math.sin(off * Math.PI) * 60;
      m.style.transform = `translate(${x}px,${y}px) rotate(${Math.sin(Math.PI * t) * (i % 2 ? -26 : 26) + off * (i % 2 ? 130 : -130)}deg) scale(${mix(1, g.s, t) * (1 + off * .7)})`;
      m.classList.toggle('idle', t < .02 && up > .98);
    });
  };
  measure(); document.fonts?.ready.then(measure); addEventListener('resize', measure); addEventListener('scroll', draw, { passive: true });
}

/* 2. Clips play only while they are on screen */
if (!calm) {
  const io = new IntersectionObserver(es => es.forEach(({ target: v, intersectionRatio: r }) => { if (r > (matchMedia('(max-width:700px)').matches ? .5 : 0)) { if (!v.src) v.src = v.dataset.clip; v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '80px', threshold: [0, .01, .5, .6] });
  $$('.film video').forEach(v => io.observe(v));
}

/* 3. Editing desk: everything follows the clock of the real film */
const dv = $('#deskv'), D = DESK, pc = t => t / D.length * 100;
$('.shots').innerHTML = D.thumbs.map((n, i) => `<i style="left:${pc(D.cuts[i])}%;width:${pc(D.cuts[i + 1] - D.cuts[i])}%;background-image:url(${still(n)})"></i>`).join('');
$('.caps2').innerHTML = D.captions.map(([a, b, t]) => `<i style="left:${pc(a)}%;width:${pc(b - a)}%"><span>${t}</span></i>`).join('');
$('.snd').innerHTML = D.sound.map(h => `<i style="height:${Math.max(4, h)}%"></i>`).join('');
$('#facts').innerHTML = D.facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
$('#sws').innerHTML = D.colours.map(c => `<i style="background:${c}"></i>`).join('');
$('#jobs').innerHTML = D.jobs.map(([i, t]) => `<li>${puff(i)}<span>${t}</span><u></u></li>`).join('');
const jobs = $$('#jobs li'), caps = $$('.caps2 i'), shots = $$('.shots i'), snd = $$('.snd i'), ph = $('#ph'), tl = $('#tl'), ask = $('#ask');
const paint = () => {
  const t = dv.currentTime || 0, lane = $('.lane'); ph.style.transform = `translateX(${lane.offsetLeft + lane.offsetWidth * t / D.length}px)`;
  caps.forEach((c, i) => c.classList.toggle('on', t >= D.captions[i][0] && t < D.captions[i][1])); shots.forEach((c, i) => c.classList.toggle('on', t >= D.cuts[i] && t < D.cuts[i + 1])); snd.forEach((c, i) => c.classList.toggle('on', i / snd.length < t / D.length));
};
let deskOn = false, held = calm, briefed = false;
const loop = () => { if (!deskOn) return; paint(); requestAnimationFrame(loop); };
const brief = () => {
  if (briefed) return; briefed = true;
  if (calm) { ask.textContent = D.brief; jobs.forEach(j => j.classList.add('done')); return; }
  let n = 0; const type = setInterval(() => { ask.textContent = D.brief.slice(0, n += 2); if (n >= D.brief.length) { clearInterval(type); jobs.forEach((j, i) => { setTimeout(() => j.classList.add('now'), 500 + i * 900); setTimeout(() => j.classList.add('done'), 1300 + i * 900); }); } }, 34);
};
ask.textContent = D.brief; ask.style.minHeight = ask.offsetHeight + 'px'; if (!calm) ask.textContent = '';
new IntersectionObserver(([e]) => { deskOn = e.isIntersecting; if (deskOn) { if (!dv.src) dv.src = FILMS[D.film].src; brief(); if (!held) dv.play().catch(() => {}); loop(); } else dv.pause(); }, { threshold: .15 }).observe($('.console'));
$('#deskplay').onclick = () => { held = !dv.paused; held ? dv.pause() : dv.play().catch(() => {}); };
['pause', 'play'].forEach(x => dv.addEventListener(x, () => $('#deskplay').classList.toggle('off', dv.paused)));
const seek = e => { const r = $('.lane').getBoundingClientRect(); if (dv.readyState) dv.currentTime = clamp((e.clientX - r.left) / r.width) * (D.length - .1); paint(); };
let scrub = false; tl.addEventListener('pointerdown', e => { scrub = true; seek(e); }); addEventListener('pointermove', e => { if (scrub) seek(e); }); ['pointerup', 'pointercancel'].forEach(x => addEventListener(x, () => scrub = false));

/* 4. Style ticker leans with scroll speed */
const strip = LIBRARY.slice(0, 14).map((l, i) => `<span>${l.name}</span>${puff(AGENTS[i % 11].id)}`).join(''), tick = $('.ticker>div'); tick.innerHTML = strip + strip;
if (!calm) { let x = 0, last = scrollY, sp = 0, on = false; const run = () => { if (!on) return; sp = mix(sp, scrollY - last, .12); last = scrollY; x = (x + 1.1 + Math.abs(sp) * .5) % (tick.scrollWidth / 2); tick.style.transform = `translateX(${-x}px) skewX(${clamp(-sp * .35, -14, 14)}deg)`; requestAnimationFrame(run); }; new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) { last = scrollY; run(); } }).observe($('.ticker')); }

/* 5. Headings rise word by word, blocks settle into place */
if (!calm) {
  $$('main h2').forEach(h => { let n = 0; const walk = e => [...e.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.data.split(/(\s+)/).forEach(w => { if (!w.trim()) return f.append(w); const o = document.createElement('i'), q = document.createElement('i'); o.className = 'wd'; q.textContent = w; q.style.transitionDelay = n++ * .055 + 's'; o.append(q); f.append(o); }); c.replaceWith(f); } else walk(c); }); walk(h); });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -9% 0px' });
  $$('main h2,.host').forEach(e => io.observe(e));
  $$('.crew,.films,.flows,#rules,.caps,#cases,.versus,#qa').forEach(g => [...g.children].forEach((e, i) => { e.classList.add('rv'); e.style.setProperty('--d', i % 4 * .08 + 's'); io.observe(e); }));
}

/* 6. Depth on pointer: cards tilt, characters lean, buttons pull */
if (!calm && hover) {
  const tilt = (sel, amt) => $$(sel).forEach(e => { e.addEventListener('pointermove', m => { const r = e.getBoundingClientRect(), x = (m.clientX - r.left) / r.width - .5, y = (m.clientY - r.top) / r.height - .5; e.style.setProperty('--ry', x * amt + 'deg'); e.style.setProperty('--rx', -y * amt + 'deg'); e.style.setProperty('--mx', x * 100 + 50 + '%'); e.style.setProperty('--my', y * 100 + 50 + '%'); }); e.addEventListener('pointerleave', () => { e.style.setProperty('--ry', '0deg'); e.style.setProperty('--rx', '0deg'); }); });
  tilt('.film', 16); tilt('.ag', 12); tilt('.pack', 9); tilt('.fl3', 6);
  $$('.btn').forEach(b => { b.addEventListener('pointermove', m => { const r = b.getBoundingClientRect(); b.style.translate = `${(m.clientX - r.left - r.width / 2) * .16}px ${(m.clientY - r.top - r.height / 2) * .24}px`; }); b.addEventListener('pointerleave', () => b.style.translate = ''); });
  const big = $('.big'), guide = $('#guide'); addEventListener('pointermove', m => { const v = `perspective(700px) rotateY(${(m.clientX / innerWidth - .5) * 26}deg) rotateX(${(m.clientY / innerHeight - .5) * -14}deg)`; big.style.transform = v; guide.style.transform = v; }, { passive: true });
}
}
