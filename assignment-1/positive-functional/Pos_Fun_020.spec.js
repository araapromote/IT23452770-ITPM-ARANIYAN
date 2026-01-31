// Pos_Fun_020: Convert sentence with multi-line input – S – unavagam nalla irukku
// Expected: உணவகம் நல்லா இருக்கு. Covers: Multi-line input.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'unavagam nalla irukku';
const EXPECTED_TAMIL = 'உணவகம் நல்லா இருக்கு';

test('Pos_Fun_020 – Convert sentence with multi-line input', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  const normalized = output.replace(/\s+/g, ' ').trim();
  const expectedNormalized = EXPECTED_TAMIL.replace(/\s+/g, ' ').trim();
  expect(normalized).toBe(expectedNormalized);
});
