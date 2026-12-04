import { expect } from '@playwright/test';
import { TEST_DATA } from '@/data/testData';
import { USERS } from '@/data/users';
import { Then, When } from '@/fixtures/test';

When('I sign in as the performance user and measure the elapsed time', async ({ loginPage, inventoryPage, scenario, $testInfo }) => {
  const startedAt = Date.now();
  await loginPage.login(USERS.performanceGlitch);
  await expect(inventoryPage.ui.productCards).toHaveCount(6, { timeout: TEST_DATA.performance.hardWaitMs });
  await expect(inventoryPage.ui.productCards.last()).toBeVisible();

  scenario.performanceElapsedMs = Date.now() - startedAt;
  $testInfo.annotations.push({
    type: 'login to catalogue (ms)',
    description: String(scenario.performanceElapsedMs),
  });
});

Then('the catalogue loads within the configured performance budget', async ({ inventoryPage, scenario }) => {
  await inventoryPage.waitUntilLoaded();
  // The account is intentionally delayed by SauceDemo; 15 seconds is a practical acceptance budget, not a measured SLA.
  expect(
    scenario.performanceElapsedMs,
    `login to catalogue took ${scenario.performanceElapsedMs}ms, the budget is ${TEST_DATA.performance.loginToCatalogueMs}ms`,
  ).toBeLessThan(TEST_DATA.performance.loginToCatalogueMs);
});
