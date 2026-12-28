export type AgentId =
  | 'producer'
  | 'narrator'
  | 'editor'
  | 'light'
  | 'stylist'
  | 'media'
  | 'analyser'
  | 'specialist'
  | 'stockist'
  | 'qc'
  | 'copier';

export type Agent = {
  id: AgentId;
  name: string;
  role: string;
  takesIn: string;
  handsOver: string;
  /** File name in public/assets/team, without the extension. */
  image: string;
  colour: string;
};

/** The eleven studio characters, in the order they are shown. */
export const AGENTS: Agent[] = [
  {
    id: 'producer',
    name: 'Producer',
    role: 'Runs intake, brand profile, budget and delivery.',
    takesIn: 'Client brief, logo, colours, deadline',
    handsOver: 'Production plan, brand profile, delivery pack',
    image: '01-producer',
    colour: '#F5C80C',
  },
  {
    id: 'narrator',
    name: 'Script Narrator',
    role: 'Writes fact-checked scripts, hooks and CTAs.',
    takesIn: 'Topic, resources, style choice',
    handsOver: 'Final script with a fact and source log',
    image: '02-script-narrator',
    colour: '#1B8C9C',
  },
  {
    id: 'editor',
    name: 'Editor',
    role: 'Cuts seamlessly per style: jump cuts and B-roll.',
    takesIn: 'Footage, assets, shot plan, script',
    handsOver: 'Edited timeline and render',
    image: '03-editor',
    colour: '#E8412F',
  },
  {
    id: 'light',
    name: 'Light Boy',
    role: 'Lights and grades, matching subject to scene.',
    takesIn: 'Scenes, reference frames',
    handsOver: 'Lit, graded final frames',
    image: '04-light-boy',
    colour: '#62BE94',
  },
  {
    id: 'stylist',
    name: 'Brand Stylist',
    role: 'Swaps in your colours and checks contrast.',
    takesIn: 'Logo, colours, fonts',
    handsOver: 'Themed video and saved brand profile',
    image: '05-brand-stylist',
    colour: '#A67BD0',
  },
  {
    id: 'media',
    name: 'Media Orchestrator',
    role: 'Handles voice, music, SFX and silence control.',
    takesIn: 'Script, mood, voice choice',
    handsOver: 'Mixed audio with gap-free dialogue',
    image: '06-media-orchestrator',
    colour: '#F2660F',
  },
  {
    id: 'analyser',
    name: 'Studio Analyser',
    role: 'Reads frames and style before production.',
    takesIn: 'Reference video, brief',
    handsOver: 'Shot plan and style parameters',
    image: '07-studio-analyser',
    colour: '#5DADE6',
  },
  {
    id: 'specialist',
    name: 'Script Specialist',
    role: 'Checks spelling, caption timing and safe zones.',
    takesIn: 'Script, render',
    handsOver: 'Checked captions and text',
    image: '08-script-specialist',
    colour: '#E8779A',
  },
  {
    id: 'stockist',
    name: 'Stockist',
    role: 'Supplies motion graphics, visuals and licensed stock.',
    takesIn: 'Shot plan, uploaded assets',
    handsOver: 'Asset pack for every scene',
    image: '09-stockist',
    colour: '#C96F1C',
  },
  {
    id: 'qc',
    name: 'QC Approver',
    role: 'Checks frame by frame and holds the 92/100 gate.',
    takesIn: 'Render, brief, brand profile',
    handsOver: 'QC report and approved final',
    image: '10-qc-approver',
    colour: '#E9D9BC',
  },
  {
    id: 'copier',
    name: 'Reference Copier',
    role: 'Decodes a reference and rebuilds its style with your content.',
    takesIn: 'Reference link or video, your assets',
    handsOver: 'Similarity-scored recreation',
    image: '11-reference-copier',
    colour: '#5A5A70',
  },
];

const AGENTS_BY_ID = Object.fromEntries(AGENTS.map((agent) => [agent.id, agent])) as Record<
  AgentId,
  Agent
>;

export const getAgent = (id: AgentId) => AGENTS_BY_ID[id];
