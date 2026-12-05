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

/* Issue #203, third pass: textures must be pronounced, structural art
 * (wood planks with seams, aged parchment blotches with dark vignette,
 * beveled gold-bronze buttons) — not faint noise overlays. */
import {
  warcraftCanvasTexture,
  warcraftPanelTexture,
  warcraftButtonTexture,
  warcraftFrameTexture,
  warcraftBlockTexture,
} from "../theme";

describe("warcraft pronounced textures (issue #203, third pass)", () => {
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

  it("panel texture draws real wood planks (seam lines + grain)", () => {
    const uri = decodeURIComponent(warcraftPanelTexture);
    // several vertical plank seams via <line> or <rect> separators
    const seams = (uri.match(/<line /g) || []).length;
    expect(seams).toBeGreaterThanOrEqual(3);
    expect(uri).toContain("feTurbulence"); // wood grain noise
    expect(uri).toMatch(/stroke='#1a0e04'/i); // dark seam color
  });

  it("canvas stone texture has chips and a dark vignette edge", () => {
    const uri = decodeURIComponent(warcraftCanvasTexture);
    expect(uri).toContain("feTurbulence");
    expect((uri.match(/<ellipse /g) || []).length).toBeGreaterThanOrEqual(4);
    expect(uri).toContain("radialGradient"); // vignette darkening edges
  });

  it("button texture is a beveled gold-bronze plate, not flat noise", () => {
    const uri = decodeURIComponent(warcraftButtonTexture);
    expect(uri).toContain("linearGradient"); // bevel shading
    expect((uri.match(/<rect /g) || []).length).toBeGreaterThanOrEqual(2);
    expect(uri).toContain("feTurbulence"); // hammered-metal grain
  });
  it("warcraft theme wires the pronounced textures into its tokens", () => {
    const theme = getTheme("warcraft");
    expect(theme.canvasTexture).toBe(warcraftCanvasTexture);
    expect(theme.panelTexture).toBe(warcraftPanelTexture);
    expect(theme.buttonTexture).toBe(warcraftButtonTexture);
  });
});

/* Issue #203, fourth pass: the theme must look like the reference
 * screenshot — darker aged parchment, a structural carved-frame border
 * with corner medallions around panels, and buttons with a dark outer
 * outline plus dark brown label text (not pale text). */
