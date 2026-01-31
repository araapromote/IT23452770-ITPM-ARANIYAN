// Pos_Fun_021: Convert long descriptive paragraph – S – enakku ithu rompa pidichcurukku
// Expected: எனக்கு இது ரொம்ப புடிச்சிருக்கு. Covers: L (>300 chars), robustness.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'enakku ithu rompa pidichcurukku';
const EXPECTED_TAMIL = 'எனக்கு இது ரொம்ப புடிச்சிருக்கு';

test('Pos_Fun_021 – Convert long descriptive paragraph', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  expect(output.trim()).toBe(EXPECTED_TAMIL.trim());
});
