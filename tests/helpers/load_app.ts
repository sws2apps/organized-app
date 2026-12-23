import { fileURLToPath } from 'node:url';
import { runnerImport } from 'vite';

const root = fileURLToPath(new URL('../../', import.meta.url));

const ENTRY = '\0test-entry';
const DB = '\0test-db';
const FONT = '\0test-font:';

type Language = {
  type: string;
  value: string;
  updatedAt: string;
  _deleted: boolean;
};

type Changes = Record<string, unknown>;

export const createSettings = (language: Language[]) => ({
  cong_settings: {
    source_material: { language },
    midweek_meeting: [{ type: 'main', weekday: { value: 2, updatedAt: '' } }],
    schedule_exact_date_enabled: [
      { type: 'main', value: true, updatedAt: '', _deleted: false },
    ],
    circuit_overseer: {},
  },
  user_settings: { data_view: { value: 'main', updatedAt: '' } },
});

export type TestSettings = ReturnType<typeof createSettings>;

// loads real app modules on top of an in-memory database and localStorage;
// everything goes through one entry, so the modules share the same store
export const loadApp = async <T>(
  entry: string,
  { settings, uiLang }: { settings: TestSettings; uiLang?: string }
) => {
  const storage = new Map<string, string>();
  if (uiLang) storage.set('ui_lang', uiLang);

  const db = {
    transaction: (_mode: string, _table: unknown, run: () => unknown) => run(),
    app_settings: {
      get: () => Promise.resolve(structuredClone(settings)),
      update: (_: number, changes: Changes) => {
        const language = changes['cong_settings.source_material.language'];
        if (language) {
          settings.cong_settings.source_material.language =
            language as Language[];
        }
        return Promise.resolve(1);
      },
    },
  };

  Object.assign(globalThis, {
    __testDb: db,
    Worker: class {
      postMessage = () => undefined;
    },
  });
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
      removeItem: (key: string) => storage.delete(key),
    },
  });

  const { module } = await runnerImport<T>(ENTRY, {
    root,
    configFile: false,
    logLevel: 'error',
    resolve: {
      tsconfigPaths: true,
      alias: { '@locales': `${root}src/locales` },
    },
    plugins: [
      {
        name: 'test-app',
        enforce: 'pre',
        resolveId: (id) => {
          if (id === ENTRY) return ENTRY;
          if (id === '@db/appDb') return DB;
          if (id.startsWith('/assets/fonts/')) return FONT + id;
        },
        load: (id) => {
          if (id === ENTRY) return `import '@services/i18n';\n${entry}`;
          if (id === DB) return 'export default globalThis.__testDb;';
          if (id.startsWith(FONT)) {
            const path = `${root}public${id.slice(FONT.length)}`;
            return `export default ${JSON.stringify(path)};`;
          }
        },
      },
    ],
  });

  return module;
};
