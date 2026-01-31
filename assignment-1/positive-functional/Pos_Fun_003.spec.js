// Pos_Fun_003: convert past tense sentence – S – enakku nalikku velaa irukku
// Expected: எனக்கு நாளைக்கு வேலை இருக்கு. Covers: Daily language usage, past tense.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'enakku nalikku velaa irukku';
const EXPECTED_TAMIL = 'எனக்கு நாளைக்கு வேலை இருக்கு';

test('Pos_Fun_003 – convert past tense sentence', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  expect(output.trim()).toBe(EXPECTED_TAMIL.trim());
});
