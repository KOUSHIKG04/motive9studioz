/* All site content lives here. Edit copy, contact details and image paths in this file. */
const CONFIG = {
  whatsapp: '',            // TODO confirm: digits only with country code. Empty = WhatsApp opens and the visitor picks the chat.
  instagram: 'https://www.instagram.com/motive_9_/',
  site: 'https://motive9media.vercel.app'
};
const M9 = 'M120 111Q122 104 131 108L537 543L945 108Q954 104 956 114V1012H849V370L548 692Q537 704 526 692L225 370V1012H120ZM1108 1012V905H1440C1556 905 1611 850 1611 708H1360C1172 708 1094 630 1094 442C1094 254 1172 176 1360 176H1452C1640 176 1717 254 1717 442V680C1717 920 1650 1012 1440 1012ZM1360 281C1240 281 1198 322 1198 442C1198 560 1240 601 1360 601H1610V442C1610 322 1570 281 1452 281Z';

/* Character renders: assets/team. File names per character are listed at the top of js/art.js. */
const AGENTS = [
  { id:'producer',   name:'Producer',           role:'Runs intake, brand profile, budget and delivery.', in:'Client brief, logo, colours, deadline', out:'Production plan, brand profile, delivery pack' },
  { id:'narrator',   name:'Script Narrator',    role:'Writes fact-checked scripts, hooks and CTAs.', in:'Topic, resources, style choice', out:'Final script with a fact and source log' },
  { id:'editor',     name:'Editor',             role:'Cuts seamlessly per style: jump cuts and B-roll.', in:'Footage, assets, shot plan, script', out:'Edited timeline and render' },
  { id:'light',      name:'Light Boy',          role:'Lights and grades, matching subject to scene.', in:'Scenes, reference frames', out:'Lit, graded final frames' },
  { id:'stylist',    name:'Brand Stylist',      role:'Swaps in your colours and checks contrast.', in:'Logo, colours, fonts', out:'Themed video and saved brand profile' },
  { id:'media',      name:'Media Orchestrator', role:'Handles voice, music, SFX and silence control.', in:'Script, mood, voice choice', out:'Mixed audio with gap-free dialogue' },
  { id:'analyser',   name:'Studio Analyser',    role:'Reads frames and style before production.', in:'Reference video, brief', out:'Shot plan and style parameters' },
  { id:'specialist', name:'Script Specialist',  role:'Checks spelling, caption timing and safe zones.', in:'Script, render', out:'Checked captions and text' },
  { id:'stockist',   name:'Stockist',           role:'Supplies motion graphics, visuals and licensed stock.', in:'Shot plan, uploaded assets', out:'Asset pack for every scene' },
  { id:'qc',         name:'QC Approver',        role:'Checks frame by frame and holds the 92/100 gate.', in:'Render, brief, brand profile', out:'QC report and approved final' },
  { id:'copier',     name:'Reference Copier',   role:'Decodes a reference and rebuilds its style with your content.', in:'Reference link or video, your assets', out:'Similarity-scored recreation' }
];

