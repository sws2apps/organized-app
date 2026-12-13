import styles from './index.styles';

// the canvas measures with a close, not identical, font
const SAFETY = 0.96;

let context: CanvasRenderingContext2D | null = null;

const measure = (text: string, weight: number) => {
  context ??= document.createElement('canvas').getContext('2d');

  if (!context) return 0;

  context.font = `${weight} ${styles.field.fontSize} Inter, sans-serif`;

  return context.measureText(text).width;
};

/**
 * react-pdf only clips between syllables and adds a hyphen before the ellipsis,
 * so the text is fitted to the rest of its row here.
 */
const clipText = (text: string, field: string, rowWidth: number) => {
  const fieldSpace = measure(field, 800) + 9;
  const maxWidth = (rowWidth - fieldSpace) * SAFETY;

  if (measure(text, 400) <= maxWidth) return text;

  const characters = [...text];
  let clipped = text;

  while (characters.length > 0 && measure(clipped, 400) > maxWidth) {
    characters.pop();
    clipped = `${characters.join('').trimEnd()}…`;
  }

  return clipped;
};

export default clipText;
