import { View } from '@react-pdf/renderer';
import { useAppTranslation } from '@hooks/index';
import { applyRTL } from '@views/utils/pdf_utils';
import { S89SlipType } from './index.types';
import styles from './index.styles';
import S89DetailsRow from './S89DetailsRow';
import S89Footer from './S89Footer';
import S89Header from './S89Header';
import S89Note from './S89Note';
import S89ToBeGiven from './S89ToBeGiven';

const S89Slip = ({ data, lang }: S89SlipType) => {
  const { t } = useAppTranslation();
  const rtlStyles = applyRTL(styles, lang);

  // some translations already end with a colon
  const label = (key: string) => {
    const text = t(key, { lng: lang }).trim();

    return /[:：]$/.test(text) ? `${text.slice(0, -1).trim()}:` : `${text}:`;
  };

  const part = [data.part_number, data.part_title].filter(Boolean).join('. ');

  return (
    <View style={rtlStyles.content}>
      <View style={{ flexShrink: 0 }}>
        <S89Header lang={lang} />

        <View style={rtlStyles.details}>
          <S89DetailsRow
            lang={lang}
            field={label('tr_name')}
            value={data.student_name}
          />

          {data.is_student && (
            <S89DetailsRow
              lang={lang}
              field={label('tr_assistant')}
              value={data.assistant_name}
            />
          )}

          <S89DetailsRow
            lang={lang}
            field={label('tr_date')}
            value={data.assignment_date}
          />

          <S89DetailsRow
            lang={lang}
            field={
              data.part_number
                ? t('tr_partNo', { lng: lang })
                : label('tr_assignment')
            }
            value={part || data.assignment_name}
            suffix={
              part && data.assignment_name && ` – ${data.assignment_name}`
            }
          />
        </View>

        <S89ToBeGiven
          lang={lang}
          main_hall={data.main_hall}
          aux_class_1={data.aux_class_1}
          aux_class_2={data.aux_class_2}
        />
      </View>

      <View style={rtlStyles.bottomSection}>
        <S89Note
          lang={lang}
          text={
            data.is_student
              ? t('tr_s89DescFooter', { lng: lang })
              : t('tr_s89Note', { lng: lang })
          }
        />

        {data.is_student && <S89Footer lang={lang} />}
      </View>
    </View>
  );
};

export default S89Slip;
