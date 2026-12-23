import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  encryptionKeyCriteria,
  encryptionKeyIsValid,
} from '../src/utils/encryption_key';

const failed = (key: string, confirmation = key, minLength = 16) =>
  Object.entries(encryptionKeyCriteria(key, confirmation, minLength))
    .filter(([, passed]) => !passed)
    .map(([name]) => name);

const isValid = (key: string, confirmation = key, minLength = 16) =>
  encryptionKeyIsValid(encryptionKeyCriteria(key, confirmation, minLength));

test('accepts a master key of exactly 16 characters, not 15', () => {
  assert.equal(isValid('NewMasterKey!234'), true);
  assert.deepEqual(failed('NewMasterKey!23'), ['length']);
  assert.equal(isValid('NewMasterKey!23'), false);
});

test('accepts an access code of exactly 8 characters, not 7', () => {
  assert.equal(isValid('Access!1', 'Access!1', 8), true);
  assert.deepEqual(failed('Acces!1', 'Acces!1', 8), ['length']);
});

test('names each missing kind of character', () => {
  assert.deepEqual(failed('NewMasterKey!abc'), ['number']);
  assert.deepEqual(failed('NEWMASTERKEY!234'), ['lowerCase']);
  assert.deepEqual(failed('newmasterkey!234'), ['upperCase']);
  assert.deepEqual(failed('NewMasterKey1234'), ['specialSymbol']);
});

test('requires both entries to match', () => {
  assert.deepEqual(failed('NewMasterKey!234', 'NewMasterKey!235'), ['match']);
  assert.deepEqual(failed('NewMasterKey!234', ''), ['match']);
});

test('fails everything for empty fields', () => {
  assert.equal(failed('').length, 6);
});
