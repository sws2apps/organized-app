import { Text, View } from '@react-pdf/renderer';
import { S89DetailsRowType } from './index.types';
import styles from './index.styles';
import fitTwoLines from './fitTwoLines';
import { applyRTL, isRTL } from '@views/utils/pdf_utils';

const S89DetailsRow = ({
  field,
  value = '',
  suffix = '',
  lang,
}: S89DetailsRowType) => {
  const rtlStyles = applyRTL(styles, lang);
  const mark = isRTL(lang) ? '\u200f' : '';

  const [first, second] = fitTwoLines({ field, text: value, suffix, lang });

  return (
    <View style={rtlStyles.row}>
      <View style={rtlStyles.detailsRow}>
        <Text style={rtlStyles.field}>{`${mark}${field}${mark}`}</Text>
        <Text style={[rtlStyles.fieldValue, rtlStyles.firstLine]}>
          {`${mark}${first}${mark}`}
        </Text>
      </View>

      {second && (
        <View style={rtlStyles.detailsRow}>
          <Text style={rtlStyles.fieldValue}>{`${mark}${second}${mark}`}</Text>
        </View>
      )}
    </View>
  );
};

export default S89DetailsRow;
