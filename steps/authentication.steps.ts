import { expect } from '@playwright/test';
import { LOGIN_ERRORS } from '@/data/messages';
import { Given, Then, When } from '@/fixtures/test';
import { clearSavedSession } from '@/utils/session';

Given('the login page is open with no saved session', async ({ page, loginPage }) => {
  await clearSavedSession(page);
  await loginPage.open();
});

Given('I have no saved session', async ({ page }) => {
  await clearSavedSession(page);
});

When('I submit username {string} and password {string}', async ({ loginPage }, username: string, password: string) => {
  await loginPage.login({ username, password });
});

Then('I see {string}', async ({ inventoryPage, loginPage }, outcome: string) => {
  if (outcome === 'the product catalogue') {
    await inventoryPage.waitUntilLoaded();
    await inventoryPage.expectToBeOnThisPage();
    await expect(inventoryPage.ui.productCards).toHaveCount(6);
    return;
  }

  const expectedMessage = outcome === 'a locked-account message'
    ? LOGIN_ERRORS.lockedOut
    : outcome === 'an invalid-credentials message'
      ? LOGIN_ERRORS.invalidCredentials
      : undefined;

  expect(expectedMessage, `Unsupported login outcome: ${outcome}`).toBeDefined();
  await expect(loginPage.ui.errorBanner).toContainText(expectedMessage!);
  await loginPage.expectToBeOnThisPage();
});

Given('I am signed in with valid credentials and viewing the product catalogue', async ({ inventoryPage }) => {
  await inventoryPage.open();
});

When('I sign out', async ({ inventoryPage }) => {
  await inventoryPage.logout();
});

Then('the login page is shown', async ({ loginPage }) => {
  await loginPage.waitUntilLoaded();
  await loginPage.expectToBeOnThisPage();
});

When('I request the protected product catalogue', async ({ page }) => {
  await page.goto('/inventory.html');
});

Then('I am told I need to sign in to continue', async ({ loginPage }) => {
  await expect(loginPage.ui.errorBanner).toContainText(LOGIN_ERRORS.protectedPage('/inventory.html'));
  await loginPage.expectToBeOnThisPage();
});
