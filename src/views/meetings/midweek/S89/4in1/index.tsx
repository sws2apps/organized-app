import { Page, View } from '@react-pdf/renderer';
import { Document } from '@views/components';
import { S89DataType } from '@definition/schedules';
import { S89Doc4in1Type } from './index.types';
import registerFonts from '@views/registerFonts';
import styles from '../shared/index.styles';
import S89Slip from '../shared/S89Slip';
import CutLines from './CutLines';
import stylesCustom, { SLIP_CONTENT_WIDTH } from './index.styles';
import { applyRTL } from '@views/utils/pdf_utils';

registerFonts();

const SLIPS_PER_PAGE = 4;

const TemplateS89Doc4in1 = ({ s89Data, lang }: S89Doc4in1Type) => {
  const rtlStyles = applyRTL(styles, lang);
  const rtlStylesCustom = applyRTL(stylesCustom, lang);

  const pages: S89DataType[][] = [];

  for (let i = 0; i < s89Data.length; i += SLIPS_PER_PAGE) {
    pages.push(s89Data.slice(i, i + SLIPS_PER_PAGE));
  }

  return (
    <>
      {pages.length > 0 && (
        <Document title="S-89" lang={lang}>
          {pages.map((slips) => (
            <Page
              key={slips[0].id}
              size="A4"
              wrap={false}
              style={[rtlStyles.body, rtlStylesCustom.page]}
            >
              <CutLines />

              {slips.map((data) => (
                <View key={data.id} style={rtlStylesCustom.slip}>
                  <S89Slip data={data} width={SLIP_CONTENT_WIDTH} lang={lang} />
                </View>
              ))}
            </Page>
          ))}
        </Document>
      )}
    </>
  );
};

export default TemplateS89Doc4in1;
