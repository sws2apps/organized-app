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

const getFont = (lang: string) =>
  LANGUAGE_LIST.find((record) => record.threeLettersCode === lang)?.font ??
  'Inter';

// measuring before the fonts are loaded would use another font's widths
export const loadFitFonts = async (lang: string) => {
  const font = getFont(lang);

  await Promise.allSettled(
    [400, 800].map((weight) =>
      document.fonts.load(`${weight} ${FIELD_SIZE}px ${font}`)
    )
  );
};

type FitOptions = { field: string; text: string; suffix: string; lang: string };

// react-pdf hyphenates words and adds a hyphen before its ellipsis, so the text is split here
const fitTwoLines = ({ field, text, suffix, lang }: FitOptions) => {
  const font = getFont(lang);

  const width = (value: string) => measure(value, 400, font);
  const secondWidth = ROW_WIDTH * SAFETY;
  const firstWidth =
    (ROW_WIDTH - FIELD_GAP) * SAFETY - measure(field, 800, font) * 1.04;

  const fillFirstLine = (pieces: string[]) => {
    let first = '';

    for (const piece of pieces) {
      if (width((first + piece).trimEnd()) > firstWidth) break;
      first += piece;
    }

    return first;
  };

  const split = (value: string) => {
    let first = fillFirstLine(value.match(WORDS) ?? []);

    // a single word too long for both lines is broken to use the first one too
    if (!first && width(value) > secondWidth) first = fillFirstLine([...value]);

    return [first.trim(), value.slice(first.length).trim()];
  };

  const lines = split(text + suffix);

  if (width(lines[1]) <= secondWidth) return lines;

  const characters = [...text];

  const clip = (length: number) =>
    split(`${characters.slice(0, length).join('').trimEnd()}…${suffix}`);

  // the longest start of the text that still fits
  let fits = 0;
  let tooLong = characters.length;

  while (tooLong - fits > 1) {
    const middle = Math.floor((fits + tooLong) / 2);

    if (width(clip(middle)[1]) <= secondWidth) fits = middle;
    else tooLong = middle;
  }

  return clip(fits);
};

export default fitTwoLines;
