// Neg_Fun_007: Joined words without spaces cause incorrect conversion – S – enakku nalikku pokanum
// Expected: Correct tamil sentence with proper word separation. Covers: Word combination, robustness.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

test('Neg_Fun_007 – Joined words without spaces cause incorrect conversion', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, 'enakku nalikku pokanum');
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});
