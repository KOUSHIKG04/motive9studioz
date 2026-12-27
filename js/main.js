{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const track = (event, detail) => (window.dataLayer = window.dataLayer || []).push({ event, detail });
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const colour = id => BODY[id][id === 'copier' ? 0 : 1];

/* static content */
$$('.m9').forEach(e => e.innerHTML = `<svg viewBox="100 90 1640 940" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${M9}"/></svg>`);
$$('[data-p]').forEach(e => e.insertAdjacentHTML('afterbegin', puff(e.dataset.p)));
$('.row6').innerHTML = ['media', 'stylist', 'producer', 'copier', 'light', 'specialist'].map(i => puff(i)).join('');
$('.values').innerHTML = VALUES.map(([p, h, t]) => `<li>${puff(p)}<h3>${h}</h3><p>${t}</p></li>`).join('');
$('#rules').innerHTML = RULES.map(r => `<li>${r}</li>`).join('');
$('.caps').innerHTML = CAPS.map(r => `<li>${r}</li>`).join('');
$('#qa').innerHTML = FAQ.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('');
$('#cases').innerHTML = CASES.map(([h, t, s, p]) => `<button class="cs" data-style="${s}">${puff(p)}<b>${h}</b><span>${t}</span><u>Make mine</u></button>`).join('');
$('.flows').innerHTML = WORKFLOWS.map(w => `<article class="fl3" style="--c:${w.c}"><div class="top">${art(w.art, w.art === 'product' ? '#FFF21A' : w.c)}${puff(w.agent)}</div><div><h3>${w.name}</h3><p>${w.text}</p><button class="mk" data-style="${w.name}">Start with this</button></div></article>`).join('');
$('h1').innerHTML = $('h1').innerHTML.replace(/(<[^>]+>)|([^\s<]+)/g, (m, tag) => tag || `<i>${m}</i>`);
$$('h1 i').forEach((e, i) => e.style.animationDelay = i * .07 + 's');

/* team */
$('.crew').innerHTML = AGENTS.map(a => `<button class="ag" aria-pressed="false" style="--c:${colour(a.id)}">${puff(a.id)}<span class="nm"><b>${a.name}</b><span>${a.role}</span></span><span class="io"><em>Takes in</em>${a.in}<em>Hands over</em>${a.out}</span></button>`).join('') +
  `<div class="ag you"><b>And you.</b><p>You approve the result before anything is posted.</p><a class="btn dark" href="#contact">Start a video</a></div>`;
$('.crew').addEventListener('click', e => { const b = e.target.closest('button.ag'); if (!b) return; const on = !b.classList.contains('on'); $$('.ag.on').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-pressed', false); }); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); track('agent_click', b.innerText.split('\n')[0]); });

/* lit sentence */
const SAY = 'Producer plans it, @producer Narrator scripts it, @narrator Editor cuts it, @editor Light Boy lights it, @light Brand Stylist themes it, @stylist Media Orchestrator mixes it, @media and QC @qc lets nothing leave below 92/100.';
$('#lit').innerHTML = SAY.split(' ').map(w => w[0] === '@' ? `<span class="in">${puff(w.slice(1))}</span>` : `<span>${w}</span>`).join(' ');
const words = $$('#lit>span');

/* styles gallery */
const GROUPS = ['All', 'House', 'On camera', 'Faceless', 'Podcast', 'YouTube', 'Workflows'];
$('#filter').innerHTML = GROUPS.map((g, i) => `<button aria-pressed="${!i}">${g}</button>`).join('');
const houseCard = h => `<article class="hs">${art(h.art, h.c)}<div><h3>${h.name}</h3><p>${h.text}</p>${h.best ? `<p class="best">Best for: ${h.best}</p>` : ''}<button class="mk" data-style="${h.name}">Make mine in this style</button></div></article>`;
const show = g => {
  $('.house').innerHTML = g === 'All' || g === 'House' ? HOUSE.map(houseCard).join('') : g === 'Workflows' ? WORKFLOWS.map(houseCard).join('') : '';
  $('.lib').innerHTML = LIBRARY.filter(l => g === 'All' || l.g === g).map(l => `<button class="lb" data-style="${l.name}" aria-label="${l.name}, make mine in this style">${art(l.art, l.c)}${l.name}<small>${l.g}</small></button>`).join('');
};
show('All');
$('#filter').onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('#filter button').forEach(x => x.setAttribute('aria-pressed', x === b)); show(b.textContent); track('style_filter', b.textContent); };

/* quick picker */
const ALL = [...HOUSE, ...LIBRARY, ...WORKFLOWS];
$('.goals').innerHTML = GOALS.map(g => `<button>${g[0]}</button>`).join('');
const goal = i => { $$('.goals button').forEach((b, k) => b.setAttribute('aria-pressed', k === i)); $('.recs').innerHTML = GOALS[i][2].map((n, k) => { const s = ALL.find(x => x.name === n); return `<div style="animation-delay:${k * .08}s">${art(s.art, s.c)}<b>${n}</b><button class="mk" data-style="${n}" data-goal="${GOALS[i][1]}">Start with this</button></div>`; }).join(''); };
goal(0);
$('.goals').onclick = e => { const i = $$('.goals button').indexOf(e.target); if (i >= 0) { goal(i); track('picker_goal', GOALS[i][0]); } };

/* style choice carries into the enquiry form */
const opt = (l, a) => `<optgroup label="${l}">${a.map(s => `<option>${s.name}</option>`).join('')}</optgroup>`;
$('#f-style').innerHTML = '<option>Help me choose</option>' + opt('House styles', HOUSE) + ['On camera', 'Faceless', 'Podcast', 'YouTube'].map(g => opt(g, LIBRARY.filter(l => l.g === g))).join('') + opt('Workflows', WORKFLOWS);
const choose = (style, g) => { $('#f-style').value = style; const w = { 'Reference Copier': 'Copy a reference', 'Raw Video Editor': 'Edit my footage', 'UGC / Product Ad': 'Sell', 'NOT REAL Presenter': 'AI presenter' }[style]; if (g || w) $('#f-goal').value = g || w; if ($('#brief').hidden) $('#edit').click(); $('#contact').scrollIntoView(); track('style_click', style); };
document.addEventListener('click', e => { const s = e.target.closest('[data-style]'), t = e.target.closest('[data-track]'); if (s && !s.closest('.ring')) choose(s.dataset.style, s.dataset.goal); if (t) track('cta_click', t.dataset.track); });

/* hero ring: cards sit on the inside of a cylinder */
const ring = $('#ring'), cyl = $('.cyl'), SET = [HOUSE[0], { ...WORKFLOWS[2], c: '#F27F9B' }, HOUSE[2], HOUSE[4], LIBRARY[5], HOUSE[5], LIBRARY[25], HOUSE[3], WORKFLOWS[1]];
const N = 18, step = 360 / N;
cyl.innerHTML = Array.from({ length: N }, (_, i) => { const s = SET[i % 9]; return `<div class="rc">${puff(AGENTS[i % 11].id)}<button tabindex="-1" data-style="${s.name}" aria-label="${s.name}">${art(s.art, s.c)}<small>${s.name}</small></button></div>`; }).join('');
const cards = $$('.rc'); let rot = 0, vel = 0, drag = null, moved = 0, seen = true, target = null;
const place = () => {
  const w = cards[0].offsetWidth, rad = (w + w * .13) / (2 * Math.tan(Math.PI / N)); cyl.style.setProperty('--rz', rad + 'px');
  cards.forEach((c, i) => { let a = ((i * step + rot) % 360 + 540) % 360 - 180; const on = Math.abs(a) < 72; c.style.visibility = on ? 'visible' : 'hidden'; if (on) c.style.transform = `rotateY(${-a}deg) translateZ(${-rad}px)`; });
};
place(); addEventListener('resize', place);
new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) requestAnimationFrame(spin); }).observe(ring);
let looping = false;
function spin() { if (looping) return; looping = true; const f = () => { if (!seen) { looping = false; return; } if (!drag) { if (target !== null) { rot += (target - rot) * .12; if (Math.abs(target - rot) < .05) target = null; } else { rot += vel + (calm ? 0 : -.045); vel *= .95; } place(); } requestAnimationFrame(f); }; f(); }
ring.addEventListener('pointerdown', e => { drag = e.clientX; moved = 0; vel = 0; target = null; });
addEventListener('pointermove', e => { if (drag === null) return; const d = (e.clientX - drag) * .1; moved += Math.abs(d); drag = e.clientX; rot += d; vel = d; place(); });
const drop = () => drag = null; addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
ring.addEventListener('dragstart', e => e.preventDefault());
ring.addEventListener('click', e => { const b = e.target.closest('[data-style]'); if (b && moved < 1) choose(b.dataset.style); });
ring.addEventListener('keydown', e => { const d = { ArrowLeft: step, ArrowRight: -step }[e.key]; if (d) { e.preventDefault(); target = (target ?? rot) + d; } });

