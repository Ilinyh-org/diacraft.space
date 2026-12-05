import { describe, expect, it, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GamePanel } from '../GamePanel';
import { getTheme } from '../../theme';
import type { BlockData, ArrowData } from '../../canvas/types';

/* Issue #203 sixth pass: the reference screenshot shows stacked gold
 * plates with dark grooves, so the warcraft game-board cells (the big
 * DOM surface of the theme) must render the theme's gold plate texture
 * as their background image — flat-colored walls/goals/doors are left
 * untouched, and themes without a block texture stay flat. */

beforeEach(() => {
  window.localStorage.clear();
});

let nextId = 0;

function makeFlowchart(): { blocks: BlockData[]; arrows: ArrowData[] } {
  nextId += 1;
  const start: BlockData = {
    id: `b${nextId}`,
    x: 0,
    y: 0,
    width: 120,
    height: 60,
    label: 'Start',
    type: 'start',
  };
  nextId += 1;
  const action: BlockData = {
    id: `b${nextId}`,
    x: 0,
    y: 100,
    width: 120,
    height: 60,
    label: 'Action',
    type: 'action',
  };
  nextId += 1;
  const arrow: ArrowData = {
    id: `a${nextId}`,
    fromBlockId: start.id,
    fromSide: 'bottom',
    toBlockId: action.id,
    toSide: 'top',
    waypoints: [],
  };
  return { blocks: [start, action], arrows: [arrow] };
}

function boardCells(): HTMLElement[] {
  const robot = screen.getByTestId('game-robot');
  const grid = robot.parentElement as HTMLElement;
  return Array.from(grid.children).filter(
    (c) => c !== robot,
  ) as HTMLElement[];
}

/** jsdom normalizes inline colors to `rgb(r, g, b)` strings. */
function rgb(hex: string): string {
  const m = hex.match(/^#(..)(..)(..)$/);
  if (!m) throw new Error(`not a hex color: ${hex}`);
  const [r, g, b] = m.slice(1).map((h) => parseInt(h, 16));
  return `rgb(${r}, ${g}, ${b})`;
}

describe('warcraft game board gold plate cells (issue #203 sixth pass)', () => {
  it('renders the gold plate texture on plain board cells', () => {
    const theme = getTheme('warcraft');
    const { blocks, arrows } = makeFlowchart();
    render(<GamePanel language="en" theme={theme} blocks={blocks} arrows={arrows} />);
    // Issue #107 rework: close the levels menu to see the level content.
    fireEvent.click(screen.getByRole('button', { name: 'Levels' }));
    const cells = boardCells();
    expect(cells.length).toBeGreaterThan(0);
    const textured = cells.filter((c) =>
      c.style.backgroundImage.includes('data:image/svg+xml'),
    );
    expect(textured.length).toBeGreaterThan(0);
    // every textured cell is one of the gold plate surfaces
    // (plain blockFill or the sign/box buttonBg plates)
    for (const c of textured) {
      const bg = c.style.backgroundColor;
      const isPlateSurface =
        bg === rgb(theme.blockFill) || bg === rgb(theme.buttonBg);
      expect(isPlateSurface).toBe(true);
    }
  });

  it('leaves flat-colored goal cells untextured', () => {
    const theme = getTheme('warcraft');
    const { blocks, arrows } = makeFlowchart();
    render(<GamePanel language="en" theme={theme} blocks={blocks} arrows={arrows} />);
    fireEvent.click(screen.getByRole('button', { name: 'Levels' }));
    const cells = boardCells();
    const flat = cells.filter(
      (c) => !c.style.backgroundImage.includes('data:image/svg+xml'),
    );
    // the goal cell exists on level 1 and must stay flat green
    expect(flat.length).toBeGreaterThan(0);
    for (const c of flat) {
      const bg = c.style.backgroundColor;
      expect(
        bg === rgb(theme.blockStroke) ||
          bg === rgb(theme.runHighlight) ||
          bg === rgb(theme.selection),
      ).toBe(true);
    }
  });

  it('keeps flat cells for themes without a block texture', () => {
    const theme = getTheme('modern-dark');
    const { blocks, arrows } = makeFlowchart();
    render(<GamePanel language="en" theme={theme} blocks={blocks} arrows={arrows} />);
    fireEvent.click(screen.getByRole('button', { name: 'Levels' }));
    for (const c of boardCells()) {
      expect(c.style.backgroundImage).toBe('');
    }
  });
});
