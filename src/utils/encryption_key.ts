export const encryptionKeyCriteria = (
  key: string,
  confirmation: string,
  minLength: number
) => ({
  length: key.length >= minLength,
  number: /\d/.test(key),
  lowerCase: /[a-z]/.test(key),
  upperCase: /[A-Z]/.test(key),
  specialSymbol: /[!@#$%^&*(),.?"’:{}|<>]/.test(key),
  match: key.length > 0 && key === confirmation,
});

export type EncryptionKeyCriteria = ReturnType<typeof encryptionKeyCriteria>;

export const encryptionKeyIsValid = (criteria: EncryptionKeyCriteria) =>
  Object.values(criteria).every(Boolean);
