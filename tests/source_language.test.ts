import assert from 'node:assert/strict';
import { test } from 'node:test';
import { setTimeout as wait } from 'node:timers/promises';
import {
  sourceLanguageApplyDefault,
  sourceLanguageConfirm,
} from '../src/utils/source_language';
import { createSettings, loadApp } from './helpers/load_app';

type App = typeof import('../src/services/worker/backupUtils') &
  typeof import('../src/states/index') &
  typeof import('../src/states/settings');

const CHOSEN = '2026-10-01T08:00:00.000Z';

const record = (value: string, updatedAt = '') => ({
  type: 'main',
  value,
  updatedAt,
  _deleted: false,
});

// starts the app with nothing in localStorage, like after clearing the cache
const startWithoutSavedLanguage = async (value: string, updatedAt = '') => {
  const settings = createSettings([record(value, updatedAt)]);

  const app = await loadApp<App>(
    `export * from '@services/worker/backupUtils';
     export * from '@states/index';
     export * from '@states/settings';`,
    { settings }
  );

  // the default is saved without being awaited
  await wait(50);

  return { app, settings };
};

test('#5671: a cleared cache keeps the congregation in Hebrew', async () => {
  const { app, settings } = await startWithoutSavedLanguage('Q', CHOSEN);

  assert.deepEqual(settings, createSettings([record('Q', CHOSEN)]));

  app.store.set(app.settingsState, settings as never);
  assert.equal(app.store.get(app.JWLangLocaleState), 'heb');
});

test('#5671: a new device takes Hebrew over from the congregation', async () => {
  const { app, settings } = await startWithoutSavedLanguage('E');
  const remote = createSettings([record('Q', CHOSEN)]);

  app.syncFromRemote(settings, remote);

  assert.deepEqual(settings, remote);
});

test('a language picked before signing in stays a default', () => {
  assert.deepEqual(sourceLanguageApplyDefault([record('E')], 'main', 'q'), [
    record('Q'),
  ]);

  const chosen = [record('Q', CHOSEN)];
  assert.deepEqual(sourceLanguageApplyDefault(chosen, 'main', 'E'), chosen);
});

test('creating a congregation turns the default into a choice', () => {
  assert.deepEqual(sourceLanguageConfirm([record('Q')], CHOSEN), [
    record('Q', CHOSEN),
  ]);

  const chosen = [record('Q', CHOSEN)];
  assert.deepEqual(sourceLanguageConfirm(chosen, 'later'), chosen);
});
