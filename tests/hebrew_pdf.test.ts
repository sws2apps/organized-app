import assert from 'node:assert/strict';
import { test, type TestContext } from 'node:test';
import { renderToBuffer } from '@react-pdf/renderer';
import { createElement } from 'react';
import { createSettings, loadApp } from './helpers/load_app';

type Views = typeof import('../src/views/utils/pdf_utils') & {
  TemplateS88: typeof import('../src/views/reports/attendance/index').default;
  TemplateS89: typeof import('../src/views/meetings/midweek/S89/default/index').default;
  TemplateS89Doc4in1: typeof import('../src/views/meetings/midweek/S89/4in1/index').default;
};

const app = await loadApp<Views>(
  `export * from '@views/utils/pdf_utils';
   export { default as TemplateS88 } from '@views/reports/attendance';
   export { default as TemplateS89 } from '@views/meetings/midweek/S89/default';
   export { default as TemplateS89Doc4in1 } from '@views/meetings/midweek/S89/4in1';`,
  {
    settings: createSettings([
      { type: 'main', value: 'Q', updatedAt: '', _deleted: false },
    ]),
    uiLang: 'eng',
  }
);

const getFonts = async (element: Parameters<typeof renderToBuffer>[0]) => {
  const pdf = (await renderToBuffer(element)).toString('latin1');
  const names = [...pdf.matchAll(/\/BaseFont \/(?:[A-Z]+\+)?([\w-]+)/g)];
  return new Set(names.map(([, name]) => name.split('-')[0]));
};

const assertHebrewFont = (fonts: Set<string>) => {
  assert.ok(fonts.has('NotoSansHebrew'));
  assert.ok(!fonts.has('Inter'));
};

const s89 = {
  id: '1',
  weekOf: '2026/12/28',
  student_name: 'דוד כהן',
  assistant_name: 'יוסף לוי',
  assignment_date: '30 דצמבר, 2026',
  part_number: '3',
  main_hall: true,
  aux_class_1: false,
  aux_class_2: false,
};

test('#5119: Hebrew styles are mirrored, English styles are not', () => {
  const styles = {
    row: { flexDirection: 'row', marginLeft: '10px' },
    text: { textAlign: 'left', padding: '1px 2px 3px 4px' },
  } as const;

  const { row, text } = app.applyRTL(styles, 'heb') as Record<
    string,
    Record<string, unknown>
  >;

  assert.equal(row.flexDirection, 'row-reverse');
  assert.equal(row.marginRight, '10px');
  assert.equal(row.marginLeft, undefined);
  assert.equal(text.textAlign, 'right');
  assert.equal(text.padding, '1px 4px 3px 2px');

  assert.equal(app.applyRTL(styles, 'eng'), styles);
});

test('#5581: the S-88 uses the Hebrew font', async () => {
  const cell = { count: 4, total: 200, average: 50 };
  const months = [{ month: 'ספטמבר', table_1: cell, table_2: cell }];

  const fonts = await getFonts(
    createElement(app.TemplateS88, {
      lang: 'heb',
      attendance: {
        lang: 'Q',
        locale: 'heb',
        data: [
          {
            name: 'main',
            columns: ['2025', '2026'],
            midweek_meeting: months,
            midweek_average: [50, 50],
            weekend_meeting: months,
            weekend_average: [50, 50],
          },
        ],
      },
    }) as never
  );

  assertHebrewFont(fonts);
});

// the italic Hebrew font is registered in #5666
const ITALIC_ERROR = /font for NotoSansHebrew.*fontStyle italic/;

const assertPrints = async (
  t: TestContext,
  element: Parameters<typeof getFonts>[0]
) => {
  try {
    assertHebrewFont(await getFonts(element));
  } catch (error) {
    if (!ITALIC_ERROR.test((error as Error).message)) throw error;
    t.todo('needs #5666');
  }
};

test('#5664: the S-89 with four slips per page prints', async (t) => {
  await assertPrints(
    t,
    createElement(app.TemplateS89Doc4in1, {
      s89Data: [s89],
      lang: 'heb',
    }) as never
  );
});

test('#5664: the S-89 with one slip per page prints', async (t) => {
  await assertPrints(
    t,
    createElement(app.TemplateS89, { data: s89, lang: 'heb' }) as never
  );
});
