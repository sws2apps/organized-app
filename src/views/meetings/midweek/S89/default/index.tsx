import { Page, View } from '@react-pdf/renderer';
import { Document } from '@views/components';
import { S89Type } from './index.types';
import { useAppTranslation } from '@hooks/index';
import registerFonts from '@views/registerFonts';
import styles from '../shared/index.styles';
import { applyRTL } from '@views/utils/pdf_utils';
import S89Header from '../shared/S89Header';
import S89DetailsRow from '../shared/S89DetailsRow';
import S89ToBeGiven from '../shared/S89ToBeGiven';
import S89StudentNote from '../shared/S89StudentNote';
import S89Footer from '../shared/S89Footer';

registerFonts();

const TemplateS89 = ({ data, lang }: S89Type) => {
  const { t } = useAppTranslation();
  const rtlStyles = applyRTL(styles, lang);

  return (
    <Document title="S-89" lang={lang}>
      <Page size={[241.2, 319.68]} style={rtlStyles.body}>
        <View style={rtlStyles.content}>
          <View>
            <S89Header lang={lang} />

            <View style={rtlStyles.details}>
              <S89DetailsRow
                lang={lang}
                field={`${t('tr_name', { lng: lang })}:`}
                value={data.student_name}
              />

              {!data.assignment_name && (
                <S89DetailsRow
                  lang={lang}
                  field={`${t('tr_assistant', { lng: lang })}:`}
                  value={data.assistant_name}
                />
              )}

              <S89DetailsRow
                lang={lang}
                field={`${t('tr_date', { lng: lang })}:`}
                value={data.assignment_date}
              />

              {data.assignment_name && (
                <S89DetailsRow
                  lang={lang}
                  field={`${t('tr_assignment', { lng: lang })}:`}
                  value={data.assignment_name}
                />
              )}

              {(!data.assignment_name || data.part_number) && (
                <S89DetailsRow
                  lang={lang}
                  field={t('tr_partNo', { lng: lang })}
                  value={data.part_number}
                />
              )}
            </View>

            <S89ToBeGiven
              lang={lang}
              main_hall={data.main_hall}
              aux_class_1={data.aux_class_1}
              aux_class_2={data.aux_class_2}
            />
          </View>

          {!data.assignment_name && (
            <View style={rtlStyles.bottomSection}>
              <S89StudentNote lang={lang} />
              <S89Footer lang={lang} />
            </View>
          )}
        </View>
      </Page>
    </Document>
  );
};

export default TemplateS89;
