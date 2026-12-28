/* All site content lives here. Edit copy, contact details and image paths in this file. */
const CONFIG = {
  whatsapp: '919663970048', // digits only, with country code
  instagram: 'https://www.instagram.com/motive_9_/',
  site: 'https://motive9media.vercel.app'
};
const M9 = 'M120 111Q122 104 131 108L537 543L945 108Q954 104 956 114V1012H849V370L548 692Q537 704 526 692L225 370V1012H120ZM1108 1012V905H1440C1556 905 1611 850 1611 708H1360C1172 708 1094 630 1094 442C1094 254 1172 176 1360 176H1452C1640 176 1717 254 1717 442V680C1717 920 1650 1012 1440 1012ZM1360 281C1240 281 1198 322 1198 442C1198 560 1240 601 1360 601H1610V442C1610 322 1570 281 1452 281Z';

/* Character renders: assets/team. Each character stands for one of the six jobs in every video. */
const JOBS = [
  { id:'direction', name:'Direction & Script',            role:'Sets the hook, the words and the call to action.', does:'Decides the point of the video, the first seconds, the exact words and the call to action.', note:'If you send a script, it stays word for word.' },
  { id:'shot',      name:'Shot, Lighting & Composition',  role:'Checks framing and light before we edit.', does:'Checks framing, headroom, camera angle and light before any editing.', note:'A bad shot is fixed or flagged early.' },
  { id:'pacing',    name:'Pacing & Edit',                 role:'Cuts dead air and keeps the story moving.', does:'Cuts weak takes, orders the story, places jump cuts and B-roll.', note:'The best takes stay in.' },
  { id:'captions',  name:'Captions, Graphics & Motion',   role:'Makes it readable on mute.', does:'Word-timed captions, titles and graphics that land on the spoken word.', note:'Your brand colours are applied.' },
  { id:'sound',     name:'Sound',                         role:'Voice first, with music kept under it.', does:'Matches the music, keeps it under the voice and puts effects on key beats.', note:'Clean loudness for posting.' },
  { id:'check',     name:'Final Check',                   role:'Watches the finished file frame by frame.', does:'Checks spelling, logo, safe zones, audio and frozen frames.', note:'Nothing ships with a known defect.' }
];

/* The nine divisions and their style menus. Style names are menu items from the user guide: do not rename them.
   The id is also a shareable link, for example /#talking-head. Each style is [name, preview type in js/art.js, colour]. */
