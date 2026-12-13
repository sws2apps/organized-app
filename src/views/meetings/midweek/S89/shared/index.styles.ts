import { StyleSheet } from '@react-pdf/renderer';

// the printed S-89 form, in points (85 x 113 mm)
export const S89_WIDTH = 241.2;
export const S89_HEIGHT = 319.68;

export const ROW_HEIGHT = 17;
const FIELD_SIZE = 11;

// sizes stay above the DIN 1450 legibility minimum for a 40 cm reading distance
const styles = StyleSheet.create({
  body: {
    padding: '10px 12px',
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
    marginBottom: '8px',
    lineHeight: 1.1,
    textAlign: 'center',
    fontSize: '11.5px',
    letterSpacing: -0.28,
  },
  details: {
    display: 'flex',
    flexDirection: 'column',
    flexShrink: 0,
    gap: '5px',
  },
  detailsRow: {
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'row',
    gap: '4px',
  },
  field: {
    fontWeight: 800,
    flexShrink: 0,
  },
  fieldText: {
    fontSize: FIELD_SIZE,
    lineHeight: ROW_HEIGHT / FIELD_SIZE,
    textAlign: 'left',
  },
  fieldValue: {
    flex: '1 1 0',
    overflow: 'hidden',
    paddingLeft: '4px',
  },
  rule: {
    position: 'absolute',
    left: 0,
    right: 0,
    borderBottom: '1px dashed black',
  },
  toBeGiven: {
    marginTop: '12px',
    fontSize: '12px',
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
    marginTop: '4px',
    lineHeight: 1.2,
    textAlign: 'left',
  },
  bottomSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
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
