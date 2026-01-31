// Pos_Fun_017: convert sentence with english technical word – S – ithu mari onru than vanganum
// Expected: இது மாதிரி ஒன்று தான் வாங்கணும். Covers: Mixed Tanglish + English.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'ithu mari onru than vanganum';
const EXPECTED_TAMIL = 'இது மாதிரி ஒன்று தான் வாங்கணும்';

test('Pos_Fun_017 – convert sentence with english technical word', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  expect(output.trim()).toBe(EXPECTED_TAMIL.trim());
});
