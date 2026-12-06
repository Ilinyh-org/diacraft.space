import { describe, it, expect, beforeEach } from "vitest";
import {
  THEME_NAMES,
  THEME_LABELS,
  getTheme,
  loadThemeName,
  saveThemeName,
} from "../theme";

/* Issue #201: six global visual themes, selection from the movable menu,
 * persisted in localStorage, Modern Dark as the default. */

/* Issue #216 rework: the warcraft theme recreates the supplied target
 * reference — a cohesive fantasy interface with a near-black navy
 * surround, an ornate carved-wood + gold frame around a warm parchment
 * canvas, wooden sidebar panels, dark leather/wood buttons with gold
 * borders, parchment/gold flowchart nodes with dark brown ink, and
 * thicker dark connectors. The assertions below pin that spec. */
import {
  warcraftCanvasTexture,
  warcraftPanelTexture,
  warcraftButtonTexture,
  warcraftFrameTexture,
  warcraftBlockTexture,
} from "../theme";

describe("warcraft parchment rework (issue #216)", () => {
  const parse = (hex: string) => {
    const m = hex.match(/^#([0-9a-f]{6})$/i);
    expect(m, `not a 6-digit hex color: ${hex}`).toBeTruthy();
    return {
      r: parseInt(m![1].slice(0, 2), 16),
      g: parseInt(m![1].slice(2, 4), 16),
      b: parseInt(m![1].slice(4, 6), 16),
    };
  };
  const lum = (hex: string) => {
    const { r, g, b } = parse(hex);
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  };
  const uri = (s: string) => decodeURIComponent(s);

  it("exports distinct texture data URIs for canvas, panel and buttons", () => {
    expect(warcraftCanvasTexture).toMatch(/^url\("data:image\/svg\+xml,/);
    expect(warcraftPanelTexture).toMatch(/^url\("data:image\/svg\+xml,/);
    expect(warcraftButtonTexture).toMatch(/^url\("data:image\/svg\+xml,/);
    const set = new Set([
      warcraftCanvasTexture,
      warcraftPanelTexture,
      warcraftButtonTexture,
    ]);
    expect(set.size).toBe(3);
  });

  it("canvas is warm parchment paper with grain and aged blotches", () => {
    const t = getTheme("warcraft");
    expect(lum(t.canvasBg)).toBeGreaterThan(0.5);
    const c = parse(t.canvasBg);
    expect(c.r).toBeGreaterThan(c.b + 30); // warm gold-tan parchment
    const svg = uri(warcraftCanvasTexture);
    expect(svg).toMatch(/#d4a767/i); // measured reference parchment base
    expect(svg).toContain("feTurbulence"); // paper grain
    expect((svg.match(/<ellipse /g) || []).length).toBeGreaterThanOrEqual(4); // aged stains
  });

  it("canvas texture stays tileable (no vignette baked into the tile)", () => {
    const svg = uri(warcraftCanvasTexture);
    expect(svg).not.toContain("radialGradient");
  });

  it("surrounds the canvas with an ornate carved-wood and gold frame", () => {
    const t = getTheme("warcraft");
    expect(t.canvasFrameTexture).toMatch(/^url\("data:image\/svg\+xml,/);
    const svg = uri(t.canvasFrameTexture!);
    // corner medallions plus repeating rivets
    expect((svg.match(/<circle /g) || []).length).toBeGreaterThanOrEqual(8);
    expect(svg).toMatch(/stroke='#d9a441'/i); // gold trim band
    expect(svg).toMatch(/#3a2412/i); // carved wood rim
    expect(svg).toMatch(/#1a0e04/i); // dark carved outlines
    // the app outside the frame stays near-black navy like the reference
    expect(lum(t.canvasSurroundBg!)).toBeLessThan(0.12);
  });

  it("panels are carved wood plaques with seams, grain and ornaments", () => {
    const t = getTheme("warcraft");
    expect(lum(t.panelBg)).toBeLessThan(0.25);
    const svg = uri(warcraftPanelTexture);
    const seams = (svg.match(/<line /g) || []).length;
    expect(seams).toBeGreaterThanOrEqual(3);
    expect(svg).toContain("feTurbulence"); // wood grain
    expect(svg).toMatch(/stroke='#1a0e04'/i); // dark seam color
    const frame = uri(warcraftFrameTexture);
    // corner medallions + rivets
    expect((frame.match(/<circle /g) || []).length).toBeGreaterThanOrEqual(8);
    // gold trim lines framing the panel interior
    expect((frame.match(/stroke='#d9a441'/gi) || []).length)
      .toBeGreaterThanOrEqual(2);
    expect(t.panelFrameTexture).toBe(warcraftFrameTexture);
  });

  it("buttons are dark leather/wood plates with gold borders and pale ink", () => {
    const t = getTheme("warcraft");
    expect(lum(t.buttonBg)).toBeLessThan(0.4);
    expect(parse(t.buttonBg).r).toBeGreaterThan(parse(t.buttonBg).b + 30);
    expect(lum(t.buttonText)).toBeGreaterThan(0.7);
    expect(lum(t.buttonBorder)).toBeGreaterThan(0.4);
    const svg = uri(warcraftButtonTexture);
    expect(svg).toContain("linearGradient"); // bevel shading
    expect(svg).toContain("feTurbulence"); // leather/wood grain
    // NOT the sixth-pass gold plates: the button body stays warm brown
    expect(svg).not.toMatch(/#d6b04f/i);
    expect(svg).not.toMatch(/#ecc76e/i);
  });

  it("flowchart nodes are parchment/gold materials with dark ink", () => {
    const t = getTheme("warcraft");
    expect(lum(t.blockFill)).toBeGreaterThan(0.5);
    expect(lum(t.blockText)).toBeLessThan(0.3);
    expect(lum(t.blockStroke)).toBeLessThan(0.2);
    // subtle parchment bevel (dimensional, not a hard gold plate)
    const stops = t.blockGradientStops!;
    expect(stops.length).toBeGreaterThanOrEqual(3);
    const lums = stops.map(([, color]) => lum(color));
    expect(lums[0] - lums[lums.length - 1]).toBeGreaterThan(0.05);
    expect(lums[0] - lums[lums.length - 1]).toBeLessThan(0.2);
    // start/end ovals get the warmer gold surface
    expect(t.startGradientStops).toBeDefined();
    expect(lum(t.startGradientStops![0][1])).toBeGreaterThan(lums[0]);
    // condition diamonds get the darker outline
    expect(lum(t.conditionStroke!)).toBeLessThan(lum(t.blockStroke));
    // decorative inner border is a mid bronze, not ink-dark
    expect(lum(t.blockInnerBorder!)).toBeGreaterThan(0.2);
    expect(lum(t.blockInnerBorder!)).toBeLessThan(0.6);
    // subtle dimensional drop shadow
    expect(t.blockShadowColor).toBeDefined();
    expect(t.blockShadowBlur!).toBeGreaterThanOrEqual(4);
  });

  it("connectors are thick dark brown with visible arrowheads", () => {
    const t = getTheme("warcraft");
    expect(lum(t.arrow)).toBeLessThan(0.25);
    expect(parse(t.arrow).r).toBeGreaterThan(parse(t.arrow).b + 30);
    expect(t.arrowStrokeWidth!).toBeGreaterThanOrEqual(3);
    expect(t.arrowPointerSize!).toBeGreaterThanOrEqual(12);
    // selection stays clearly visible on the parchment field
    expect(Math.abs(lum(t.selection) - lum(t.canvasBg))).toBeGreaterThan(0.2);
  });

  it("inputs stay dark leather with pale gold ink", () => {
    const t = getTheme("warcraft");
    expect(lum(t.inputBg)).toBeLessThan(0.2);
    expect(lum(t.inputText)).toBeGreaterThan(0.7);
  });

  it("keeps the destructive action a warm red accent", () => {
    const t = getTheme("warcraft");
    const del = parse(t.deleteButton);
    expect(del.r).toBeGreaterThan(del.b + 40);
  });

  it("game board cells are parchment plate tiles", () => {
    const t = getTheme("warcraft");
    expect(t.blockTexture).toBe(warcraftBlockTexture);
    const svg = uri(warcraftBlockTexture);
    expect(svg).toContain("linearGradient");
    expect(svg).toContain("feTurbulence");
    expect(svg).toMatch(/stroke='#3a2008'/i); // dark groove outline
  });

  it("texture data URIs stay compact", () => {
    const t = getTheme("warcraft");
    expect(t.canvasTexture!.length).toBeLessThan(2000);
    expect(t.panelTexture!.length).toBeLessThan(2000);
    expect(t.buttonTexture!.length).toBeLessThan(2000);
    // the canvas frame is the richest piece (corner medallions,
    // rivets, chain links, carved grooves) so it gets a larger budget
    expect(t.canvasFrameTexture!.length).toBeLessThan(4500);
    expect(warcraftBlockTexture.length).toBeLessThan(2000);
  });

  it("leaves every other theme flat (no textures, frames or new tokens)", () => {
    for (const name of THEME_NAMES) {
      if (name === "warcraft") continue;
      const t = getTheme(name);
      expect(t.canvasTexture, `${name}.canvasTexture`).toBeUndefined();
      expect(t.panelTexture, `${name}.panelTexture`).toBeUndefined();
      expect(t.buttonTexture, `${name}.buttonTexture`).toBeUndefined();
      expect(t.panelFrameTexture, `${name}.panelFrameTexture`).toBeUndefined();
      expect(t.canvasFrameTexture, `${name}.canvasFrameTexture`).toBeUndefined();
      expect(t.canvasSurroundBg, `${name}.canvasSurroundBg`).toBeUndefined();
      expect(t.blockGradientStops, `${name}.blockGradientStops`).toBeUndefined();
      expect(t.startGradientStops, `${name}.startGradientStops`).toBeUndefined();
      expect(t.conditionStroke, `${name}.conditionStroke`).toBeUndefined();
      expect(t.blockInnerBorder, `${name}.blockInnerBorder`).toBeUndefined();
      expect(t.blockShadowColor, `${name}.blockShadowColor`).toBeUndefined();
      expect(t.arrowStrokeWidth, `${name}.arrowStrokeWidth`).toBeUndefined();
      expect(t.arrowPointerSize, `${name}.arrowPointerSize`).toBeUndefined();
    }
  });

  it("wires the parchment textures into the warcraft tokens", () => {
    const t = getTheme("warcraft");
    expect(t.canvasTexture).toBe(warcraftCanvasTexture);
    expect(t.panelTexture).toBe(warcraftPanelTexture);
    expect(t.buttonTexture).toBe(warcraftButtonTexture);
  });
});

describe("theme registry (issue #201)", () => {
  it("defines all six required themes", () => {
    expect([...THEME_NAMES].sort()).toEqual(
      [
        "modern-dark",
        "minecraft",
        "starcraft",
        "warcraft",
        "heroes3",
        "retro8bit",
      ].sort(),
    );
  });

  it("labels every theme", () => {
    for (const name of THEME_NAMES) {
      expect(THEME_LABELS[name].length).toBeGreaterThan(0);
    }
  });

  it("every theme provides a complete token set", () => {
    const required: (keyof ReturnType<typeof getTheme>)[] = [
      "canvasBg",
      "gridLine",
      "blockFill",
      "blockStroke",
      "blockText",
      "selection",
      "arrow",
      "panelBg",
      "panelShadow",
      "panelBorder",
      "panelRadius",
      "buttonBg",
      "buttonBorder",
      "buttonText",
      "inputBg",
      "inputText",
      "divider",
      "fontFamily",
      "nodeCornerRadius",
      "blockFontWeight",
    ];
    for (const name of THEME_NAMES) {
      const theme = getTheme(name);
      expect(theme.name).toBe(name);
      for (const token of required) {
        expect(theme[token], `${name}.${token}`).not.toBeUndefined();
      }
    }
  });

  it("themes are visually distinct from each other", () => {
    const bgs = new Set(THEME_NAMES.map((n) => getTheme(n).canvasBg));
    expect(bgs.size).toBe(THEME_NAMES.length);
  });

  it("keeps readable text contrast inside blocks", () => {
    // crude luminance check: block text must differ strongly from block fill
    const lum = (hex: string) => {
      const m = hex.match(/^#(..)(..)(..)$/);
      if (!m) return null;
      const [r, g, b] = m.slice(1).map((h) => parseInt(h, 16));
      return 0.299 * r + 0.587 * g + 0.114 * b;
    };
    for (const name of THEME_NAMES) {
      const theme = getTheme(name);
      const lFill = lum(theme.blockFill);
      const lText = lum(theme.blockText);
      if (lFill === null || lText === null) continue; // gradient fills skipped
      expect(Math.abs(lFill - lText), name).toBeGreaterThan(60);
    }
  });
});

/* Issue #204: StarCraft theme follows the reference screenshot —
 * very dark navy canvas with faint blue grid, dark navy blocks with
 * bright glowing blue strokes and near-white text, dark navy panels
 * with blue bevel borders, pale steel-blue buttons with dark navy text,
 * red accent reserved for the destructive action. */

describe("starcraft theme style (issue #204)", () => {
  const parse = (hex: string) => {
    const m = hex.match(/^#([0-9a-f]{6})$/i);
    expect(m, `not a 6-digit hex color: ${hex}`).toBeTruthy();
    return {
      r: parseInt(m![1].slice(0, 2), 16),
      g: parseInt(m![1].slice(2, 4), 16),
      b: parseInt(m![1].slice(4, 6), 16),
    };
  };
  const lum = (hex: string) => {
    const { r, g, b } = parse(hex);
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  };
  const isBlueDominant = (hex: string) => {
    const { r, g, b } = parse(hex);
    return b > r && b > g;
  };

  it("renders the canvas as very dark navy with a faint blue grid", () => {
    const t = getTheme("starcraft");
    expect(lum(t.canvasBg)).toBeLessThan(0.15);
    expect(isBlueDominant(t.canvasBg)).toBe(true);
    expect(lum(t.gridLine)).toBeGreaterThan(lum(t.canvasBg));
    expect(lum(t.gridLine)).toBeLessThan(0.2);
  });

  it("reads blocks as dark navy with a bright glowing blue stroke", () => {
    const t = getTheme("starcraft");
    expect(lum(t.blockFill)).toBeLessThan(0.3);
    expect(lum(t.blockStroke)).toBeGreaterThan(0.4);
    expect(isBlueDominant(t.blockStroke)).toBe(true);
    expect(lum(t.blockStroke) - lum(t.blockFill)).toBeGreaterThan(0.15);
    expect(lum(t.blockText)).toBeGreaterThan(0.7);
  });

  it("keeps panels dark navy with blue bevel borders", () => {
    const t = getTheme("starcraft");
    expect(lum(t.panelBg)).toBeLessThan(0.25);
    expect(lum(t.panelBorder)).toBeGreaterThan(0.25);
    expect(isBlueDominant(t.panelBorder)).toBe(true);
    expect(t.panelRadius).toBeLessThanOrEqual(3);
    expect(t.textShadow).not.toBe("none");
  });

  it("uses pale steel-blue buttons with dark navy text", () => {
    const t = getTheme("starcraft");
    expect(lum(t.buttonBg)).toBeGreaterThan(0.35);
    expect(isBlueDominant(t.buttonBg)).toBe(true);
    expect(lum(t.buttonText)).toBeLessThan(0.3);
    expect(lum(t.buttonText) - lum(t.buttonBg)).toBeLessThan(-0.25);
    expect(lum(t.inputBg)).toBeLessThan(0.2);
    expect(lum(t.inputText)).toBeGreaterThan(0.7);
  });

  it("reserves warm red only for the destructive action", () => {
    const t = getTheme("starcraft");
    const del = parse(t.deleteButton);
    expect(del.r).toBeGreaterThan(del.b + 40);
    const edit = parse(t.editButton);
    expect(edit.b).toBeGreaterThan(edit.r + 30);
    const add = parse(t.addButton);
    expect(add.g).toBeGreaterThan(add.r + 30);
  });
});

describe("theme persistence (issue #201)", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("defaults to modern-dark when nothing is saved", () => {
    expect(loadThemeName()).toBe("modern-dark");
  });

  it("round-trips a saved theme name", () => {
    saveThemeName("heroes3");
    expect(loadThemeName()).toBe("heroes3");
  });

  it("ignores unknown stored values", () => {
    localStorage.setItem("block-diagram-theme-v1", "purple-rain");
    expect(loadThemeName()).toBe("modern-dark");
  });

  it("migrates legacy light/dark values to modern-dark", () => {
    localStorage.setItem("block-diagram-theme-v1", "light");
    expect(loadThemeName()).toBe("modern-dark");
    localStorage.setItem("block-diagram-theme-v1", "dark");
    expect(loadThemeName()).toBe("modern-dark");
  });
});