describe("warcraft fourth pass — reference screenshot fidelity (issue #203)", () => {
  const uri = (s: string) => decodeURIComponent(s);

  it("panel frame is structural art: carved border with corner medallions", () => {
    expect(warcraftFrameTexture).toMatch(/^url\("data:image\/svg\+xml,/);
    const svg = uri(warcraftFrameTexture);
    // Corner medallions drawn as circles in all four corners.
    expect((svg.match(/<circle /g) || []).length).toBeGreaterThanOrEqual(4);
    // Gold trim lines framing the panel interior.
    expect((svg.match(/stroke='#d9a441'/gi) || []).length)
      .toBeGreaterThanOrEqual(2);
  });

  it("warcraft theme wires the frame texture as an optional panel token", () => {
    const t = getTheme("warcraft");
    expect(t.panelFrameTexture).toBe(warcraftFrameTexture);
  });

  it("other themes stay flat (no frame texture)", () => {
    for (const name of THEME_NAMES) {
      if (name === "warcraft") continue;
      expect(getTheme(name).panelFrameTexture).toBeUndefined();
    }
  });

  it("button texture has a dark outer outline like carved plate buttons", () => {
    const svg = uri(warcraftButtonTexture);
    expect(svg).toMatch(/stroke='#241503'/i); // dark carved outline
  });

  it("warcraft button labels are dark ink on gold plates (sixth pass)", () => {
    const t = getTheme("warcraft");
    const m = t.buttonText.match(/^#([0-9a-f]{6})$/i);
    expect(m).toBeTruthy();
    const lum =
      (0.2126 * parseInt(m![1].slice(0, 2), 16) +
        0.7152 * parseInt(m![1].slice(2, 4), 16) +
        0.0722 * parseInt(m![1].slice(4, 6), 16)) /
      255;
    expect(lum).toBeLessThan(0.25);
  });

  it("stone vignette is heavy (strong dark edge)", () => {
    const svg = uri(warcraftCanvasTexture);
    const ops = [...svg.matchAll(/stop-opacity='([0-9.]+)'/g)].map((m) =>
      Number(m[1]),
    );
    expect(ops.length).toBeGreaterThan(0);
    expect(Math.max(...ops)).toBeGreaterThanOrEqual(0.7);
  });
});

/* Issue #203, fifth pass: the reference shows the whole app sitting on a
 * DARK background. The sixth pass (rework) replaces the fifth pass's
 * dark-wood buttons with gold plates; the assertions below were updated
 * to the current spec. */
describe("warcraft fifth pass — dark stone app (updated by sixth pass)", () => {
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

  it("canvas background is near-black navy, not parchment", () => {
    const t = getTheme("warcraft");
    expect(lum(t.canvasBg)).toBeLessThan(0.12);
    // cool navy-black like the reference surround, not warm brown
    const c = parse(t.canvasBg);
    expect(c.b).toBeGreaterThanOrEqual(c.r);
  });

  it("grid lines stay subtle on the dark stone canvas", () => {
    const t = getTheme("warcraft");
    expect(lum(t.gridLine)).toBeGreaterThan(lum(t.canvasBg));
    expect(lum(t.gridLine)).toBeLessThan(0.35);
  });

  it("buttons are gold beveled plates with dark ink labels", () => {
    const t = getTheme("warcraft");
    expect(lum(t.buttonBg)).toBeGreaterThan(0.4);
    expect(lum(t.buttonBg)).toBeLessThan(0.75);
    expect(lum(t.buttonText)).toBeLessThan(0.25);
    // dark carved outline around every button
    expect(lum(t.buttonBorder)).toBeLessThan(0.25);
  });

  it("button texture is a gold plate with bevel, grain and dark outline", () => {
    const svg = decodeURIComponent(warcraftButtonTexture);
    expect(svg).toContain("linearGradient");
    expect(svg).toMatch(/stop-color='#d6b04f'/i); // gold plate body
    expect(svg).toMatch(/stroke='#241503'/i); // dark carved outline
    expect(svg).toContain("feTurbulence"); // hammered gold grain
  });

  it("canvas texture is near-black navy stone with noise and a vignette", () => {
    const svg = decodeURIComponent(warcraftCanvasTexture);
    expect(svg).toContain("feTurbulence");
    expect(svg).toMatch(/#181a20/i); // near-black navy base fill
    expect(svg).toContain("radialGradient");
    expect((svg.match(/<ellipse /g) || []).length).toBeGreaterThanOrEqual(4);
  });

  it("flowchart blocks are gold plates with dark ink (sixth pass)", () => {
    const t = getTheme("warcraft");
    expect(lum(t.blockFill)).toBeGreaterThan(0.35);
    expect(lum(t.blockFill)).toBeLessThan(0.75);
    expect(lum(t.blockText)).toBeLessThan(0.25);
  });

  it("blocks get a beveled gold gradient (light top, dark bottom)", () => {
    const t = getTheme("warcraft");
    expect(t.blockGradientStops).toBeDefined();
    const stops = t.blockGradientStops!;
    expect(stops.length).toBeGreaterThanOrEqual(3);
    expect(stops[0][0]).toBe(0);
    expect(stops[stops.length - 1][0]).toBe(1);
    const lums = stops.map(([, color]) => lum(color));
    expect(lums[0] - lums[lums.length - 1]).toBeGreaterThan(0.15);
  });

  it("DOM cells get a gold plate texture (gradient + grain + outline)", () => {
    expect(warcraftBlockTexture).toMatch(/^url\("data:image\/svg\+xml,/);
    const svg = decodeURIComponent(warcraftBlockTexture);
    expect(svg).toContain("linearGradient");
    expect(svg).toContain("feTurbulence");
    expect(svg).toMatch(/stroke='#241503'/i); // dark groove outline
    const t = getTheme("warcraft");
    expect(t.blockTexture).toBe(warcraftBlockTexture);
    expect(svg.length).toBeLessThan(2000);
  });

  it("arrows are visible gold on the near-black canvas", () => {
    const t = getTheme("warcraft");
    expect(lum(t.arrow)).toBeGreaterThan(lum(t.canvasBg) + 0.2);
  });

  it("inputs are dark with pale gold text (chat field look)", () => {
    const t = getTheme("warcraft");
    expect(lum(t.inputBg)).toBeLessThan(0.2);
    expect(lum(t.inputText)).toBeGreaterThan(0.7);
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

/* Issue #203: Warcraft theme — early pass kept a dark canvas; the
 * sixth pass turns the big surfaces into gold plates (see below). */

describe("warcraft theme style (issue #203)", () => {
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

  it("renders the canvas as dark parchment-tinted stone in legacy pass", () => {
    const t = getTheme("warcraft");
    expect(lum(t.canvasBg)).toBeLessThan(0.3);
  });

  it("reads blocks as gold plates with dark ink (sixth pass)", () => {
    const t = getTheme("warcraft");
    expect(lum(t.blockFill)).toBeGreaterThan(0.35);
    expect(lum(t.blockFill)).toBeLessThan(0.75);
    expect(lum(t.blockText)).toBeLessThan(0.4);
    expect(lum(t.blockStroke)).toBeLessThan(0.5);
    expect(lum(t.blockFill)).toBeGreaterThan(lum(t.canvasBg));
  });

  it("keeps panels dark with gold trim and warm gold buttons", () => {
    const t = getTheme("warcraft");
    expect(lum(t.panelBg)).toBeLessThan(0.25);
    expect(parse(t.panelBorder).r).toBeGreaterThan(150);
    expect(parse(t.panelBorder).g).toBeGreaterThan(120);
    expect(parse(t.panelBorder).b).toBeLessThan(80);
    expect(parse(t.buttonBg).r).toBeGreaterThan(parse(t.buttonBg).b + 40);
    expect(lum(t.inputBg)).toBeLessThan(0.2);
    expect(lum(t.inputText)).toBeGreaterThan(0.7);
  });
});

/* Issue #203 second pass: the Warcraft theme layers procedural 2D
 * textures (inline SVG data URIs) over its base colors; every other
 * theme stays flat-colored. */

describe("warcraft theme textures (issue #203)", () => {
  it("provides canvas, panel and button textures", () => {
    const t = getTheme("warcraft");
    for (const token of ["canvasTexture", "panelTexture", "buttonTexture"] as const) {
      expect(t[token], `warcraft.${token}`).toMatch(/^url\("data:image\/svg\+xml,/);
    }
  });

  it("keeps textures subtle (short, low-asset data URIs)", () => {
    const t = getTheme("warcraft");
    expect(t.canvasTexture!.length).toBeLessThan(2000);
    expect(t.panelTexture!.length).toBeLessThan(2000);
    expect(t.buttonTexture!.length).toBeLessThan(2000);
    expect(t.canvasTexture).toContain("feTurbulence");
  });

  it("leaves every other theme flat-colored", () => {
    for (const name of THEME_NAMES) {
      if (name === "warcraft") continue;
      const t = getTheme(name);
      expect(t.canvasTexture, `${name}.canvasTexture`).toBeUndefined();
      expect(t.panelTexture, `${name}.panelTexture`).toBeUndefined();
      expect(t.buttonTexture, `${name}.buttonTexture`).toBeUndefined();
    }
  });
});
