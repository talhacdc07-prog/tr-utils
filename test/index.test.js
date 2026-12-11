import test from 'node:test';
import assert from 'node:assert/strict';
import { upper, lower, slugify, isTCKN, isIBAN, formatPhone } from '../index.js';

test('Turkce buyuk/kucuk harf', () => {
  assert.equal(upper('istanbul ılık'), 'İSTANBUL ILIK');
  assert.equal(lower('IŞIK İZ'), 'ışık iz');
});
test('slugify', () => {
  assert.equal(slugify('Çağrı Şükrü Öğüt, İstanbul!'), 'cagri-sukru-ogut-istanbul');
  assert.equal(slugify('  Ağrı  Dağı '), 'agri-dagi');
});
test('TCKN', () => {
  assert.equal(isTCKN('10000000146'), true);
  assert.equal(isTCKN('10000000147'), false);
  assert.equal(isTCKN('01234567890'), false);
  assert.equal(isTCKN('123'), false);
});
test('IBAN', () => {
  assert.equal(isIBAN('TR33 0006 1005 1978 6457 8413 26'), true);
  assert.equal(isIBAN('TR33 0006 1005 1978 6457 8413 27'), false);
  assert.equal(isIBAN('TR12'), false);
});
test('telefon', () => {
  assert.equal(formatPhone('0532 123 45 67'), '+90 532 123 45 67');
  assert.equal(formatPhone('+905321234567'), '+90 532 123 45 67');
  assert.equal(formatPhone('0212 123 45 67'), null);
});
