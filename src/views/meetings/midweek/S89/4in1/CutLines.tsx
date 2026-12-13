import { Line, Path, Svg, View } from '@react-pdf/renderer';
import stylesCustom, { PAGE_HEIGHT, PAGE_WIDTH } from './index.styles';

const EDGE = 14;
const ICON_SIZE = 12;

const ICON_PATH =
  'M9.64 7.64c.23-.5.36-1.05.36-1.64 0-2.21-1.79-4-4-4S2 3.79 2 6s1.79 4 4 4c.59 0 1.14-.13 1.64-.36L10 12l-2.36 2.36C7.14 14.13 6.59 14 6 14c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4c0-.59-.13-1.14-.36-1.64L12 14l7 7h3v-1L9.64 7.64zM6 8c-1.1 0-2-.89-2-2s.9-2 2-2 2 .89 2 2-.9 2-2 2zm0 12c-1.1 0-2-.89-2-2s.9-2 2-2 2 .89 2 2-.9 2-2 2zm6-7.5c-.28 0-.5-.22-.5-.5s.22-.5.5-.5.5.22.5.5-.22.5-.5.5zM19 3l-6 6 2 2 7-7V3z';

const line = {
  stroke: '#B5B5B5',
  strokeWidth: 0.75,
  strokeDasharray: '6 4',
} as const;

// two straight cuts separate the four slips
const CutLines = () => {
  const centerX = PAGE_WIDTH / 2;
  const centerY = PAGE_HEIGHT / 2;
  const scale = ICON_SIZE / 24;
  const lineStart = EDGE + ICON_SIZE + 4;

  return (
    <View fixed style={stylesCustom.cutLines}>
      <Svg width={PAGE_WIDTH} height={PAGE_HEIGHT}>
        <Line
          x1={lineStart}
          y1={centerY}
          x2={PAGE_WIDTH - EDGE}
          y2={centerY}
          {...line}
        />
        <Line
          x1={centerX}
          y1={lineStart}
          x2={centerX}
          y2={PAGE_HEIGHT - EDGE}
          {...line}
        />
        <Path
          d={ICON_PATH}
          fill={line.stroke}
          transform={`translate(${EDGE}, ${centerY - ICON_SIZE / 2}) scale(${scale})`}
        />
        <Path
          d={ICON_PATH}
          fill={line.stroke}
          transform={`translate(${centerX + ICON_SIZE / 2}, ${EDGE}) rotate(90) scale(${scale})`}
        />
      </Svg>
    </View>
  );
};

export default CutLines;
