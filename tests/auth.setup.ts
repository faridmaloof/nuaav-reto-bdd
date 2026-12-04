import fs from 'node:fs';
import path from 'node:path';
import { STANDARD_USER_STORAGE_STATE } from '@/config/paths';
import { USERS } from '@/data/users';
import { test as setup } from '@/fixtures/test';

setup('log in once as standard_user and save the session', async ({ page, loginPage, inventoryPage }) => {
  await loginPage.loginAs(USERS.standard);
  await inventoryPage.waitUntilLoaded();

  fs.mkdirSync(path.dirname(STANDARD_USER_STORAGE_STATE), { recursive: true });
  await page.context().storageState({ path: STANDARD_USER_STORAGE_STATE });
});
