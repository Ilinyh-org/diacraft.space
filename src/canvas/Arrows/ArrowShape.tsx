import { Arrow } from 'react-konva';
import type { ArrowData, BlockData } from '../types';
import type { Theme } from '../../theme';
import { getAnchor } from '../utils/blocks';
import { buildArrowPath } from './arrowPath';

type Props = {
  arrow: ArrowData;
  blocks: BlockData[];
  theme: Theme;
  isSelected: boolean;
  isHighlighted?: boolean;
  listening: boolean;
  onClick: (multi: boolean) => void;
};

export function ArrowShape({
  arrow,
  blocks,
  theme,
  isSelected,
  isHighlighted = false,
  listening,
  onClick,
}: Props) {
  const from = blocks.find((b) => b.id === arrow.fromBlockId);
  const to = blocks.find((b) => b.id === arrow.toBlockId);
  if (!from || !to) return null;
  const a = getAnchor(from, arrow.fromSide);
  const b = getAnchor(to, arrow.toSide);
  const pts = buildArrowPath(
    a,
    arrow.fromSide,
    b,
    arrow.toSide,
    arrow.waypoints
  );
  if (pts.length < 4) return null;
  const color = isHighlighted
    ? theme.runHighlight
    : isSelected
      ? theme.arrowSelected
      : theme.arrow;
  // Issue #216: themes may thicken connectors and enlarge the
  // arrowheads; the historic defaults stay 2px / 10px.
  const baseWidth = theme.arrowStrokeWidth ?? 2;
  const pointerSize = theme.arrowPointerSize ?? 10;
  return (
    <Arrow
      points={pts}
      stroke={color}
      fill={color}
      strokeWidth={isHighlighted || isSelected ? baseWidth + 1 : baseWidth}
      pointerLength={pointerSize}
      pointerWidth={pointerSize}
      hitStrokeWidth={20}
      lineJoin="round"
      lineCap="round"
      listening={listening}
      onClick={(e) => {
        e.cancelBubble = true;
        const multi = !!(e.evt && (e.evt.ctrlKey || e.evt.metaKey));
        onClick(multi);
      }}
      onTap={(e) => {
        e.cancelBubble = true;
        onClick(false);
      }}
    />
  );
}
