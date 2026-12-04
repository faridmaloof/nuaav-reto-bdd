import { BeforeStep, AfterStep } from '@/fixtures/test';
import type { ScreenshotMode } from '@/fixtures/test';

BeforeStep(async ({ page, scenario, screenshotMode }) => {
  scenario.beforeStepScreenshot = includesBeforeScreenshot(screenshotMode)
    ? await page.screenshot({ animations: 'disabled' }).catch(() => undefined)
    : undefined;
});

AfterStep(async ({ page, scenario, screenshotMode, $test }) => {
  const before = scenario.beforeStepScreenshot;
  scenario.beforeStepScreenshot = undefined;
  const after = includesAfterScreenshot(screenshotMode)
    ? await page.screenshot({ animations: 'disabled' }).catch(() => undefined)
    : undefined;

  if (!before && !after) return;

  await $test.step('Screenshot evidence', async (step) => {
    if (before) {
      await step.attach('Before step', { contentType: 'image/png', body: before });
    }
    if (after) {
      await step.attach('After step', { contentType: 'image/png', body: after });
    }
  });
});

function includesBeforeScreenshot(mode: ScreenshotMode): boolean {
  return mode !== 'AfterStep';
}

function includesAfterScreenshot(mode: ScreenshotMode): boolean {
  return mode !== 'BeforeStep';
}