const HOUSE = [
  { name:'Avatar Kinetic', art:'avatar', c:'#FFF21A', text:'Faceless explainer with a corner avatar, pop-in UI cards and word-by-word pill captions.', best:'Agency and business tips, service explainers' },
  { name:'Realistic Live Visual', art:'product', c:'#F0803C', text:'A photoreal or 3D hero visual in every scene, with kinetic captions.', best:'Premium product and service explainers' },
  { name:'FXJ Kinetic CGI', art:'cgi', c:'#7FD6C2', text:'Cinematic motion-design world with huge kinetic type, named-method teaching and a keyword CTA.', best:'Educational and framework content' },
  { name:'AI Explainer System', art:'cartoon', c:'#6EC1F5', text:'Cartoon-avatar animated explainer with an objection-handling sales demo.', best:'Uniform series, sales content' },
  { name:'NOT REAL Presenter', art:'presenter', c:'#B9A3F0', text:'Realistic AI narrator with studio graphics and a mock app UI. Tool availability confirmed at intake.', best:'AI presenter explainers' },
  { name:'Vox Collage', art:'collage', c:'#F27F9B', text:'Cut-out paper and photo layers with a 3D camera fly-through.', best:'Story, history and documentary topics' }
];
const L = (g, s) => s.split('|').map(x => { const [name, art, c] = x.split(':'); return { g, name, art, c: '#' + c }; });
// Style groups kept in the file but not shown on the site. Empty the list to bring YouTube back,
// then set the count in the #styles heading in index.html to thirty-two.
const HIDDEN = ['YouTube'];
const LIBRARY = [
  ...L('On camera', 'Giant Text Behind Head:behind:FFF21A|Glass UI Graphics:glass:6EC1F5|Stacked Word Captions:stack:F0803C|Glowing Keywords:glow:7FD6C2|Chrome Serif Text:serif:C9CCD2|Dark Spotlight Text:spot:FFF21A|Gradient Backdrop Explainer:presenter:F27F9B|Split-Screen Whiteboard:split:F4F1E4|Numbered List Overlay:list:B9A3F0|Black-Stage Pop-Out:pop:F0503C|Scrapbook Collage:collage:7FD6C2|Video-on-Top Reaction:react:6EC1F5|Big-Word App Cards:avatar:F0803C|Paper Pop-Out:pop:F4F1E4|Demo Board Shorts:board:FFF21A|Long Video to Reels:wide:F0503C'),
  ...L('Faceless', 'Product Launch Promo:product:F27F9B|SaaS Product Demo:saas:6EC1F5|Faceless B-Roll Reel:land:F0803C|Narrated Motion Graphics:cgi:FFF21A|Paper Cutout Explainer:collage:F4F1E4|Clean Grey Explainer:saas:C9CCD2|Feature News Reel:news:F0503C|Museum Poster Reel:serif:F0C46C|Dreamy Landscape Explainer:land:B9A3F0'),
  ...L('Podcast', 'Podcast Clip Styles:podcast:FFF21A'),
  ...L('YouTube', 'Full Edit:wide:FFF21A|Hook Intro:spot:F0503C|B-Roll Edit:land:7FD6C2|Simple Cuts:wide:6EC1F5|Split Captions:split:F27F9B|Flower Collage Intro:collage:F0803C')
].filter(l => !HIDDEN.includes(l.g));
const WORKFLOWS = [
  { name:'Reference Copier', agent:'copier', art:'ref', c:'#6EC1F5', line:'Copy that viral reel', text:'Send a reference video. We recreate its style, motion graphics, layout, timing and lighting with your content. Style system only, and similarity scored.' },
  { name:'Raw Video Editor', agent:'editor', art:'raw', c:'#F0503C', line:'Polish my raw footage', text:'Send raw footage. We remove silences, add jump cuts, captions and B-roll, and restructure it hook-first in any on-camera style. Podcast clipping and long-video-to-Reels too.' },
  { name:'UGC / Product Ad', agent:'stockist', art:'product', c:'#B9A3F0', line:'Sell my product', text:'Send a script and a product. You get a UGC-style ad, a CGI product hero, a UI or app demo, and a comment-keyword CTA.' }
];
const VALUES = [
  ['producer','Full team, one system','Script, edit, sound, lighting, brand and QC, with no gaps.'],
  ['stylist','Brand-locked','Exact logo, colours and fonts in every video. The style stays, the theme swaps.'],
  ['qc','Quality gate','Frame-by-frame QC at 92/100 before delivery.'],
  ['stockist','A style for every goal','38+ styles, from faceless explainers to a realistic AI presenter.'],
  ['copier','Reference matching','Send a viral reference and we rebuild its style with your content.'],
  ['editor','Consistent series','The same look across a month of content.'],
  ['media','Silence control','Dialogue gaps are measured from the waveform, so no awkward pauses.'],
  ['narrator','Honest production','No invented proof, no fake lip-sync, licensed assets only.']
];
const STEPS = [
  ['producer','Intake','Share your goal, topic, logo, colours, footage and deadline. Style, format and budget are confirmed before any paid generation.'],
  ['narrator','Script','A fact-checked script with the hook in the first 2 seconds, or your exact script kept word for word.'],
  ['analyser','Style','Pick from 38+ styles or send a reference. It becomes a shot plan: scenes, timing, layout, motion, lighting.'],
  ['stockist','Assets','The library is checked before anything is generated. Your logo and labels are layered in, never redrawn.'],
  ['editor','Edit','Hook-first structure, jump cuts and B-roll, with a visual event every 0.5 to 1.5 seconds.'],
  ['specialist','Captions','Word-by-word kinetic captions, spell-checked and clear of the platform buttons.'],
  ['media','Voice and music','Voice cast to your brand, music ducked under it, and no dialogue gap over about 0.4 seconds unless it is deliberate.'],
  ['light','Lighting and colour','Key, fill and rim light, contact shadows, white balance and a final grade.'],
  ['stylist','Brand theme','Only the colour tokens change, so the style stays intact. Contrast is checked and your profile is saved.'],
  ['qc','Quality control','Every frame is checked against the brief. Below 92/100 it goes back for fixes.'],
  ['producer','Delivery','HD video, cover frame, ready-to-post caption, hashtags and posting guidance.']
];
const RULES = ['Your exact logo and product label, never redrawn.','No pasted lips on a still avatar.','No invented proof, prices, results, testimonials or client names.','Licensed assets only. Reference copying means the style system only.','Cost estimated before paid generation. No surprise spend.','Nothing is posted without your approval.'];
const CAPS = ['UGC-style content and product ads','Talking-head editing, raw footage to polished Reel','Realistic AI presenter explainers, with tools and credits confirmed at intake','Faceless explainers, CGI product commercials and motion graphics','Podcast clips, YouTube edits and long-to-short clipping','Brand-themed series: same style, your colours'];
const GOALS = [
  ['Sell a product','Sell',['Product Launch Promo','UGC / Product Ad','Realistic Live Visual']],
  ['Explain a service','Explain',['Avatar Kinetic','FXJ Kinetic CGI','SaaS Product Demo']],
  ['Edit my raw footage','Edit my footage',['Raw Video Editor','Glowing Keywords','Stacked Word Captions']],
  ['Copy that viral reel','Copy a reference',['Reference Copier']],
  ['Show an AI person talking','AI presenter',['NOT REAL Presenter']],
  ['Teach a topic','Explain',['Vox Collage','AI Explainer System','Narrated Motion Graphics']]
];
const CASES = [
  ['Supplement or e-commerce store launch','Product videos, UGC ads and store launch content.','UGC / Product Ad','stockist'],
  ['Gym or local business enquiries','Reels built around a comment-keyword CTA.','Avatar Kinetic','producer'],
  ['Creator talking-head series','Raw footage in, one consistent look out.','Raw Video Editor','editor'],
  ['Podcast to clips','Long conversations cut into short vertical clips.','Podcast Clip Styles','media'],
  ['Agency white-label production','Extra production capacity, themed to each client.','Help me choose','stylist']
];
const FAQ = [
  ['What do I need to provide?','A topic or script, your logo, your brand colours, and footage if you have any. The Producer asks for anything else at intake.'],
  ['Can you copy a reference reel’s style?','Yes. We rebuild the style system, meaning layout, motion, timing and lighting, with your content. We never reuse someone else’s footage or script.'],
  ['Will my logo and colours stay exact?','Yes. Your logo is layered in as supplied and never redrawn. Your colours are applied as a theme, so the style itself does not change.'],
  ['Do you make AI presenter videos?','Yes, with connected AI presenter tools. Availability and credits are confirmed at intake.'],
  ['What do I receive?','An HD video (1080×1920 for vertical), a cover frame, a ready-to-post caption, hashtags and posting guidance.'],
  ['How do revisions work?','Revisions are handled against the QC report. Ask the Producer about revision rounds when you send your idea.'],
  ['What does it cost?','Pricing is by enquiry for now. The cost is estimated before any paid generation, so there is no surprise spend.'],
  ['Can I buy Studio Master as a skill?','Not yet. Today it is the system behind Motive9’s client videos.']
];