/* process */
const wave = a => `<div class="wave">${a.map(h => `<i style="height:${h}%"></i>`).join('')}</div>`, bars = a => `<div class="trk">${a.map(w => `<i style="flex:${w}"></i>`).join('')}</div>`, W1 = [20,55,80,45,90,60,30,70,95,50,75,40,85,60,35,72];
const film = (c, extra = '') => `<div class="full">${art('bottle', c)}</div><div class="over">${extra}</div>`;
const SCREENS = [
  '<div class="bb k">I want a reel for our new product.</div><div class="bb">Send your logo, colours and deadline.</div><div class="bb k">logo.png, brand-colours.pdf</div><div class="bb h">Brand profile created. Budget confirmed first.</div>',
  '<div class="bb h">Hook, first 2 seconds</div><div class="bb">“Your shelf has one empty spot.”</div><div class="bb">Body: what it is and who it helps</div><div class="bb">CTA: comment a keyword</div><div class="bb k">Every claim checked for a source</div>',
  `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${[HOUSE[0], HOUSE[1], HOUSE[2], HOUSE[5]].map((h, i) => `<div style="border-radius:18px;overflow:hidden;${i === 1 ? 'outline:5px solid #171717' : 'opacity:.55'}">${art(h.art, h.c)}</div>`).join('')}</div>`,
  '<div class="bb k">Scene 2 asset pack</div><div class="bb">Your logo, layered as supplied</div><div class="bb">Product cut-out</div><div class="bb">Licensed stock</div><div class="bb h">Saved to the library for next time</div>',
  '<div class="bb k">Timeline</div>' + bars([3,2,4,1,3]) + bars([1,3,2,2,4]) + bars([5,1,2,3]) + '<div class="bb">Something changes on screen every 0.5 to 1.5 seconds.</div>',
  film('#F0803C', '<div class="bb h" style="text-align:center;font-size:20px">word by word</div>'),
  '<div class="bb k">Voice</div>' + wave(W1) + '<div class="bb k">Music, ducked under voice</div>' + wave(W1.map(h => 34 - h * .25)) + '<div class="bb">Gaps trimmed</div>',
  film('#F0C46C', '<div class="bb">Key, fill and rim light set</div>'),
  film('#FFF21A', '<div class="sw"><i style="background:#FFF21A;border:3px solid #171717"></i><i style="background:#171717"></i><i style="background:#fff"></i></div>'),
  '<div>Pass mark</div><div class="score">92</div><div class="bb">Logo letters at zoom</div><div class="bb">Captions and spelling</div><div class="bb">Audio levels and gaps</div><div class="bb">Brand colours</div>',
  '<div class="bb h">Your delivery pack</div><div class="bb">HD video, 1080×1920</div><div class="bb">Cover frame</div><div class="bb">Caption and hashtags</div><div class="bb">Posting guidance</div>'
];
$('#steps').innerHTML = STEPS.map(([p, h, t]) => `<li>${puff(p)}<button>${h}</button><p>${t}</p></li>`).join('');
const lis = $$('#steps li'), how = $('.how'); let cur = -1;
const setStep = i => { if (i === cur) return; cur = i; lis.forEach((l, k) => { l.classList.toggle('on', k === i); l.classList.toggle('past', k < i); }); $('#screen').innerHTML = SCREENS[i]; $('#guide').innerHTML = puff(STEPS[i][0]); };
$('#steps').onclick = e => { const i = lis.indexOf(e.target.closest('li')); if (i >= 0 && how.offsetHeight > innerHeight * 3) scrollTo({ top: how.offsetTop + (how.offsetHeight - innerHeight) * (i + .5) / 11 }); };