const HIDDEN = /^YouTube/; // styles kept here but not shown. Set to /^$/ to bring the YouTube styles back
const DIVISIONS = [
  { id:'raw-footage-editor', name:'Raw Footage Editor', art:'raw', c:'#F0503C', line:'Raw or long footage, cut into something people finish.',
    who:'Creators, podcasters and anyone with raw or long footage.', give:'Raw or long footage', get:'Tight vertical clips and Reels, or a finished wide edit', note:'Raw-to-Retention is the default style.',
    styles:[['Raw-to-Retention','raw','#F0503C'],['Long Video to Reels','wide','#FFF21A'],['Podcast Clip Styles','podcast','#FFF21A'],['YouTube Full Edit','wide','#FFF21A'],['YouTube B-Roll Edit','land','#7FD6C2'],['YouTube Hook Intro','spot','#F0503C'],['YouTube Simple Cuts','wide','#6EC1F5'],['YouTube Split Captions','split','#F27F9B']] },
  { id:'faceless', name:'Faceless', art:'cgi', c:'#7FD6C2', line:'A full explainer without you on camera.',
    who:'Brands and creators who don’t want to be on camera.', give:'Topic or script, plus assets and logo', get:'A faceless explainer Reel with voiceover, visuals and captions', note:'Send only a topic if that is all you have.',
    styles:[['Realistic Live-Visual','product','#F0803C'],['FXJ Kinetic CGI/Typography','cgi','#7FD6C2'],['Vox Collage','collage','#F27F9B'],['Clean Grey Explainer','saas','#C9CCD2'],['Dreamy Landscape Explainer','land','#B9A3F0'],['Faceless B-Roll Reel','land','#F0803C'],['Feature News Reel','news','#F0503C'],['Museum Poster Reel','serif','#F0C46C'],['Narrated Motion Graphics','cgi','#FFF21A'],['Paper Cutout Explainer','collage','#F4F1E4'],['Kinetic Typography','stack','#6EC1F5'],['Realistic Card Explainer','avatar','#F0803C']] },
  { id:'not-real-ai-clone', name:'NOT REAL / AI Clone', art:'presenter', c:'#B9A3F0', line:'An AI presenter version of you.',
    who:'Founders and creators who want an AI presenter of themselves.', give:'Presenter photos, a voice note and a script, with consent', get:'A realistic AI presenter video with synced graphics', note:'The AI is disclosed in the hook. Tools and credits are confirmed first.',
    styles:[['NOT REAL AI Studio Presenter','presenter','#B9A3F0'],['Clone Speech-Synced Graphics','glass','#6EC1F5'],['AI Clone Presenter Builder','list','#7FD6C2'],['Clone Presenter','presenter','#F27F9B']] },
  { id:'cgi-commercial', name:'CGI Commercial', art:'product', c:'#F0803C', line:'Your product as the hero of a CGI ad.',
    who:'Product brands and shops launching a product.', give:'Product photos and the exact label artwork', get:'A hyper-real CGI product hero video or ad', note:'Your label is composited as supplied, never redrawn.',
    styles:[['Hero Product CGI Commercial','product','#F0803C'],['Blender-Style 3D Hero System','cgi','#FFF21A'],['Product UI Ad','saas','#6EC1F5']] },
  { id:'ugc', name:'UGC', art:'react', c:'#F27F9B', line:'Creator-style ads for your product.',
    who:'Brands that need ad-style creator content.', give:'Presenter and product photos', get:'A UGC-style ad, real or AI-cast, with hook variants', note:'Real photos first.',
    styles:[['Real-Footage UGC Edit','react','#F27F9B'],['AI-Cast UGC A: Talking Selfie','behind','#6EC1F5'],['AI-Cast UGC B: Mirror Selfie','pop','#B9A3F0'],['AI-Cast UGC C: Self Demonstration','split','#F4F1E4']] },
  { id:'talking-head', name:'Talking Head', art:'behind', c:'#FFF21A', line:'You talking, styled so people keep watching.',
    who:'Coaches, founders and educators who film themselves.', give:'A cut talking clip', get:'A styled talking-head Reel in the template you choose', note:'Framing, lighting and headroom are checked first.',
    styles:[['Big-Word App Cards','avatar','#F0803C'],['Black-Stage Pop-Out','pop','#F0503C'],['Chrome Serif Text','serif','#C9CCD2'],['Dark Spotlight Text','spot','#FFF21A'],['Demo Board Shorts','board','#FFF21A'],['Flower Collage Intro','collage','#F0803C'],['Giant Text Behind Head','behind','#FFF21A'],['Glass UI Graphics','glass','#6EC1F5'],['Glowing Keywords','glow','#7FD6C2'],['Gradient Backdrop Explainer','presenter','#F27F9B'],['Numbered List Overlay','list','#B9A3F0'],['Paper Pop-Out','pop','#F4F1E4'],['Scrapbook Collage','collage','#7FD6C2'],['Split-Screen Whiteboard','split','#F4F1E4'],['Stacked Word Captions','stack','#F0803C'],['Video-on-Top Reaction','react','#6EC1F5']] },
  { id:'ai-avatar-explainer', name:'AI Avatar Explainer', art:'cartoon', c:'#6EC1F5', line:'An avatar explains your service for you.',
    who:'Businesses that want to explain a service without filming.', give:'Topic or script, plus avatar and logo', get:'An avatar-presented explainer Reel', note:'The centre of the frame is kept for visuals.',
    styles:[['AI Explainer Content System','cartoon','#6EC1F5'],['Avatar-Based Kinetic','avatar','#FFF21A'],['Avatar World Variants','cartoon','#F27F9B'],['Avatar Kinetic','avatar','#7FD6C2']] },
  { id:'saas-product-explainer', name:'SaaS Product Explainer', art:'saas', c:'#C9CCD2', line:'Your app, shown with its exact screens.',
    who:'App and SaaS teams, and tool builders.', give:'App screens or a recording, plus your logo', get:'A product demo or promo video', note:'Your screens are used exactly as supplied.',
    styles:[['SaaS Product Demo','saas','#6EC1F5'],['Product Launch Promo','product','#F27F9B'],['App Promo Phone','glass','#7FD6C2'],['Pricing & Comparison Explainer','list','#B9A3F0']] },
  { id:'reference-copier', name:'Reference Copier', art:'ref', c:'#6EC1F5', line:'Saw a Reel you like? Get that style.',
    who:'Anyone who saw a Reel and wants that style.', give:'The reference Reel and your raw clip', get:'Your content rebuilt in that style system', note:'Never their footage or their script.',
    styles:[['Decode-and-Handoff','ref','#6EC1F5'],['10-Layer Reference Decode','board','#FFF21A']] }
];
const STYLES = DIVISIONS.flatMap(d => d.styles.filter(s => !HIDDEN.test(s[0])).map(([name, art, c]) => ({ name, art, c, g: d.name })));

