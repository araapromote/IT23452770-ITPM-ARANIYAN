// Pos_Fun_019: Convert sentence with extra spaces – S – enkku vendam
// Expected: எனக்கு வேண்டாம். Covers: Extra spaces sentence.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'enkku vendam';
const EXPECTED_TAMIL = 'எனக்கு வேண்டாம்';

test('Pos_Fun_019 – Convert sentence with extra spaces', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
