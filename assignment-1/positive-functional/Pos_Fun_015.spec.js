// Pos_Fun_015: convert repeated word usage sentence – S – nalla vasam varuthu
// Expected: நல்ல வாசம் வருது. Covers: Word combination.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'nalla vasam varuthu';
const EXPECTED_TAMIL = 'நல்ல வாசம் வருது';

test('Pos_Fun_015 – convert repeated word usage sentence', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  expect(output.trim()).toBe(EXPECTED_TAMIL.trim());
});
