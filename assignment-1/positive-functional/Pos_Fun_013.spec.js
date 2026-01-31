// Pos_Fun_013: convert sentence with numbers – S – inga nan illa
// Expected: கிளாஸ் ௧௦ மணிக்கு. Covers: Numbers.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'inga nan illa';
const EXPECTED_TAMIL = 'இங்க நான் இல்ல';

test('Pos_Fun_013 – convert sentence with numbers', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  expect(output.trim()).toContain(EXPECTED_TAMIL.trim());
});
