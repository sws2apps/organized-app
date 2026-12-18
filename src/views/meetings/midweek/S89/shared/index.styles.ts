import { StyleSheet } from '@react-pdf/renderer';

// the printed S-89 form, in points (85 x 113 mm)
export const S89_WIDTH = 241.2;
export const S89_HEIGHT = 319.68;

const PADDING_X = 12;

export const ROW_WIDTH = S89_WIDTH - PADDING_X * 2;
export const FIELD_SIZE = 10;
export const FIELD_GAP = 8;
const ROW_GAP = 5;
const FIELD_LINE_HEIGHT = 1.3;

// sizes stay above the DIN 1450 legibility minimum for a 40 cm reading distance
const styles = StyleSheet.create({
  body: {
    padding: `10px ${PADDING_X}px`,
    fontSize: '10px',
    color: 'black',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    height: '100%',
  },
  header: {
    fontWeight: 800,
    marginBottom: '6px',
    lineHeight: 1.1,
    textAlign: 'center',
    fontSize: '11.5px',
    letterSpacing: -0.28,
  },
  details: {
    display: 'flex',
    flexDirection: 'column',
    flexShrink: 0,
    gap: ROW_GAP,
  },
  detailsRow: {
    display: 'flex',
    flexDirection: 'row',
    gap: FIELD_GAP / 2,
  },
  field: {
    fontSize: FIELD_SIZE,
    fontWeight: 800,
    lineHeight: FIELD_LINE_HEIGHT,
    flexShrink: 0,
  },
  fieldValue: {
    flex: '1 1 0',
    // one line plus its padding and border, so empty rows are as tall as filled ones
    minHeight: FIELD_SIZE * FIELD_LINE_HEIGHT + 2,
    paddingBottom: 1,
    fontSize: FIELD_SIZE,
    lineHeight: FIELD_LINE_HEIGHT,
    textAlign: 'left',
    borderBottom: '1px dashed black',
  },
  row: {
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: ROW_GAP,
  },
  firstLine: {
    paddingLeft: FIELD_GAP / 2,
  },
  toBeGiven: {
    marginTop: '11px',
    fontSize: FIELD_SIZE,
    fontWeight: 800,
    textAlign: 'left',
  },
  classes: {
    marginTop: '2px',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  classItem: {
    display: 'flex',
    flexDirection: 'row',
    gap: '4px',
    alignItems: 'center',
    marginLeft: '10px',
  },
  classLabel: {
    fontSize: '10px',
    fontWeight: 'normal',
  },
  note: {
    fontSize: '8px',
    marginTop: '2px',
    lineHeight: 1.2,
    textAlign: 'left',
  },
  bottomSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    marginTop: 'auto',
  },
  footer: {
    fontSize: '7px',
    display: 'flex',
    flexDirection: 'row',
    gap: '10px',
    fontWeight: 400,
  },
});

export default styles;
