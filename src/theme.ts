// Issue #201: global visual themes for the flowchart editor.
// Themes are visual skins only: they centralize every color / font / radius
// token used by the UI and the Konva canvas, and never touch behavior or data.

export type ThemeName =
  | 'modern-dark'
  | 'minecraft'
  | 'starcraft'
  | 'warcraft'
  | 'heroes3'
  | 'retro8bit';

export const THEME_NAMES: ThemeName[] = [
  'modern-dark',
  'minecraft',
  'starcraft',
  'warcraft',
  'heroes3',
  'retro8bit',
];

export const THEME_LABELS: Record<ThemeName, string> = {
  'modern-dark': 'Modern Dark',
  minecraft: 'Minecraft',
  starcraft: 'StarCraft',
  warcraft: 'Warcraft',
  heroes3: 'Heroes III',
  retro8bit: 'Retro 8-bit',
};

export type Theme = {
  name: ThemeName;
  canvasBg: string;
  gridLine: string;
  blockFill: string;
  blockStroke: string;
  blockText: string;
  selection: string;
  arrow: string;
  arrowSelected: string;
  runHighlight: string;
  panelBg: string;
  panelShadow: string;
  buttonBg: string;
  buttonBorder: string;
  buttonText: string;
  buttonTextDisabled: string;
  buttonBgDisabled: string;
  deleteButton: string;
  editButton: string;
  addButton: string;
  inputBg: string;
  inputText: string;
  divider: string;
  // Issue #201 decorative tokens (visual skin only).
  fontFamily: string;
  panelBorder: string;
  panelRadius: number;
  buttonRadius: number;
  nodeCornerRadius: number;
  blockFontWeight: number;
  textShadow: string;
  // Issue #203: optional 2D graphical textures (CSS background-image
  // values). Undefined means flat colors only; themes may layer them on
  // top of their base colors for a painted look.
  canvasTexture?: string;
  panelTexture?: string;
  buttonTexture?: string;
  // Issue #203 fourth pass: optional ornamental frame (CSS border-image
  // value). Drawn around panels as a carved border with corner ornaments;
  // undefined means a plain colored border.
  panelFrameTexture?: string;
};

export const modernDarkTheme: Theme = {
  name: 'modern-dark',
  canvasBg: '#1a1a1a',
  gridLine: '#2a2a2a',
  blockFill: '#2d2d2d',
  blockStroke: '#888888',
  blockText: '#e0e0e0',
  selection: '#4a9eff',
  arrow: '#999999',
  arrowSelected: '#4a9eff',
  runHighlight: '#2ecc71',
  panelBg: '#252525',
  panelShadow: 'rgba(0,0,0,0.5)',
  buttonBg: '#333333',
  buttonBorder: '#4a4a4a',
  buttonText: '#e0e0e0',
  buttonTextDisabled: '#555555',
  buttonBgDisabled: '#2a2a2a',
  deleteButton: '#eb5757',
  editButton: '#4a9eff',
  addButton: '#27ae60',
  inputBg: '#2a2a2a',
  inputText: '#e0e0e0',
  divider: '#3a3a3a',
  fontFamily: 'system-ui, -apple-system, sans-serif',
  panelBorder: '#4a4a4a',
  panelRadius: 8,
  buttonRadius: 4,
  nodeCornerRadius: 6,
  blockFontWeight: 400,
  textShadow: 'none',
};

