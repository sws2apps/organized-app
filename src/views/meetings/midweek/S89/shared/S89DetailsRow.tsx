import { Text, View } from '@react-pdf/renderer';
import { S89DetailsRowType } from './index.types';
import styles, { ROW_HEIGHT } from './index.styles';
import { applyRTL, isRTL } from '@views/utils/pdf_utils';

const MAX_LINES = 10;

const S89DetailsRow = ({ field, value = '', lang }: S89DetailsRowType) => {
  const rtlStyles = applyRTL(styles, lang);
  const mark = isRTL(lang) ? '\u200f' : '';

  return (
    <View style={rtlStyles.detailsRow}>
      <Text style={[rtlStyles.fieldText, rtlStyles.field]}>
        {`${mark}${field}${mark}`}
      </Text>

      <View style={rtlStyles.fieldValue}>
        {Array.from({ length: MAX_LINES }, (_, index) => (
          <View
            key={index}
            style={[rtlStyles.rule, { top: ROW_HEIGHT * (index + 1) - 2 }]}
          />
        ))}

        <Text style={rtlStyles.fieldText}>{`${mark}${value}${mark}`}</Text>
      </View>
    </View>
  );
};

export default S89DetailsRow;
