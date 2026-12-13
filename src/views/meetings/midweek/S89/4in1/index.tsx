import { Fragment } from 'react';
import { Page, View } from '@react-pdf/renderer';
import { Document } from '@views/components';
import { S89DataType } from '@definition/schedules';
import { S89Doc4in1Type } from './index.types';
import { useAppTranslation } from '@hooks/index';
import registerFonts from '@views/registerFonts';
import styles from '../shared/index.styles';
import S89Header from '../shared/S89Header';
import S89DetailsRow from '../shared/S89DetailsRow';
import S89ToBeGiven from '../shared/S89ToBeGiven';
import S89StudentNote from '../shared/S89StudentNote';
import S89Footer from '../shared/S89Footer';
import stylesCustom from './index.styles';
import { applyRTL } from '@views/utils/pdf_utils';

registerFonts();

const TemplateS89Doc4in1 = ({ s89Data, lang }: S89Doc4in1Type) => {
  const { t } = useAppTranslation();
  const rtlStyles = applyRTL(styles, lang);
  const rtlStylesCustom = applyRTL(stylesCustom, lang);

  const formatData = () => {
    const data: S89DataType[][] = [];

    for (let i = 0; i < s89Data.length; i += 4) {
      data.push(s89Data.slice(i, i + 4));
    }
    return data;
  };

  return (
    <>
      {s89Data.length > 0 && (
        <Document title="S-89" lang={lang}>
          <Page size="A4" style={[rtlStyles.body, rtlStylesCustom.page]}>
            {formatData().map((groupedData, groupedIndex) => {
              return (
                <Fragment key={groupedData.map((d) => d.id).join('-')}>
                  {groupedData.map((data, index) => (
                    <View
                      key={data.id}
                      style={{ ...rtlStyles.content, ...rtlStylesCustom.content }}
                      break={groupedIndex > 0 && index === 0}
                    >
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
                            align="center"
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
                              align="center"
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
                  ))}
                </Fragment>
              );
            })}
          </Page>
        </Document>
      )}
    </>
  );
};

export default TemplateS89Doc4in1;
