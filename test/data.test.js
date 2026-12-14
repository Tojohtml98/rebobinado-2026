import { test } from 'node:test';
import assert from 'node:assert/strict';
import { YEAR, MONTHS, totalFromMonths, bestMonthIndex } from '../data.js';

test('los commits por mes suman el total', () => {
  assert.equal(totalFromMonths(YEAR.commitsByMonth), YEAR.commits);
});

test('hay un valor por mes', () => {
  assert.equal(YEAR.commitsByMonth.length, MONTHS.length);
});

test('noviembre es el mes más fuerte', () => {
  assert.equal(MONTHS[bestMonthIndex(YEAR.commitsByMonth)], 'Nov');
});

test('el día récord no supera el total ni el mes', () => {
  assert.ok(YEAR.recordDay.commits <= YEAR.commitsByMonth[10]);
});

test('los links son https', () => {
  for (const url of Object.values(YEAR.links)) assert.match(url, /^https:\/\//);
});

test('no aparece ningún cliente excluido del portfolio', () => {
  const text = JSON.stringify(YEAR).toLowerCase();
  for (const banned of ['layus', 'inmobiliaria', 'cuñado', 'novia', 'vermutería']) {
    assert.ok(!text.includes(banned), `aparece "${banned}"`);
  }
});
