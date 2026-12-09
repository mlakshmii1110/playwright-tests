// loginValidation.spec.js
import { test, expect } from '@playwright/test';

const LOGIN_URL = 'https://freelance-learn-automation.vercel.app/login';

test('Test Case 1: Empty Login Attempt', async ({ page }) => {
  await page.goto(LOGIN_URL);
  await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
  // Leave both fields empty
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page.locator('body')).toContainText('Email and Password is required');
});

test('Test Case 2: Login with Email Only', async ({ page }) => {
  await page.goto(LOGIN_URL);
  await page.locator('#email1').fill('sibi@gmail.com');
  // Leave password empty
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page.locator('body')).toContainText('Password is required');
});

test('Test Case 3: Login with Password Only', async ({ page }) => {
  await page.goto(LOGIN_URL);
  // Leave email empty
  await page.locator('#password1').fill('sibi@gmail.com');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page.locator('body')).toContainText('Email is required');
});

test('Test Case 4: Login with Invalid Credentials', async ({ page }) => {
  await page.goto(LOGIN_URL);
  await page.locator('#email1').fill('invaliduser12345@test.com');
  await page.locator('#password1').fill('wrongPassword123!');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page.locator('body')).toContainText("Email Doesn't Exist");
});
