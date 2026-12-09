// loginLogout.spec.js
import { test, expect } from '@playwright/test';

test('Task 2: Playwright Login and Logout Verification on SauceDemo', async ({ page }) => {
  
  await page.goto('https://www.saucedemo.com/v1/index.html');

  
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await expect(page.locator('#user-name')).toHaveValue('standard_user');
  await expect(page.locator('#password')).toHaveValue('secret_sauce');

  await page.click('#login-button');

  await expect(page.locator('.inventory_list')).toBeVisible();
  await expect(page.locator('.title')).toContainText('Products');

  await expect(page).toHaveURL(/.*inventory.html/);

  await page.click('#react-burger-menu-btn');
  await expect(page.locator('.bm-menu')).toBeVisible();

  await page.click('#logout_sidebar_link');

  await expect(page.locator('#login-button')).toBeVisible();

  await expect(page).toHaveURL('https://www.saucedemo.com/');

  await expect(page.locator('#user-name')).toBeVisible();
  await expect(page.locator('#password')).toBeVisible();
  await expect(page.locator('#login-button')).toBeVisible();
});