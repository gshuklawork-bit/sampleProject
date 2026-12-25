import { test, expect } from '@playwright/test';

test('detects the languages for all JSONBin text samples', async ({ page, request }) => {
  const response = await request.get('https://api.jsonbin.io/v3/b/67a8329bad19ca34f8fc9ae7');
  expect(response.ok()).toBeTruthy();

  const data = await response.json();
  expect(Array.isArray(data.record), 'JSONBin response should contain a record array').toBe(true);
  expect(data.record.length, 'JSONBin should provide at least one text sample').toBeGreaterThan(0);

  await page.goto('https://translate.google.com');
  const sourceText = page.getByRole('combobox', { name: 'Source text' });

  for (const sample of data.record) {
    expect(sample.text, 'Each sample should provide text').toBeTruthy();
    expect(sample.language, 'Each sample should provide an expected language').toBeTruthy();

    await sourceText.fill(sample.text);

    const detectedLanguageTab = page.getByRole('tab', {
      name: `${sample.language} - Detected`,
    });
    await expect(detectedLanguageTab).toBeVisible();
    await expect(detectedLanguageTab).toHaveAttribute('aria-selected', 'true');
  }
});
