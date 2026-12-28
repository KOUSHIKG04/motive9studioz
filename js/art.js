/* Supplied character renders and style previews built from the studio's own footage. */
const COLOUR = { direction: '#F5C80C', shot: '#62BE94', pacing: '#E8412F', captions: '#A67BD0', sound: '#F2660F', check: '#E9D9BC' };
const puff = (id, cls = '') => `<img class="puff ${cls}" src="assets/team/${id}.webp" alt="" width="640" height="640" loading="lazy" decoding="async" draggable="false">`;

/* One still or one looping clip. Clips load only when they are about to play. */
const still = n => `assets/work/c-${n}.webp`;
const shot = (n, cls = '') => `<img class="sh ${cls}" src="${still(n)}" alt="" loading="lazy" decoding="async" draggable="false">`;
const clip = n => `<video muted loop playsinline preload="none" poster="${still(n)}" data-clip="assets/work/c-${n}.mp4" aria-hidden="true" tabindex="-1"></video>`;

const TALENT = ['sound', 'captions', 'shot', 'pacing', 'direction', 'check'];
const SHOTS = ['mango', 'pop', 'pineapple', 'strawberry', 'orange', 'guava', 'trio', 'blueberry', 'range'];
const words = (...w) => `<span class="wds">${w.map((x, i) => `<b style="--i:${i}">${x}</b>`).join('')}</span>`;
const set = (c, dark) => `<i class="set${dark ? ' dk' : ''}"></i>`;

/* k = running number, so neighbouring tiles use different talent and footage */
const LOOK = {
  avatar: (t, s) => shot(s) + `<span class="corner">${t}</span>` + words('word', 'by', 'word'),
  product: (t, s) => shot(s, 'zoom') + `<span class="pillcap">Meet the new one</span>`,
  cgi: (t, s) => `<i class="set dk grid"></i><b class="mega">MOVE<br>MOVE<br>MOVE</b><span class="float3d">${shot(s)}</span>`,
  cartoon: t => set() + `<span class="say">But is it worth it?</span>` + t,
  presenter: t => set() + t + `<span class="lower"><b>Your presenter</b>AI narrator</span>`,
  collage: (t, s) => `<i class="paper"></i><span class="cutA">${shot(s)}</span><span class="cutB">${shot(s)}</span><span class="stick">${t}</span><i class="tape"></i>`,
  behind: t => set() + `<b class="mega solid">BIG<br>IDEA</b>` + t,
  glass: t => set() + t + `<span class="gl g1"><b>Reach</b><i></i><i></i></span><span class="gl g2"><b>Saved</b><i></i></span>`,
  stack: t => set() + t + words('say', 'less', 'show', 'more'),
  glow: t => set(0, 1) + t + `<b class="glow">keyword</b>`,
  serif: (t, s) => shot(s, 'dim') + `<b class="serif">The<br>classic</b>`,
  spot: t => `<i class="set dk"></i><i class="cone"></i>` + t + `<b class="under">Watch this.</b>`,
  split: t => `<span class="half paperb"><svg viewBox="0 0 100 80"><path d="M10 66H92M10 66V10M16 58 38 40l16 8 32-34"/></svg></span><span class="half bot">${set()}${t}</span>`,
  list: t => set() + t + `<span class="ol"><b>1<em>Hook</em></b><b>2<em>Proof</em></b><b>3<em>Ask</em></b></span>`,
  pop: (t, s) => `<i class="set dk"></i><span class="frame">${shot(s)}</span>` + t,
  react: (t, s) => `<span class="half">${shot(s)}</span><span class="half bot">${set()}${t}</span>`,
  board: (t, s) => `<i class="cork"></i><span class="pin p1">${shot(s)}</span><span class="pin p2">${t}</span>`,
  wide: (t, s) => shot(s, 'blur') + `<span class="wide">${shot(s)}</span><span class="cap2">16:9 to 9:16</span>`,
  saas: (t, s) => set() + `<span class="ui"><i></i><i></i><i></i><em></em><em></em><em></em></span><span class="uic">${shot(s)}</span>`,
  land: (t, s) => shot(s, 'zoom') + `<i class="bars"></i>`,
  news: (t, s) => shot(s) + `<span class="news"><b>JUST IN</b>New feature, explained</span>`,
  podcast: () => `<span class="half">${`<i class="set" style="--c:#6b5a86"></i>`}${puff('shot', 'tal')}</span><span class="half bot"><i class="set" style="--c:#3f7a6c"></i>${puff('sound', 'tal')}</span><span class="mic"><i></i><i></i><i></i><i></i><i></i></span>`,
  ref: (t, s) => `<i class="set dk"></i><span class="dup a">${shot('orange')}</span><span class="dup b">${shot('mango')}</span><b class="to">same style, your product</b>`,
  zip: () => `<img class="sh" src="assets/pack/pack-2.webp" alt="" loading="lazy">`,
  path: () => `<i class="set dk grid"></i><b class="pth">.claude<br>\\skills\\</b><span class="pillcap">unzip here</span>`,
  ask: () => set() + `<span class="say">Use dark-spotlight-text style. Here is my clip.</span><span class="lower"><b>Cut list first</b>Approve it, then render</span>`,
  raw: (t, s) => shot(s) + `<span class="flat">${shot(s)}</span><i class="wipe"></i><span class="cap2">raw to finished</span>`
};
let k = 0;
const art = (kind, c, n) => { const i = n ?? k++; return `<span class="art k-${kind}" style="--c:${c}" aria-hidden="true">${LOOK[kind](puff(TALENT[i % 6], 'tal'), SHOTS[(i * 2 + (i / 9 | 0)) % 9])}</span>`; };
const seedArt = (list, from) => list.forEach((s, i) => s.n = from + i);
