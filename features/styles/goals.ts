type GoalPick = {
  label: string;
  /** Division names from lib/content/styles.ts. */
  divisions: string[];
};

export const GOALS: GoalPick[] = [
  { label: 'I have footage', divisions: ['Raw Footage Editor', 'Talking Head', 'UGC'] },
  { label: 'I have a product', divisions: ['CGI Commercial', 'UGC', 'Faceless'] },
  {
    label: 'I have an app',
    divisions: ['SaaS Product Explainer', 'AI Avatar Explainer', 'Faceless'],
  },
  { label: 'I have a reference', divisions: ['Reference Copier'] },
  { label: 'I only have a topic', divisions: ['Faceless', 'AI Avatar Explainer'] },
  { label: 'I want an AI version of me', divisions: ['NOT REAL / AI Clone'] },
];
