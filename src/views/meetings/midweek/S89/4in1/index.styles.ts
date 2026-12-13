import { StyleSheet } from '@react-pdf/renderer';
import { S89_HEIGHT, S89_WIDTH } from '../shared/index.styles';

const A4_WIDTH = 595.28;
const A4_HEIGHT = 841.89;

// four slips in their original size, edge to edge in the middle of the page
export const MARGIN_X = (A4_WIDTH - S89_WIDTH * 2) / 2;
export const MARGIN_Y = (A4_HEIGHT - S89_HEIGHT * 2) / 2;

const SLIP_PADDING = 12;

export const SLIP_CONTENT_WIDTH = S89_WIDTH - SLIP_PADDING * 2;

const stylesCustom = StyleSheet.create({
  page: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'flex-start',
    paddingTop: MARGIN_Y,
    paddingLeft: MARGIN_X,
  },
  slip: {
    width: S89_WIDTH,
    height: S89_HEIGHT,
    padding: `10px ${SLIP_PADDING}px`,
  },
});

export default stylesCustom;
