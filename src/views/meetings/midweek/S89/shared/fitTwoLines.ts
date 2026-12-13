import { LANGUAGE_LIST } from '@constants/index';
import { FIELD_GAP, FIELD_SIZE, ROW_WIDTH } from './index.styles';

// the canvas font is close to the PDF font, but not identical
const SAFETY = 0.96;

// words (with the verse after a Bible book), or single characters in scripts without spaces
const WORDS =
  /[\u3040-\u30ff\u3400-\u9fff\uff00-\uffef]|[^\s\u3040-\u30ff\u3400-\u9fff\uff00-\uffef]+(?: \d+:\S+)?|\s+/g;

let context: CanvasRenderingContext2D | null = null;

const measure = (text: string, weight: number, font: string) => {
  context ??= document.createElement('canvas').getContext('2d');

  if (!context) return 0;

  context.font = `${weight} ${FIELD_SIZE}px ${font}, sans-serif`;

  return context.measureText(text).width;
};

type FitOptions = { field: string; text: string; suffix: string; lang: string };

// react-pdf hyphenates words and adds a hyphen before its ellipsis, so the text is split here
const fitTwoLines = ({ field, text, suffix, lang }: FitOptions) => {
  const font =
    LANGUAGE_LIST.find((record) => record.threeLettersCode === lang)?.font ??
    'Inter';

  const width = (value: string) => measure(value, 400, font);
  const secondWidth = ROW_WIDTH * SAFETY;
  const firstWidth =
    (ROW_WIDTH - FIELD_GAP) * SAFETY - measure(field, 800, font) * 1.04;

  const split = (value: string) => {
    let first = '';

    for (const word of value.match(WORDS) ?? []) {
      if (width((first + word).trimEnd()) > firstWidth) break;
      first += word;
    }

    return [first.trim(), value.slice(first.length).trim()];
  };

  const characters = [...text];
  let lines = split(text + suffix);

  while (characters.length > 0 && width(lines[1]) > secondWidth) {
    characters.pop();
    lines = split(`${characters.join('').trimEnd()}…${suffix}`);
  }

  return lines;
};

export default fitTwoLines;
