// Pos_Fun_010: convert pronoun variation sentence – S – ungalukku epa thodanguthu
// Expected: பிரிஎண்ட்ஸ்   நாளைக்கு வராங்க. Covers: Pronoun variation.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'ungalukku epa thodanguthu';
const EXPECTED_TAMIL = 'உங்களுக்கு எப்ப தொடங்குது';

test('Pos_Fun_010 – convert pronoun variation sentence', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  expect(output.trim()).toBe(EXPECTED_TAMIL.trim());
});
