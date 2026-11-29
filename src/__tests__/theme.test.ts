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
