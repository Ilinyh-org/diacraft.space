import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { Block } from '../Block';
import { getTheme } from '../../../theme';
import type { BlockType } from '../Block';

/* Issue #216: warcraft nodes get per-type materials — parchment bevel
 * gradients with a soft drop shadow, a bronze decorative inner border
 * on rectangular nodes, a warmer gold surface for start/link ovals and
 * a darker outline on condition diamonds. Themes without the optional
 * tokens render exactly as before. */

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

describe('warcraft node materials (issue #216)', () => {
  it('action rects get the parchment gradient and a soft drop shadow', () => {
    captured.length = 0;
    const theme = getTheme('warcraft');
    render(
      <Block x={0} y={0} width={120} height={60} label="A" type="action" theme={theme} />,
    );
    const main = captured.find(
      (c) => c.name === 'rect' && c.props.fillLinearGradientColorStops !== undefined,
    );
    expect(main).toBeDefined();
    expect(main!.props.shadowColor).toBe(theme.blockShadowColor);
    expect(main!.props.shadowBlur).toBe(theme.blockShadowBlur);
    expect(main!.props.shadowOffset).toEqual({ x: 2, y: 3 });
  });

  it('action rects draw the bronze decorative inner border', () => {
    captured.length = 0;
    const theme = getTheme('warcraft');
    render(
      <Block x={0} y={0} width={120} height={60} label="A" type="action" theme={theme} />,
    );
    const inner = captured.find(
      (c) => c.name === 'rect' && c.props.stroke === theme.blockInnerBorder,
    );
    expect(inner).toBeDefined();
    expect(inner!.props.fill).toBe('none');
    expect(inner!.props.width).toBe(120 - 10);
    expect(inner!.props.height).toBe(60 - 10);
  });

  it('start/link ovals use the warmer gold gradient, not the block stops', () => {
    const theme = getTheme('warcraft');
    for (const type of ['start', 'link'] as BlockType[]) {
      captured.length = 0;
      render(
        <Block x={0} y={0} width={120} height={60} label="S" type={type} theme={theme} />,
      );
      const shape = captured
        .filter((c) => c.name !== 'text' && c.name !== 'group')
        .find((c) => c.props.fillLinearGradientColorStops !== undefined);
      expect(shape, `shape for ${type}`).toBeDefined();
      expect(shape!.props.fillLinearGradientColorStops).toEqual(
        theme.startGradientStops!.flat(),
      );
    }
  });

  it('condition diamonds keep the darker outline while unselected', () => {
    captured.length = 0;
    const theme = getTheme('warcraft');
    render(
      <Block x={0} y={0} width={120} height={60} label="C" type="condition" theme={theme} />,
    );
    const diamond = captured.find((c) => c.name === 'line' && c.props.closed === true);
    expect(diamond).toBeDefined();
    expect(diamond!.props.stroke).toBe(theme.conditionStroke);
  });

  it('selection and run highlight still win over the condition stroke', () => {
    for (const flag of [{ selected: true }, { highlighted: true }]) {
      captured.length = 0;
      const theme = getTheme('warcraft');
      render(
        <Block
          x={0}
          y={0}
          width={120}
          height={60}
          label="C"
          type="condition"
          theme={theme}
          {...flag}
        />,
      );
      const diamond = captured.find((c) => c.name === 'line' && c.props.closed === true);
      const expected = flag.highlighted ? theme.runHighlight : theme.selection;
      expect(diamond!.props.stroke).toBe(expected);
    }
  });

  it('io parallelograms get gradient and shadow but no inner border', () => {
    captured.length = 0;
    const theme = getTheme('warcraft');
    render(
      <Block x={0} y={0} width={120} height={60} label="IO" type="io" theme={theme} />,
    );
    const shape = captured.find((c) => c.name === 'line' && c.props.closed === true);
    expect(shape).toBeDefined();
    expect(shape!.props.fillLinearGradientColorStops).toBeDefined();
    expect(shape!.props.shadowColor).toBe(theme.blockShadowColor);
    expect(
      captured.some((c) => c.props.stroke === theme.blockInnerBorder),
    ).toBe(false);
  });

  it('themes without the tokens keep flat, unshadowed shapes', () => {
    captured.length = 0;
    const theme = getTheme('modern-dark');
    render(
      <Block x={0} y={0} width={120} height={60} label="A" type="action" theme={theme} />,
    );
    for (const r of captured.filter((c) => c.name === 'rect')) {
      expect(r.props.shadowColor).toBeUndefined();
      if (r.props.fill !== undefined) {
        expect(r.props.fill).toBe(theme.blockFill);
      }
    }
  });
});
