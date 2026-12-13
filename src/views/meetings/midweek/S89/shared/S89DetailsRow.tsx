import { Text, View } from '@react-pdf/renderer';
import { S89DetailsRowType } from './index.types';
import styles from './index.styles';
import clipText from './clipText';
import { applyRTL, isRTL } from '@views/utils/pdf_utils';

const S89DetailsRow = ({
  field = '',
  value = '',
  clipWidth,
  lang,
}: S89DetailsRowType & { lang: string }) => {
  const rtlStyles = applyRTL(styles, lang);
  const rtl = isRTL(lang);

  return (
    <View
      style={{
        ...rtlStyles.detailsRow,
        alignItems: value ? 'flex-start' : 'flex-end',
      }}
    >
      <Text style={rtlStyles.field}>
        {rtl && '\u200f'}
        {field}
        {rtl && '\u200f'}
      </Text>
      <View
        style={{ ...rtlStyles.fieldValue, textAlign: rtl ? 'right' : 'left' }}
      >
        <Text style={rtlStyles.fieldValueText}>
          {rtl && '\u200f'}
          {clipWidth ? clipText(value, field, clipWidth) : value}
          {rtl && '\u200f'}
        </Text>
      </View>
    </View>
  );
};

export default S89DetailsRow;