/* Films shown in the hero ring, the work section and the player. */
const FILMS = [
  { id:'bevazza', name:'Bevazza', text:'Four flavours, one splash each, one line-up.', src:'assets/work/bevazza.mp4', still:'pop', by:'stockist', secs:20 },
  { id:'fresco1', name:'Fresco Mango and Orange', text:'Fruit breaks apart and lands as the finished cup.', src:'assets/work/fresco1.mp4', still:'mango', by:'light', secs:15 },
  { id:'fresco2', name:'Fresco Pineapple', text:'A garden splash that ends on the full range.', src:'assets/work/fresco2.mp4', still:'pineapple', by:'media', secs:15 }
];
const RING = [['pop',0],['mango',1],['strawberry',0],['pineapple',2],['blueberry',0],['orange',1],['guava',0],['trio',2],['range',0]];

/* Editing desk. Cuts, captions and sound levels were measured from the Bevazza film. */
const DESK = {
  film: 0, length: 20.01,
  cuts: [0, 4, 9, 10.45, 11.9, 13.43, 15, 20.01],
  thumbs: ['guava','pop','guava','strawberry','strawberry','blueberry','range'],
  captions: [[2.4,4,'Meet Bevazza'],[7,9,'Made to pop'],[9.4,10.45,'Chilli guava'],[10.6,11.9,'Strawberry'],[11.9,13.43,'Cranberry'],[13.43,15,'Blueberry'],[16,17,'Zero alcohol'],[17,18,'Full vibe'],[18,20.01,'Bevazza']],
  sound: [4,22,100,88,54,72,72,55,74,84,71,57,18,3,3,25,16,83,73,67,80,69,95,78,28,66,58,68,30,34,10,9,6,30,74,74,32,10,31,53,81,22,17,34,61,69,23,12,22,77,59,16,17,8,3,28,28,66,96,53,29,26,79,55,19,55,70,20,20,15,8,3],
  brief: 'Make a CGI product film for our drink range. Vertical, fast, end on the line-up.',
  jobs: [['analyser','Plans seven shots'],['stockist','Preps cans, fruit and splash'],['editor','Cuts to the beat'],['specialist','Sets every caption'],['media','Mixes music and effects'],['qc','Checks the final frame']],
  facts: [['Format','720 × 1280'],['Length','20 seconds'],['Shots','7'],['Average shot','2.9 seconds'],['Captions','9'],['Frame rate','30 fps']],
  colours: ['#C0CF9A','#E9495E','#820019','#38027D','#AC1435']
};
