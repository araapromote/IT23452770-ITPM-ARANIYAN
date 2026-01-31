// Pos_Fun_024: Convert sentence with polite plural reference – S – elam nalla irukku
// Expected: எல்லாம் நல்லா இருக்கு. Covers: Interrogative.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'elam nalla irukku';
const EXPECTED_TAMIL = 'எல்லாம் நல்லா இருக்கு';

test('Pos_Fun_024 – Convert sentence with polite plural reference', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  expect(output.trim()).toBe(EXPECTED_TAMIL.trim());
});