// Blocky, pixelated textures and earthy colors. Original interpretation —
// no copyrighted game assets. Reworked per issue #205 to match the
// Minecraft-style reference: dark dirt canvas with a faint earthy grid,
// wood-plank blocks with dark outlines and pale text, a dark stone panel
// with classic green beveled buttons carrying white pixel-shadowed text,
// and green as the selection/run accent.
export const minecraftTheme: Theme = {
  name: 'minecraft',
  canvasBg: '#3b2a18',
  gridLine: '#463320',
  blockFill: '#9a7442',
  blockStroke: '#2e2013',
  blockText: '#f0e8d8',
  selection: '#7ac74f',
  arrow: '#c8c8c8',
  arrowSelected: '#7ac74f',
  runHighlight: '#5b8731',
  panelBg: '#2b2b2b',
  panelShadow: 'rgba(0,0,0,0.7)',
  buttonBg: '#5b8731',
  buttonBorder: '#3a5a1e',
  buttonText: '#ffffff',
  buttonTextDisabled: '#7a7a7a',
  buttonBgDisabled: '#4a4a4a',
  deleteButton: '#a03030',
  editButton: '#5b8731',
  addButton: '#5b8731',
  inputBg: '#2e2013',
  inputText: '#f0e8d8',
  divider: '#1a1a1a',
  fontFamily:
    '"Courier New", "Lucida Console", monospace',
  panelBorder: '#1a1a1a',
  panelRadius: 0,
  buttonRadius: 0,
  nodeCornerRadius: 0,
  blockFontWeight: 700,
  textShadow: '2px 2px 0 rgba(0,0,0,0.6)',
};

// Futuristic sci-fi interface, metallic surfaces, high-tech accents.
// Reworked per issue #204 to match the classic StarCraft look: very dark
// navy canvas with a faint blue grid, dark navy blocks with bright glowing
// blue strokes and near-white text, dark navy panels with blue bevel
// borders, pale steel-blue buttons with dark navy text, red reserved for
// the destructive action.
export const starcraftTheme: Theme = {
  name: 'starcraft',
  canvasBg: '#0a1220',
  gridLine: '#152742',
  blockFill: '#14284a',
  blockStroke: '#4dc3ff',
  blockText: '#eaf6ff',
  selection: '#66d9ff',
  arrow: '#3a6ea8',
  arrowSelected: '#66d9ff',
  runHighlight: '#37ff8b',
  panelBg: '#15233f',
  panelShadow: 'rgba(0,10,40,0.85)',
  buttonBg: '#6fa3d8',
  buttonBorder: '#2a4a7a',
  buttonText: '#0a1a30',
  buttonTextDisabled: '#3d5273',
  buttonBgDisabled: '#1d2c48',
  deleteButton: '#b03030',
  editButton: '#37d5ff',
  addButton: '#37ff8b',
  inputBg: '#0d1a30',
  inputText: '#cfe9ff',
  divider: '#2b3f68',
  fontFamily:
    '"Segoe UI", "Exo 2", system-ui, sans-serif',
  panelBorder: '#3f74b8',
  panelRadius: 2,
  buttonRadius: 2,
  nodeCornerRadius: 2,
  blockFontWeight: 600,
  textShadow: '0 0 6px rgba(77,195,255,0.5)',
};

// Fantasy-inspired interface, rich colors, ornamental details.
// Fifth pass on issue #203 (latest reference comparison): the whole app
// sits on a DARK grey-blue stone background (parchment is reserved for
// the flowchart sheet and blocks), and buttons are dark carved wood
// with a gold trim outline and pale gold labels, like the reference UI.

