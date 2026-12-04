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

/* Issue #203: Warcraft theme follows the reference screenshot —
 * light parchment canvas with dark-ink blocks, dark ornate panels,
 * red-brown buttons with gold borders and light gold text. */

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

  it("renders the canvas as light parchment, not dark", () => {
    const t = getTheme("warcraft");
    expect(lum(t.canvasBg)).toBeGreaterThan(0.6);
    expect(lum(t.gridLine)).toBeGreaterThan(0.5);
  });

  it("reads blocks as dark ink on parchment", () => {
    const t = getTheme("warcraft");
    expect(lum(t.blockFill)).toBeGreaterThan(0.6);
    expect(lum(t.blockText)).toBeLessThan(0.4);
    expect(lum(t.blockStroke)).toBeLessThan(0.5);
    expect(lum(t.blockFill)).toBeGreaterThan(lum(t.canvasBg));
  });

  it("keeps panels dark with gold trim and warm buttons", () => {
    const t = getTheme("warcraft");
    expect(lum(t.panelBg)).toBeLessThan(0.25);
    expect(parse(t.panelBorder).r).toBeGreaterThan(150);
    expect(parse(t.panelBorder).g).toBeGreaterThan(120);
    expect(parse(t.panelBorder).b).toBeLessThan(80);
    expect(parse(t.buttonBg).r).toBeGreaterThan(parse(t.buttonBg).b + 40);
    expect(lum(t.buttonText)).toBeGreaterThan(0.7);
    expect(lum(t.inputBg)).toBeGreaterThan(0.6);
    expect(lum(t.inputText)).toBeLessThan(0.4);
  });
});
