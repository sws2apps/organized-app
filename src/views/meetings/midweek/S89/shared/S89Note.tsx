import { Text as PdfText, View } from '@react-pdf/renderer';
import { S89NoteProps } from './index.types';
import styles from './index.styles';
import { applyRTL, isRTL } from '@views/utils/pdf_utils';

const RICH_TEXT_REGEX = /((?:<b>.*?<\/b>)|(?:<i>.*?<\/i>))/g;

const RTL_TEXT_REGEX = /[\u0590-\u08ff]/;

const S89Note = ({ text: note, lang }: S89NoteProps) => {
  // not yet translated notes are still English
  const rtl = isRTL(lang) && RTL_TEXT_REGEX.test(note);

  // the Hebrew font has no italics, and splitting there breaks the lines wrongly
  const text = rtl ? note.replaceAll(/<\/?i>/g, '') : note;

  const parts = text.split(RICH_TEXT_REGEX).filter(Boolean);
  const rtlStyles = applyRTL(styles, lang);

  return (
    <View style={rtlStyles.note}>
      <PdfText>
        {parts.map((part, index) => {
          let content = part;
          let style = {};

          if (part.startsWith('<b>')) {
            content = part.replaceAll(/<\/?b>/g, '');
            style = { fontWeight: 700 };
          } else if (part.startsWith('<i>')) {
            content = part.replaceAll(/<\/?i>/g, '');
            style = { fontStyle: 'italic' };
          }

          return (
            <PdfText
              key={`${index}-${part}`}
              style={rtl ? { ...style, direction: 'rtl' } : style}
            >
              {content}
            </PdfText>
          );
        })}
      </PdfText>
    </View>
  );
};

export default S89Note;