const svgUri = (svg: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

// Issue #203 fifth pass: the canvas is grey-blue stone (the app chrome
// around the parchment "sheet" of blocks): rough noise, chipped cracks
// and a heavy dark vignette like the reference background.
export const warcraftCanvasTexture = svgUri(
  `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'>` +
    `<defs>` +
    `<filter id='grain'><feTurbulence type='fractalNoise' baseFrequency='0.05 0.08' numOctaves='4' seed='7'/><feColorMatrix values='0 0 0 0 0.62 0 0 0 0 0.66 0 0 0 0 0.70 0 0 0 0.30 0'/></filter>` +
    `<radialGradient id='vig' cx='50%' cy='50%' r='72%'><stop offset='55%' stop-color='#10141a' stop-opacity='0'/><stop offset='100%' stop-color='#0a0d12' stop-opacity='0.8'/></radialGradient>` +
    `</defs>` +
    `<rect width='300' height='300' fill='#2e3338'/>` +
    `<rect width='300' height='300' filter='url(#grain)'/>` +
    `<ellipse cx='70' cy='60' rx='46' ry='30' fill='#3c434a' opacity='0.40'/>` +
    `<ellipse cx='210' cy='110' rx='60' ry='40' fill='#454d55' opacity='0.32'/>` +
    `<ellipse cx='120' cy='230' rx='55' ry='34' fill='#262b31' opacity='0.45'/>` +
    `<ellipse cx='250' cy='250' rx='40' ry='26' fill='#3a4148' opacity='0.30'/>` +
    `<ellipse cx='30' cy='160' rx='26' ry='44' fill='#22272d' opacity='0.40'/>` +
    `<ellipse cx='170' cy='40' rx='34' ry='20' fill='#4a525a' opacity='0.25'/>` +
    `<rect width='300' height='300' fill='url(#vig)'/>` +
    `</svg>`,
);

export const warcraftPanelTexture = svgUri(
  `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'>` +
    `<defs>` +
    `<filter id='grain'><feTurbulence type='fractalNoise' baseFrequency='0.012 0.14' numOctaves='4' seed='11'/><feColorMatrix values='0 0 0 0 0.30 0 0 0 0 0.18 0 0 0 0 0.06 0 0 0 0.45 0'/></filter>` +
    `</defs>` +
    `<rect width='200' height='200' fill='#2b1a0c'/>` +
    `<rect width='200' height='200' filter='url(#grain)'/>` +
    `<line x1='40' y1='0' x2='40' y2='200' stroke='#1a0e04' stroke-width='4'/>` +
    `<line x1='84' y1='0' x2='84' y2='200' stroke='#1a0e04' stroke-width='4'/>` +
    `<line x1='132' y1='0' x2='132' y2='200' stroke='#1a0e04' stroke-width='4'/>` +
    `<line x1='176' y1='0' x2='176' y2='200' stroke='#1a0e04' stroke-width='4'/>` +
    `<line x1='41' y1='0' x2='41' y2='200' stroke='#4a2c10' stroke-width='1'/>` +
    `<line x1='85' y1='0' x2='85' y2='200' stroke='#4a2c10' stroke-width='1'/>` +
    `<line x1='133' y1='0' x2='133' y2='200' stroke='#4a2c10' stroke-width='1'/>` +
    `</svg>`,
);

// Issue #203 fifth pass: buttons are dark carved wood with a gold
// pinstripe and a deep carved outline — dark faces so pale gold labels
// read clearly, like the reference toolbar buttons.
export const warcraftButtonTexture = svgUri(
  `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='120'>` +
    `<defs>` +
    `<linearGradient id='bevel' x1='0' y1='0' x2='0' y2='1'>` +
    `<stop offset='0' stop-color='#6a3a1c'/><stop offset='0.4' stop-color='#52290f'/><stop offset='0.75' stop-color='#3a1c0a'/><stop offset='1' stop-color='#2a1406'/>` +
    `</linearGradient>` +
    `<filter id='metal'><feTurbulence type='fractalNoise' baseFrequency='0.5' numOctaves='2' seed='4'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 0.8 0 0 0 0 0.45 0 0 0 0.10 0'/></filter>` +
    `</defs>` +
    `<rect width='160' height='120' fill='url(#bevel)'/>` +
    `<rect width='160' height='120' filter='url(#metal)'/>` +
    // dark carved outer outline
    `<rect x='1' y='1' width='158' height='118' fill='none' stroke='#2a1808' stroke-width='4'/>` +
    // gold pinstripe inside the outline
    `<rect x='6' y='6' width='148' height='108' fill='none' stroke='#d9a441' stroke-opacity='0.9' stroke-width='2'/>` +
    // subtle top highlight and bottom shade for a wooden bevel
    `<rect x='4' y='4' width='152' height='8' fill='#8a5528' opacity='0.6'/>` +
    `<rect x='4' y='108' width='152' height='8' fill='#1a0c04' opacity='0.7'/>` +
    `</svg>`,
);

// Issue #203 fourth pass: ornamental carved-wood frame used as a CSS
// border-image around panels — dark timber with gold trim and a bronze
// medallion pinned in every corner, like the reference screenshot.
export const warcraftFrameTexture = svgUri(
  `<svg xmlns='http://www.w3.org/2000/svg' width='72' height='72'>` +
    `<rect width='72' height='72' fill='#3a2410'/>` +
    `<rect width='72' height='72' fill='none' stroke='#1a0e04' stroke-width='2'/>` +
    // gold trim lines framing the panel interior
    `<rect x='14' y='14' width='44' height='44' fill='none' stroke='#d9a441' stroke-width='2'/>` +
    `<rect x='18' y='18' width='36' height='36' fill='none' stroke='#8a5c1c' stroke-width='1'/>` +
    `<rect x='24' y='24' width='24' height='24' fill='none' stroke='#d9a441' stroke-width='1'/>` +
    // carved shading between rim and interior
    `<rect x='10' y='10' width='52' height='52' fill='none' stroke='#241408' stroke-width='3'/>` +
    // bronze medallions pinned in all four corners
    `<circle cx='12' cy='12' r='8' fill='#b8862e' stroke='#5a340e' stroke-width='2'/>` +
    `<circle cx='60' cy='12' r='8' fill='#b8862e' stroke='#5a340e' stroke-width='2'/>` +
    `<circle cx='12' cy='60' r='8' fill='#b8862e' stroke='#5a340e' stroke-width='2'/>` +
    `<circle cx='60' cy='60' r='8' fill='#b8862e' stroke='#5a340e' stroke-width='2'/>` +
    `<circle cx='12' cy='12' r='3' fill='#f2cf7a'/>` +
    `<circle cx='60' cy='12' r='3' fill='#f2cf7a'/>` +
    `<circle cx='12' cy='60' r='3' fill='#f2cf7a'/>` +
    `<circle cx='60' cy='60' r='3' fill='#f2cf7a'/>` +
    `</svg>`,
);

export const warcraftTheme: Theme = {
  name: 'warcraft',
  canvasBg: '#2e3338',
  gridLine: '#3a4048',
  blockFill: '#f2e4bf',
  blockStroke: '#5a3a14',
  blockText: '#3a2408',
  selection: '#c8a028',
  arrow: '#3a2408',
  arrowSelected: '#c8a028',
  runHighlight: '#4a7a2a',
  panelBg: '#241a12',
  panelShadow: 'rgba(0,0,0,0.8)',
  buttonBg: '#52290f',
  buttonBorder: '#d9a441',
  buttonText: '#f2dfae',
  buttonTextDisabled: '#9a8560',
  buttonBgDisabled: '#3a2010',
  deleteButton: '#a02010',
  editButton: '#e8c040',
  addButton: '#4a7a2a',
  inputBg: '#f2e4bf',
  inputText: '#3a2408',
  divider: '#4a3420',
  fontFamily: 'Georgia, "Times New Roman", serif',
  panelBorder: '#d9a441',
  panelRadius: 4,
  buttonRadius: 3,
  nodeCornerRadius: 2,
  blockFontWeight: 700,
  textShadow: 'none',
  canvasTexture: warcraftCanvasTexture,
  panelTexture: warcraftPanelTexture,
  buttonTexture: warcraftButtonTexture,
  panelFrameTexture: warcraftFrameTexture,
};

// Classic fantasy strategy aesthetic: parchment, stone, wood, frames.
// Reworked per issue #206 to match the Heroes III look: bright landscape
// canvas (painted sky-blue with a subtle grid), tan parchment blocks with
// rounded corners and dark brown ink strokes, dark wood panel with tan/gold
// beveled buttons carrying dark brown text, green as the selection/run
// accent (the classic "start node" green).
export const heroes3Theme: Theme = {
  name: 'heroes3',
  canvasBg: '#79b6e3',
  gridLine: '#6aa6d6',
  blockFill: '#e8d5a3',
  blockStroke: '#5a3a1a',
  blockText: '#3a2410',
  selection: '#5cb838',
  arrow: '#4a2c10',
  arrowSelected: '#5cb838',
  runHighlight: '#5cb838',
  panelBg: '#4a2c14',
  panelShadow: 'rgba(20,10,0,0.6)',
  buttonBg: '#c9985a',
  buttonBorder: '#5a3a1a',
  buttonText: '#3a2410',
  buttonTextDisabled: '#8a6a44',
  buttonBgDisabled: '#a08058',
  deleteButton: '#a02818',
  editButton: '#3d7a2a',
  addButton: '#3d7a2a',
  inputBg: '#f2e6c8',
  inputText: '#3a2410',
  divider: '#6b4423',
  fontFamily: 'Georgia, "Palatino Linotype", serif',
  panelBorder: '#8b5a2b',
  panelRadius: 6,
  buttonRadius: 4,
  nodeCornerRadius: 8,
  blockFontWeight: 700,
  textShadow: 'none',
};

// Pixel-art aesthetic, limited palette, sharp pixel-style borders.
export const retro8bitTheme: Theme = {
  name: 'retro8bit',
  canvasBg: '#141420',
  gridLine: '#26263c',
  blockFill: '#33334d',
  blockStroke: '#e8e8e8',
  blockText: '#f8f8f8',
  selection: '#f83800',
  arrow: '#a8a8a8',
  arrowSelected: '#f83800',
  runHighlight: '#00b800',
  panelBg: '#22222e',
  panelShadow: 'rgba(0,0,0,0.9)',
  buttonBg: '#33334d',
  buttonBorder: '#f8f8f8',
  buttonText: '#f8f8f8',
  buttonTextDisabled: '#5a5a72',
  buttonBgDisabled: '#2a2a3a',
  deleteButton: '#f83800',
  editButton: '#3cbcfc',
  addButton: '#00b800',
  inputBg: '#141420',
  inputText: '#f8f8f8',
  divider: '#4a4a66',
  fontFamily:
    '"Press Start 2P", "Courier New", monospace',
  panelBorder: '#f8f8f8',
  panelRadius: 0,
  buttonRadius: 0,
  nodeCornerRadius: 0,
  blockFontWeight: 700,
  textShadow: '2px 2px 0 rgba(0,0,0,0.8)',
};

const THEMES: Record<ThemeName, Theme> = {
  'modern-dark': modernDarkTheme,
  minecraft: minecraftTheme,
  starcraft: starcraftTheme,
  warcraft: warcraftTheme,
  heroes3: heroes3Theme,
  retro8bit: retro8bitTheme,
};

/**
 * Deprecated alias kept for existing call sites and tests (issue #201):
 * the old light/dark pair was folded into Modern Dark as the default skin.
 */
export const lightTheme: Theme = modernDarkTheme;
export const darkTheme: Theme = modernDarkTheme;

const KEY = 'block-diagram-theme-v1';

/** Every valid stored value, including legacy light/dark names (issue #201). */
function parseStoredTheme(raw: string): ThemeName | null {
  switch (raw) {
    case 'modern-dark':
    case 'minecraft':
    case 'starcraft':
    case 'warcraft':
    case 'heroes3':
    case 'retro8bit':
      return raw;
    // Legacy values from the old light/dark toggle map to Modern Dark.
    case 'light':
    case 'dark':
      return 'modern-dark';
    default:
      return null;
  }
}

export function loadThemeName(): ThemeName {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw === null ? null : parseStoredTheme(raw);
    if (parsed !== null) return parsed;
  } catch {
    // ignore
  }
  return 'modern-dark';
}

export function saveThemeName(name: ThemeName) {
  try {
    localStorage.setItem(KEY, name);
  } catch {
    // ignore
  }
}

export function getTheme(name: ThemeName): Theme {
  return THEMES[name] ?? modernDarkTheme;
}