/* Skill packs: the creator path */
const PACKS = [
  { name:'What’s in the ZIP', job:'direction', art:'zip', c:'#7FD6C2', text:'One ZIP per division: the skill for Claude, its styles and templates, the six job guides for that division, and a user guide.' },
  { name:'Install it once', job:'pacing', art:'path', c:'#B9A3F0', text:'Upload the ZIP as a skill in Claude. For Claude Code on Windows, unzip it into %USERPROFILE%\\.claude\\skills\\ instead.' },
  { name:'Name a style and send a clip', job:'captions', art:'ask', c:'#6EC1F5', text:'“Use studio-master-talking-head, dark-spotlight-text style. Here is my clip. Check the shot and lighting first, show me the cut list before rendering.”' }
];
const NEEDS = ['A Claude plan that supports skills or Claude Code','A computer that can render video','AI clone, CGI and UGC casting styles need connected tools. You pay those providers for credits; the pack does not include them','Some styles need a test render on your setup before you rely on them','You approve the plan before any long render or paid generation','A pack is a set of instructions for Claude. It is not an app and does not edit by itself'];

// Tools shown in the tabs: tab name, host character, then [icon file in assets/tools, name, what it does]. No icon = the name is set large
const TOOLS = [
  ['Video', 'shot', [['higgsfield','Higgsfield','Cinematic shots and camera moves'], ['googleflow','Google Flow','Scenes and connected clips'], ['muse','Muse','Video clips from a prompt'], ['midjourney','Midjourney','Look frames and visual style']]],
  ['LLM brain', 'direction', [['claude','Claude','Planning, scripts and checks']]],
  ['Editing', 'pacing', [['','VN','Quick cuts for Reels'], ['premiere','Premiere Pro','Full timeline edits'], ['davinci','DaVinci Resolve','Colour grade and finish']]],
  ['Voice and sound', 'sound', [['elevenlabs','ElevenLabs','Voiceover and sound'], ['voicestudio','VoiceStudio','Voice creation']]]
];
const STEPS = [
  ['direction','Send','Your clip, product photos, app screens, script or a reference link. Whatever you have.'],
  ['direction','Direction & Script','We agree the hook, the words and the call to action. You approve before we edit.'],
  ['shot','Shot, Lighting & Composition','We check framing and light. If a reshoot would save the video, we tell you first.'],
  ['pacing','Pacing & Edit','Dead air out, best takes in, story in order.'],
  ['captions','Captions, Graphics & Motion','Readable on mute, graphics on the spoken word, your exact logo and labels, your brand colours.'],
  ['sound','Sound','Voice clear, music matched and kept under it, effects on the beats.'],
  ['check','Final Check','We check it frame by frame, then send your delivery pack. Nothing is posted without your approval.']
];
const RULES = ['Every video gets all six jobs. Nothing is skipped to save time.','Your exact logo, product label and app screens. Never redrawn by AI.','Your brand colours on any style, without changing the style itself.','Captions readable on mute, clear of the face and inside safe zones.','Music matched to the piece and always kept under the voice.','A final check of spelling, logo, audio and frozen frames before delivery.'];
const GOALS = [
  ['I have footage',['Raw Footage Editor','Talking Head','UGC']],
  ['I have a product',['CGI Commercial','UGC','Faceless']],
  ['I have an app',['SaaS Product Explainer','AI Avatar Explainer','Faceless']],
  ['I have a reference',['Reference Copier']],
  ['I only have a topic',['Faceless','AI Avatar Explainer']],
  ['I want an AI version of me',['NOT REAL / AI Clone']]
];
const CASES = [
  ['Product brand or online store','Product photos in, a CGI hero video or ad out.','CGI Commercial','shot'],
  ['Gym, café, salon or clinic','Explain what you offer without going on camera.','Faceless','captions'],
  ['Creator, coach or founder','Your talking clip, styled in one template.','Talking Head','pacing'],
  ['App or SaaS team','A demo or launch promo with your exact screens.','SaaS Product Explainer','direction'],
  ['Agency that needs extra editing','More editing capacity when your team is full.','Not sure yet','sound']
];
const FAQ = {
  'If we edit for you': [
    ['What do I need to send?','Whatever you have: a clip, product photos, app screens, a script or a reference link. We reply with the style we’d use and anything else we need.'],
    ['Can you copy a reference Reel’s style?','Yes. We rebuild its style system with your content. We never reuse someone else’s footage or script.'],
    ['Will my logo and colours stay exact?','Yes. Your logo, product label and app screens are composited as supplied, never redrawn by AI. Your colours are applied without changing the style.'],
    ['Do you make AI presenter videos?','Yes, with the presenter’s consent and the AI disclosed in the hook. It needs connected tools, so we confirm availability and credits first.'],
    ['What do I receive?','A finished video, 1080×1920 vertical unless we agree otherwise, and a cover frame.'],
    ['What does it cost, and how do revisions work?','Send your idea and we reply with a quote. Ask about revisions and timing in the same message.'],
    ['Do you work in Kannada?','Yes, in English or Kannada.']
  ],
  'If you edit in Claude': [
    ['Is Studio Master an app?','No. There is no software, login or dashboard. A skill pack is a set of instructions and workflows that Claude follows.'],
    ['Can I buy a skill pack today?','Not yet. Tell us which division you want through the form below.'],
    ['What do I need to run one?','A Claude plan that supports skills or Claude Code, and a computer that can render video.'],
    ['Are AI generation credits included?','No. AI clone, CGI and UGC casting styles use connected tools, and you pay those providers directly.'],
    ['Can I mix two styles in one video?','No. One style controls the layout, type, transitions and sound of each video, so it stays consistent.']
  ]
};

/* Films shown in the hero ring, the work section and the player. */
const FILM_LABEL = 'CGI Commercial: Hero Product';
const FILMS = [
  { id:'bevazza', name:'Bevazza', text:'Four flavours, one splash each, one line-up.', src:'assets/work/bevazza.mp4', still:'pop', by:'direction', secs:20 },
  { id:'fresco1', name:'Fresco Mango and Orange', text:'Fruit breaks apart and lands as the finished cup.', src:'assets/work/fresco1.mp4', still:'mango', by:'shot', secs:15 },
  { id:'fresco2', name:'Fresco Pineapple', text:'A garden splash that ends on the full range.', src:'assets/work/fresco2.mp4', still:'pineapple', by:'sound', secs:15 }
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
  jobs: [['direction','Plans seven shots'],['shot','Lights cans, fruit and splash'],['pacing','Cuts to the beat'],['captions','Sets every caption'],['sound','Mixes music and effects'],['check','Checks the final frame']],
  facts: [['Format','720 × 1280'],['Length','20 seconds'],['Shots','7'],['Average shot','2.9 seconds'],['Captions','9'],['Frame rate','30 fps']],
  colours: ['#C0CF9A','#E9495E','#820019','#38027D','#AC1435']
};
