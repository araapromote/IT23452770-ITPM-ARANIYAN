// Pos_Fun_012: convert sentence with place name – S – yalpanathukku poven
// Expected: நான்  கிளிநொச்சி  போறேன். Covers: Names/Places.

const { test, expect } = require('@playwright/test');
const { BASE_URL, typeThanglishAndConvert, getOutputText } = require('../fixtures');

const INPUT_THANGLISH = 'yalpanathukku poven';
const EXPECTED_TAMIL = 'யாழ்ப்பாணத்துக்கு போவேன்';

test('Pos_Fun_012 – convert sentence with place name', async ({ page }) => {
  await page.goto(BASE_URL);
  await typeThanglishAndConvert(page, INPUT_THANGLISH);
  const output = await getOutputText(page);
  expect(output.trim()).toBeTruthy();
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
  expect(output.trim()).toBe(EXPECTED_TAMIL.trim());
});
