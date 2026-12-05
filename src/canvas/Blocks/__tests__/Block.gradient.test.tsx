import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { Block, } from '../Block';
import { getTheme } from '../../../theme';
import type { Theme } from '../../../theme';
import type { BlockType } from '../Block';

/* Issue #203 sixth pass: the reference screenshot is the classic
 * Warcraft gold-plate UI, so the warcraft theme's flowchart blocks are
 * beveled gold plates — Konva shapes get a vertical light-top/dark-bottom
 * linear gradient (fillLinearGradient*) instead of a flat fill. Themes
 * without gradient stops keep their flat fill. */

const captured = vi.hoisted(
  () => [] as { name: string; props: Record<string, unknown> }[],
);

vi.mock('react-konva', () => {
  const capture =
    (name: string) =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (props: any) => {
      captured.push({ name, props });
      return <div data-testid={name}>{props.children}</div>;
    };
  return {
    Rect: capture('rect'),
    Text: capture('text'),
    Group: capture('group'),
    Line: capture('line'),
    Ellipse: capture('ellipse'),
    Circle: capture('circle'),
  };
});

describe('warcraft block gold gradient (issue #203 sixth pass)', () => {
  it('applies the theme gradient to the action block shape', () => {
    captured.length = 0;
    const theme = getTheme('warcraft');
    render(
      <Block x={0} y={0} width={120} height={60} label="A" type="action" theme={theme} />,
    );
    const rects = captured.filter((c) => c.name === 'rect');
    const shape = rects.find(
      (c) => c.props.fillLinearGradientColorStops !== undefined,
    );
    expect(shape).toBeDefined();
    expect(shape!.props.fillLinearGradientColorStops).toEqual(
      theme.blockGradientStops!.flat(),
    );
    expect(shape!.props.fillLinearGradientStartPoint).toEqual({ x: 0, y: 0 });
    expect(shape!.props.fillLinearGradientEndPoint).toEqual({ x: 0, y: 60 });
    // the flat fill must not be set while the gradient is active
    expect(shape!.props.fill).toBeUndefined();
  });

  it('keeps the flat fill for themes without gradient stops', () => {
    captured.length = 0;
    const theme = getTheme('modern-dark');
    render(
      <Block x={0} y={0} width={120} height={60} label="A" type="action" theme={theme} />,
    );
    const rects = captured.filter((c) => c.name === 'rect');
    expect(rects.length).toBeGreaterThan(0);
    for (const r of rects) {
      expect(r.props.fill).toBe(theme.blockFill);
      expect(r.props.fillLinearGradientColorStops).toBeUndefined();
    }
  });

  it('applies the gradient to every filled shape type', () => {
    const theme = getTheme('warcraft');
    const types: BlockType[] = [
      'condition',
      'io',
      'forloop',
      'function',
      'start',
      'link',
    ];
    for (const type of types) {
      captured.length = 0;
      render(
        <Block x={0} y={0} width={120} height={60} label="A" type={type} theme={theme} />,
      );
      const shapes = captured.filter(
        (c) => c.name !== 'text' && c.name !== 'group',
      );
      const withGradient = shapes.find(
        (c) => c.props.fillLinearGradientColorStops !== undefined,
      );
      expect(withGradient, `shape for type ${type}`).toBeDefined();
      expect(withGradient!.props.fill).toBeUndefined();
    }
  });

  it('themes without a gradient keep flat fills for every shape type', () => {
    const theme = getTheme('heroes3') as Theme;
    const types: BlockType[] = [
      'condition',
      'io',
      'forloop',
      'function',
      'start',
      'link',
    ];
    for (const type of types) {
      captured.length = 0;
      render(
        <Block x={0} y={0} width={120} height={60} label="A" type={type} theme={theme} />,
      );
      const shapes = captured.filter(
        (c) => c.name !== 'text' && c.name !== 'group',
      );
      expect(shapes.length, `shapes for type ${type}`).toBeGreaterThan(0);
      for (const s of shapes) {
        expect(s.props.fillLinearGradientColorStops, `type ${type}`).toBeUndefined();
        // filled shapes keep the flat fill; pure stroke rails (e.g. the
        // function block side rails) carry no fill at all
        if (s.props.fill !== undefined) {
          expect(s.props.fill, `type ${type}`).toBe(theme.blockFill);
        }
      }
    }
  });
});
