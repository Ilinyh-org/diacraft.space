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
// Reworked per issue #203 (second pass): on top of the Warcraft III color
// scheme it now layers subtle procedural 2D textures — aged parchment on
// the canvas, dark wood grain on panels, and fine leather grain on
// buttons — so the interface reads like an ornate framed parchment map.
// All textures are inline SVG data URIs (feTurbulence noise); no external
// assets, and every other theme stays flat-colored.

const WARCANVAS_PARCHMENT_TEXTURE =
  // Brownish fractal noise at low alpha over the parchment base color.
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.035 0.05' numOctaves='3' seed='7'/%3E%3CfeColorMatrix values='0 0 0 0 0.45 0 0 0 0 0.32 0 0 0 0 0.14 0 0 0 0.22 0'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23p)'/%3E%3C/svg%3E")"`;

const WARCRAFT_PANEL_WOOD_TEXTURE =
  // Stretched dark wood grain: noise stretched along the vertical axis.
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='w'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.012 0.11' numOctaves='4' seed='11'/%3E%3CfeColorMatrix values='0 0 0 0 0.38 0 0 0 0 0.24 0 0 0 0 0.10 0 0 0 0.30 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23w)'/%3E%3C/svg%3E")"`;

const WARCRAFT_BUTTON_LEATHER_TEXTURE =
  // Fine leather grain: dense high-frequency noise with a warm gold tint.
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='l'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' seed='4'/%3E%3CfeColorMatrix values='0 0 0 0 0.85 0 0 0 0 0.65 0 0 0 0 0.30 0 0 0 0.16 0'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23l)'/%3E%3C/svg%3E")"`;

export const warcraftTheme: Theme = {
  name: 'warcraft',
  canvasBg: '#e6d5ac',
  gridLine: '#d2bf95',
  blockFill: '#f2e4bf',
  blockStroke: '#5a3a14',
  blockText: '#3a2408',
  selection: '#c8a028',
  arrow: '#5a3a14',
  arrowSelected: '#c8a028',
  runHighlight: '#4a7a2a',
  panelBg: '#241a12',
  panelShadow: 'rgba(0,0,0,0.8)',
  buttonBg: '#6a3018',
  buttonBorder: '#c8a028',
  buttonText: '#f0dfb8',
  buttonTextDisabled: '#8a7550',
  buttonBgDisabled: '#2a2015',
  deleteButton: '#a02010',
  editButton: '#e8c040',
  addButton: '#4a7a2a',
  inputBg: '#f2e4bf',
  inputText: '#3a2408',
  divider: '#4a3420',
  fontFamily: 'Georgia, "Times New Roman", serif',
  panelBorder: '#c8a028',
  panelRadius: 4,
  buttonRadius: 3,
  nodeCornerRadius: 2,
  blockFontWeight: 700,
  textShadow: 'none',
  canvasTexture: WARCANVAS_PARCHMENT_TEXTURE,
  panelTexture: WARCRAFT_PANEL_WOOD_TEXTURE,
  buttonTexture: WARCRAFT_BUTTON_LEATHER_TEXTURE,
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
