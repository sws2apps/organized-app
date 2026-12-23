import { SettingsType } from '@definition/settings';

export type SourceLanguages =
  SettingsType['cong_settings']['source_material']['language'];

// an empty updatedAt marks a default, so a synced congregation choice wins
export const sourceLanguageApplyDefault = (
  languages: SourceLanguages,
  type: string,
  code: string
): SourceLanguages =>
  languages.map((record) =>
    record.type === type && !record.updatedAt
      ? { ...record, value: code.toUpperCase() }
      : record
  );

export const sourceLanguageConfirm = (
  languages: SourceLanguages,
  updatedAt: string
): SourceLanguages =>
  languages.map((record) =>
    record.updatedAt ? record : { ...record, updatedAt }
  );
