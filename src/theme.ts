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
  // Issue #203 sixth pass: gold plate texture for DOM surfaces that use
  // blockFill as their background (game board cells), and Konva gradient
  // stops so flowchart blocks render as beveled gold plates.
  blockTexture?: string;
  blockGradientStops?: [number, string][];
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
// Sixth pass on issue #203 (latest reference comparison): the reference
// is the classic Warcraft gold-plate UI — a near-black navy surround
// with stacked gold beveled plates separated by dark grooves. Every big
// surface (flowchart blocks, game board cells, buttons) is now a gold
// plate; the app chrome stays near-black navy stone.

const svgUri = (svg: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

// Issue #203 sixth pass: the canvas is near-black navy stone like the
// reference surround: dark chips, faint grain and a heavy vignette.
export const warcraftCanvasTexture = svgUri(
  `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'>` +
    `<defs>` +
    `<filter id='grain'><feTurbulence type='fractalNoise' baseFrequency='0.05 0.08' numOctaves='4' seed='7'/><feColorMatrix values='0 0 0 0 0.40 0 0 0 0 0.44 0 0 0 0 0.52 0 0 0 0.22 0'/></filter>` +
    `<radialGradient id='vig' cx='50%' cy='50%' r='72%'><stop offset='55%' stop-color='#05070c' stop-opacity='0'/><stop offset='100%' stop-color='#04050a' stop-opacity='0.85'/></radialGradient>` +
    `</defs>` +
    `<rect width='300' height='300' fill='#181a20'/>` +
    `<rect width='300' height='300' filter='url(#grain)'/>` +
    `<ellipse cx='70' cy='60' rx='46' ry='30' fill='#20242c' opacity='0.40'/>` +
    `<ellipse cx='210' cy='110' rx='60' ry='40' fill='#262b34' opacity='0.32'/>` +
    `<ellipse cx='120' cy='230' rx='55' ry='34' fill='#121419' opacity='0.45'/>` +
    `<ellipse cx='250' cy='250' rx='40' ry='26' fill='#1e2229' opacity='0.30'/>` +
    `<ellipse cx='30' cy='160' rx='26' ry='44' fill='#101218' opacity='0.40'/>` +
    `<ellipse cx='170' cy='40' rx='34' ry='20' fill='#2a2f38' opacity='0.25'/>` +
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

// Issue #203 sixth pass: buttons are beveled GOLD plates — the classic
// Warcraft button: vertical gold gradient, dark carved outline, inner
// groove, specular top highlight and hammered gold grain.
export const warcraftButtonTexture = svgUri(
  `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='120'>` +
    `<defs>` +
    `<linearGradient id='bevel' x1='0' y1='0' x2='0' y2='1'>` +
    `<stop offset='0' stop-color='#ecc76e'/><stop offset='0.35' stop-color='#d6b04f'/><stop offset='0.7' stop-color='#bd963c'/><stop offset='1' stop-color='#9a7430'/>` +
    `</linearGradient>` +
    `<filter id='metal'><feTurbulence type='fractalNoise' baseFrequency='0.5' numOctaves='2' seed='4'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 0.85 0 0 0 0 0.5 0 0 0 0.12 0'/></filter>` +
    `</defs>` +
    `<rect width='160' height='120' fill='url(#bevel)'/>` +
    `<rect width='160' height='120' filter='url(#metal)'/>` +
    // dark carved outer outline
    `<rect x='2' y='2' width='156' height='116' fill='none' stroke='#241503' stroke-width='4'/>` +
    // inner groove separating rim from face
    `<rect x='7' y='7' width='146' height='106' fill='none' stroke='#7a5a1e' stroke-width='2' stroke-opacity='0.7'/>` +
    // specular top highlight and bottom shade for the plate bevel
    `<rect x='6' y='4' width='148' height='7' fill='#f6dd96' opacity='0.55'/>` +
    `<rect x='6' y='108' width='148' height='9' fill='#5a3f12' opacity='0.6'/>` +
    `</svg>`,
);

// Issue #203 sixth pass: gold plate texture for the game board cells
// (the DOM surface painted with blockFill). Every cell is a small
// beveled gold plate; the dark outline between cells forms the grooves
// of the reference grid.
export const warcraftBlockTexture = svgUri(
  `<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'>` +
    `<defs>` +
    `<linearGradient id='plate' x1='0' y1='0' x2='0' y2='1'>` +
    `<stop offset='0' stop-color='#e6c377'/><stop offset='0.25' stop-color='#d4ad5c'/><stop offset='0.6' stop-color='#c9a25a'/><stop offset='1' stop-color='#a37a33'/>` +
    `</linearGradient>` +
    `<filter id='grain'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' seed='3'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 0.9 0 0 0 0 0.6 0 0 0 0.08 0'/></filter>` +
    `</defs>` +
    `<rect width='40' height='40' fill='url(#plate)'/>` +
    `<rect width='40' height='40' filter='url(#grain)'/>` +
    // dark groove outline around every plate
    `<rect x='1' y='1' width='38' height='38' fill='none' stroke='#241503' stroke-width='2'/>` +
    // specular top edge and bottom shade of the bevel
    `<rect x='3' y='2' width='34' height='3' fill='#f2dc9a' opacity='0.7'/>` +
    `<rect x='3' y='34' width='34' height='4' fill='#6a4c1a' opacity='0.7'/>` +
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
  // Sixth pass (issue #203): near-black navy surround, gold plates.
  canvasBg: '#181a20',
  gridLine: '#262019',
  blockFill: '#c9a25a',
  blockStroke: '#3a2008',
  blockText: '#2b1908',
  selection: '#ffe08a',
  arrow: '#c8a050',
  arrowSelected: '#ffd76b',
  runHighlight: '#4a7a2a',
  panelBg: '#1c1410',
  panelShadow: 'rgba(0,0,0,0.8)',
  buttonBg: '#c79f3c',
  buttonBorder: '#3a2008',
  buttonText: '#241505',
  buttonTextDisabled: '#7a6540',
  buttonBgDisabled: '#8a6a30',
  deleteButton: '#a02010',
  editButton: '#e8c040',
  addButton: '#4a7a2a',
  inputBg: '#1c1206',
  inputText: '#e8d9a8',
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
  blockTexture: warcraftBlockTexture,
  blockGradientStops: [
    [0, '#e2c06a'],
    [0.55, '#c9a25a'],
    [1, '#9a7430'],
  ],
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
