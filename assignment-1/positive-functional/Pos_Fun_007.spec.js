// Pos_Fun_007: convert complex statement – S – enaa kondu poi vitungaa
// Expected: என்னை கொண்டு போய் விட்டுங்க. Covers: Complex sentence.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'enaa kondu poi vitungaa';
const EXPECTED_TAMIL = 'என்னை கொண்டு போய் விட்டுங்க';

test('Pos_Fun_007 – convert complex statement', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  expect(output.trim()).toBe(EXPECTED_TAMIL.trim());
});
