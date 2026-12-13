import { Line, Path, Svg, View } from '@react-pdf/renderer';
import { S89_HEIGHT, S89_WIDTH } from '../shared/index.styles';
import { MARGIN_X, MARGIN_Y } from './index.styles';

const PAGE_WIDTH = MARGIN_X * 2 + S89_WIDTH * 2;
const PAGE_HEIGHT = MARGIN_Y * 2 + S89_HEIGHT * 2;
const OVERHANG = 16;
const ICON_SIZE = 12;

const ICON_PATH =
  'M9.64 7.64c.23-.5.36-1.05.36-1.64 0-2.21-1.79-4-4-4S2 3.79 2 6s1.79 4 4 4c.59 0 1.14-.13 1.64-.36L10 12l-2.36 2.36C7.14 14.13 6.59 14 6 14c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4c0-.59-.13-1.14-.36-1.64L12 14l7 7h3v-1L9.64 7.64zM6 8c-1.1 0-2-.89-2-2s.9-2 2-2 2 .89 2 2-.9 2-2 2zm0 12c-1.1 0-2-.89-2-2s.9-2 2-2 2 .89 2 2-.9 2-2 2zm6-7.5c-.28 0-.5-.22-.5-.5s.22-.5.5-.5.5.22.5.5-.22.5-.5.5zM19 3l-6 6 2 2 7-7V3z';

const line = {
  stroke: '#B5B5B5',
  strokeWidth: 0.75,
  strokeDasharray: '6 4',
} as const;

// the lines run past the slips, so the cuts stay easy to follow
const CutLines = () => {
  const scale = ICON_SIZE / 24;
  const left = MARGIN_X - OVERHANG;
  const top = MARGIN_Y - OVERHANG;

  const columns = [0, 1, 2].map((index) => MARGIN_X + S89_WIDTH * index);
  const rows = [0, 1, 2].map((index) => MARGIN_Y + S89_HEIGHT * index);

  return (
    <View fixed style={{ position: 'absolute', top: 0, left: 0 }}>
      <Svg width={PAGE_WIDTH} height={PAGE_HEIGHT}>
        {rows.map((y) => (
          <Line
            key={y}
            x1={left}
            y1={y}
            x2={PAGE_WIDTH - left}
            y2={y}
            {...line}
          />
        ))}
        {columns.map((x) => (
          <Line
            key={x}
            x1={x}
            y1={top}
            x2={x}
            y2={PAGE_HEIGHT - top}
            {...line}
          />
        ))}
        {rows.map((y) => (
          <Path
            key={y}
            d={ICON_PATH}
            fill={line.stroke}
            transform={`translate(${left - ICON_SIZE - 4}, ${y - ICON_SIZE / 2}) scale(${scale})`}
          />
        ))}
        {columns.map((x) => (
          <Path
            key={x}
            d={ICON_PATH}
            fill={line.stroke}
            transform={`translate(${x + ICON_SIZE / 2}, ${top - ICON_SIZE - 4}) rotate(90) scale(${scale})`}
          />
        ))}
      </Svg>
    </View>
  );
};

export default CutLines;
