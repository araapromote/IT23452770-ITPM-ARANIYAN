// Pos_Fun_002: convert present tense sentence – S – enakku inga irukka pidikala
// Expected: எனக்கு இங்க இருக்க பிடிக்கல. Covers: Daily language usage, present tense.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'enakku inga irukka pidikala';
const EXPECTED_TAMIL = 'எனக்கு இங்க இருக்க பிடிக்கல';

test('Pos_Fun_002 – convert present tense sentence', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  expect(output.trim()).toBe(EXPECTED_TAMIL.trim());
});
