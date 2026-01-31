// Pos_Fun_004: convert Future tense sentence – S – ean enum vitaa pokelaa
// Expected: ஏன் இன்னும் வீட்டை போகல. Covers: Daily language usage, future tense.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'ean enum vitaa pokelaa';
const EXPECTED_TAMIL = 'ஏன் இன்னும் வீட்டை போகல';

test('Pos_Fun_004 – convert Future tense sentence', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  expect(output.trim()).toBe(EXPECTED_TAMIL.trim());
});
