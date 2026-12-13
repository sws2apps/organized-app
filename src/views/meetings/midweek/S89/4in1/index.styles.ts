import { StyleSheet } from '@react-pdf/renderer';

export const PAGE_WIDTH = 595.28;
export const PAGE_HEIGHT = 841.89;

const SLIP_PADDING = 22;

export const SLIP_CONTENT_WIDTH = PAGE_WIDTH / 2 - SLIP_PADDING * 2;

const stylesCustom = StyleSheet.create({
  page: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'flex-start',
    padding: 0,
  },
  cutLines: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  slip: {
    width: PAGE_WIDTH / 2,
    height: PAGE_HEIGHT / 2,
    padding: `32px ${SLIP_PADDING}px`,
  },
});

export default stylesCustom;
