import { describe, expect, it, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Canvas } from '../Canvas';
import { getTheme } from '../../theme';

/* Issue #216: the warcraft canvas becomes a framed parchment field —
 * a pointer-events:none overlay carrying the ornate border-image frame
 * renders UNDER the Konva stage, and the app container switches to the
 * near-black navy surround. Other themes render no overlay at all. */

vi.mock('react-konva', async () => {
  const { forwardRef, useImperativeHandle } = await import('react');
  const makeNode =
    (name: string) =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    forwardRef((props: any, ref: unknown) => {
      useImperativeHandle(ref as { current: unknown }, () => {
        const noop = () => ({ x: 0, y: 0 });
        return {
          x: () => 0,
          y: () => 0,
          scale: noop,
          opacity: () => 1,
          to: (cfg: { onFinish?: () => void }) => cfg?.onFinish?.(),
          scaleX: () => 1,
          scaleY: () => 1,
          position: () => ({ x: 0, y: 0 }),
          width: () => 0,
          height: () => 0,
          getStage: () => null,
          getAbsoluteTransform: () => ({ point: (p: unknown) => p }),
          getAbsolutePosition: () => ({ x: 0, y: 0 }),
          offset: () => ({ x: 0, y: 0 }),
        };
      });
      const { children, ...rest } = props;
      const adapted: Record<string, unknown> = {};
      for (const [key, value] of Object.entries(rest)) {
        if (key.startsWith('on') && typeof value === 'function') {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          adapted[key] = (domEvent: any) => {
            const target = { getStage: () => target, x: () => 0, y: () => 0 };
            const ctx = { evt: domEvent, target, cancelBubble: false };
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (value as any)(ctx);
            if (ctx.cancelBubble) domEvent.stopPropagation();
          };
        }
      }
      return (
        <div data-testid={name} {...adapted}>
          {props.text ?? children}
        </div>
      );
    });
  return {
    Stage: makeNode('stage'),
    Layer: makeNode('layer'),
    Group: makeNode('group'),
    Rect: makeNode('rect'),
    Text: makeNode('text'),
    Line: makeNode('line'),
    Ellipse: makeNode('ellipse'),
    Circle: makeNode('circle'),
    Arrow: makeNode('arrow'),
  };
});

/** jsdom normalizes inline colors to rgb(r, g, b) strings. */
function rgb(hex: string): string {
  const m = hex.match(/^#(..)(..)(..)$/);
  if (!m) throw new Error(`not a hex color: ${hex}`);
  const [r, g, b] = m.slice(1).map((h) => parseInt(h, 16));
  return `rgb(${r}, ${g}, ${b})`;
}

describe('warcraft framed canvas (issue #216)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders the ornate frame overlay under the stage for warcraft', () => {
    localStorage.setItem('block-diagram-theme-v1', 'warcraft');
    const { container } = render(<Canvas />);
    const overlay = screen.getByTestId('canvas-frame-overlay');
    // the overlay must never eat pointer events
    expect(overlay.style.pointerEvents).toBe('none');
    // the ornate frame is the border-image; the field is parchment
    expect(overlay.style.borderImage).toContain('data:image/svg+xml');
    const theme = getTheme('warcraft');
    expect(overlay.style.backgroundColor).toBe(rgb(theme.canvasBg));
    expect(overlay.style.backgroundImage).toContain('data:image/svg+xml');
    // the overlay renders UNDER the Konva stage (DOM order)
    const stage = screen.getByTestId('stage');
    const kids = Array.from(container.firstElementChild!.children);
    expect(kids.indexOf(overlay)).toBeLessThan(kids.indexOf(stage));
    expect(kids.indexOf(overlay)).toBeGreaterThanOrEqual(0);
  });

  it('keeps the near-black navy surround on the app container', () => {
    localStorage.setItem('block-diagram-theme-v1', 'warcraft');
    const { container } = render(<Canvas />);
    const root = container.firstElementChild as HTMLElement;
    const theme = getTheme('warcraft');
    expect(root.style.backgroundColor).toBe(rgb(theme.canvasSurroundBg!));
    expect(root.style.backgroundImage).toBe('');
  });

  it('renders no overlay and keeps canvasBg for other themes', () => {
    render(<Canvas />);
    expect(screen.queryByTestId('canvas-frame-overlay')).toBeNull();
    const root = document.querySelector('div[style]');
    expect(root).toBeTruthy();
    const theme = getTheme('modern-dark');
    expect((root as HTMLElement).style.backgroundColor).toBe(rgb(theme.canvasBg));
  });
});
