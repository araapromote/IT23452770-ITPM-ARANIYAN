// Pos_Fun_008: convert interrogative statement – S – ennai vara sonanga
// Expected: நான் எங்க வார ? Covers: Question form.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'ennai vara sonanga';
const EXPECTED_TAMIL = 'என்னை வர சொன்னாங்க';

test('Pos_Fun_008 – convert interrogative statement', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  expect(output.trim()).toBe(EXPECTED_TAMIL.trim());
});
