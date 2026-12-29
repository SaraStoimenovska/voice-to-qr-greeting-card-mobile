export type Theme = { page: string; card: string; onPage: string; ink: string; accent: string; border: string; emoji?: string };

export const DEFAULT_THEME: Theme = { page: '#dfe8f5', card: '#fff', onPage: '#1c2540', ink: '#1c2540', accent: '#c23b4e', border: '2px dashed #c23b4e' };

export const TEMPLATES = {
  birthday: { page: '#ffe9a8', card: '#fff', onPage: '#33205c', ink: '#33205c', accent: '#e8467c', border: '6px dotted #e8467c', emoji: '🎂' },
  love: { page: '#f9d5de', card: '#fff7f8', onPage: '#5a1027', ink: '#5a1027', accent: '#c2184a', border: '2px solid #c2184a', emoji: '💌' },
  elegant: { page: '#171717', card: '#f7f2e8', onPage: '#fff', ink: '#1f1b14', accent: '#8a6a24', border: '6px double #8a6a24', emoji: '✦' },
  festive: { page: '#0f3d2e', card: '#fffaf0', onPage: '#fff', ink: '#123528', accent: '#b3202a', border: '6px solid #b3202a', emoji: '🎄' },
  thanks: { page: '#dcefe2', card: '#fff', onPage: '#1d3b2a', ink: '#1d3b2a', accent: '#2f7d4f', border: '2px solid #2f7d4f', emoji: '🌿' },
  congrats: { page: '#2b2a78', card: '#fff', onPage: '#fff', ink: '#1c1b52', accent: '#d9480f', border: '6px solid #ffc53d', emoji: '🎉' },
};

export type TemplateName = keyof typeof TEMPLATES;
