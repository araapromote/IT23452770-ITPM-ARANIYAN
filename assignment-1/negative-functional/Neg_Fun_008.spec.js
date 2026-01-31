// Neg_Fun_008: Sentence with english abbreviation disrupts tamil output – S – enakku enum ithu vilankala
// Expected: No tamil conversion. Covers: Mixed Tanglish + English, robustness.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

test('Neg_Fun_008 – Sentence with english abbreviation disrupts tamil output', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, 'enakku enum ithu vilankala');
  const output = await getOutputText(page);
  const hasTamil = /[\u0B80-\u0BFF]/.test(output);
  expect(hasTamil).toBe(false);
});
