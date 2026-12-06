import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { ArrowShape } from '../ArrowShape';
import { getTheme } from '../../../theme';
import type { BlockData, ArrowData } from '../../types';

/* Issue #216: warcraft connectors are thicker dark-brown lines with
 * clearly visible arrowheads; themes without the optional tokens keep
 * the historic 2px stroke and 10px arrowhead. */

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
  return { Arrow: capture('arrow') };
});

const blocks: BlockData[] = [
  { id: 'b1', x: 0, y: 0, width: 120, height: 60, label: 'A', type: 'action' },
  { id: 'b2', x: 0, y: 200, width: 120, height: 60, label: 'B', type: 'action' },
];
const arrow: ArrowData = {
  id: 'a1',
  fromBlockId: 'b1',
  fromSide: 'bottom',
  toBlockId: 'b2',
  toSide: 'top',
  waypoints: [],
};

describe('warcraft connector styling (issue #216)', () => {
  it('uses the theme stroke width and arrowhead size', () => {
    captured.length = 0;
    const theme = getTheme('warcraft');
    render(
      <ArrowShape
        arrow={arrow}
        blocks={blocks}
        theme={theme}
        isSelected={false}
        listening
        onClick={() => {}}
      />,
    );
    const a = captured.find((c) => c.name === 'arrow');
    expect(a).toBeDefined();
    expect(a!.props.strokeWidth).toBe(theme.arrowStrokeWidth);
    expect(a!.props.pointerLength).toBe(theme.arrowPointerSize);
    expect(a!.props.pointerWidth).toBe(theme.arrowPointerSize);
    expect(a!.props.stroke).toBe(theme.arrow);
  });

  it('selected connectors are one step thicker', () => {
    captured.length = 0;
    const theme = getTheme('warcraft');
    render(
      <ArrowShape
        arrow={arrow}
        blocks={blocks}
        theme={theme}
        isSelected
        listening
        onClick={() => {}}
      />,
    );
    const a = captured.find((c) => c.name === 'arrow')!;
    expect(a.props.strokeWidth).toBe(theme.arrowStrokeWidth! + 1);
    expect(a.props.stroke).toBe(theme.arrowSelected);
  });

  it('themes without the tokens keep the historic defaults', () => {
    captured.length = 0;
    const theme = getTheme('modern-dark');
    render(
      <ArrowShape
        arrow={arrow}
        blocks={blocks}
        theme={theme}
        isSelected={false}
        listening
        onClick={() => {}}
      />,
    );
    const a = captured.find((c) => c.name === 'arrow')!;
    expect(a.props.strokeWidth).toBe(2);
    expect(a.props.pointerLength).toBe(10);
    expect(a.props.pointerWidth).toBe(10);
  });
});
