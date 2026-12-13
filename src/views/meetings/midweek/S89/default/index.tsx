import { Page } from '@react-pdf/renderer';
import { Document } from '@views/components';
import { S89Type } from './index.types';
import registerFonts from '@views/registerFonts';
import styles from '../shared/index.styles';
import { applyRTL } from '@views/utils/pdf_utils';
import S89Slip from '../shared/S89Slip';

registerFonts();

const PAGE_SIZE: [number, number] = [241.2, 319.68];
const CONTENT_WIDTH = PAGE_SIZE[0] - 24;

const TemplateS89 = ({ data, lang }: S89Type) => {
  const rtlStyles = applyRTL(styles, lang);

  return (
    <Document title="S-89" lang={lang}>
      <Page size={PAGE_SIZE} style={rtlStyles.body}>
        <S89Slip data={data} width={CONTENT_WIDTH} lang={lang} />
      </Page>
    </Document>
  );
};

export default TemplateS89;
