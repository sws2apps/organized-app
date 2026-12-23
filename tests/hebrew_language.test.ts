import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createSettings, loadApp } from './helpers/load_app';

type App = typeof import('../src/services/app/schedules') &
  typeof import('../src/services/i18n/translation') &
  typeof import('../src/states/index') &
  typeof import('../src/states/schedules') &
  typeof import('../src/states/settings');

const HEBREW = /[\u0590-\u05ff]/;

const settings = createSettings([
  { type: 'main', value: 'Q', updatedAt: '', _deleted: false },
]);

const app = await loadApp<App>(
  `export * from '@services/app/schedules';
   export * from '@services/i18n/translation';
   export * from '@states/index';
   export * from '@states/schedules';
   export * from '@states/settings';`,
  { settings, uiLang: 'eng' }
);

app.store.set(app.settingsState, settings as never);

const language = app.store.get(app.JWLangLocaleState);

test('#5671: S-89 labels are in Hebrew while the app is in English', () => {
  for (const key of [
    'tr_s89Title',
    'tr_name',
    'tr_assistant',
    'tr_date',
    'tr_partNo',
    'tr_s89ToBeGiven',
    'tr_mainHall',
    'tr_s89DescFooter',
  ]) {
    assert.match(app.getTranslation({ key, language }), HEBREW, key);
    assert.doesNotMatch(app.getTranslation({ key }), HEBREW, key);
  }
});

test('#5579: the printed date is in Hebrew while the app is in English', () => {
  const week = '2026/12/28';

  app.store.set(app.schedulesState, [
    { weekOf: week, midweek_meeting: { week_type: [] } },
  ] as never);

  const { locale } = app.schedulesGetMeetingDate({
    week,
    meeting: 'midweek',
    forPrint: true,
    key: 'tr_longDateWithYearLocale',
  });

  assert.equal(locale, '30 דצמבר, 2026');
});

test('#5108: public talks have Hebrew titles', () => {
  const key = 'talks:tr_talk_001';
  assert.match(app.getTranslation({ key, language }), HEBREW);
});