/* scroll */
const links = $$('header nav a'), secs = links.map(a => $(a.hash));
const onScroll = () => {
  const L = $('.lit'), p = calm ? 1 : clamp((scrollY - L.offsetTop + innerHeight * .35) / (L.offsetHeight - innerHeight * .8));
  words.forEach((w, i) => { const o = clamp(p * (words.length + 5) - i, 0, 4) / 4; w.style.setProperty('--o', w.className ? o : .3 + o * .7); if (w.className) w.style.setProperty('--s', .6 + o * .4); });
  setStep(Math.floor(clamp((scrollY - how.offsetTop) / Math.max(1, how.offsetHeight - innerHeight), 0, .999) * 11));
  $('header').classList.toggle('solid', scrollY > 20);
  let on = -1; secs.forEach((s, i) => { const r = s.getBoundingClientRect(); if (r.top < innerHeight * .4 && r.bottom > innerHeight * .4) on = i; }); links.forEach((a, i) => a.classList.toggle('on', i === on));
};
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();

/* eyes follow the pointer */
if (!calm && matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => { document.documentElement.style.setProperty('--ex', (e.clientX / innerWidth - .5) * 12 + 'px'); document.documentElement.style.setProperty('--ey', (e.clientY / innerHeight - .5) * 10 + 'px'); }, { passive: true });

/* menu */
const menu = $('#menu'), nav = $('#nav'), toggle = o => { nav.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; };
menu.onclick = () => toggle(!nav.classList.contains('open')); nav.onclick = e => { if (e.target.closest('a')) toggle(false); }; addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });

/* enquiry */
const form = $('#brief'), val = n => form.elements[n].value.trim();
form.onsubmit = e => {
  e.preventDefault();
  const bad = [['name', val('name') ? '' : 'your name'], ['phone', val('phone').replace(/\D/g, '').length >= 8 ? '' : 'a WhatsApp number with at least 8 digits'], ['topic', val('topic') ? '' : 'a topic or script'], ['ref', !val('ref') || /^https?:\/\/\S+\.\S+/.test(val('ref')) ? '' : 'a full reference link starting with https://']];
  bad.forEach(([n, m]) => form.elements[n].setAttribute('aria-invalid', !!m));
  const miss = bad.filter(b => b[1]);
  $('#err').textContent = miss.length ? 'Please add ' + miss.map(b => b[1]).join(', ') + '.' : '';
  if (miss.length) return form.elements[miss[0][0]].focus();
  const text = ['Hi Motive9, I want to start a video with Studio Master.', '', ...[['Name', 'name'], ['Business', 'business'], ['WhatsApp', 'phone'], ['Goal', 'goal'], ['Style', 'style'], ['Topic or script', 'topic'], ['Reference', 'ref'], ['Logo and colours', 'brand']].filter(([, n]) => val(n)).map(([l, n]) => `${l}: ${val(n)}`)].join('\n');
  $('#msg').textContent = text; $('#wa').href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
  form.hidden = true; $('#done').hidden = false; $('#done').focus(); track('form_submit', val('style'));
};
$('#edit').onclick = () => { form.hidden = false; $('#done').hidden = true; };
$('#copy').onclick = async e => { try { await navigator.clipboard.writeText($('#msg').textContent); e.target.textContent = 'Copied'; } catch { getSelection().selectAllChildren($('#msg')); e.target.textContent = 'Selected, press copy'; } setTimeout(() => e.target.textContent = 'Copy brief', 2000); };
}
