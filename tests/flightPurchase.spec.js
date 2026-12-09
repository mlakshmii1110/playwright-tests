// flightPurchase.spec.js
import { test, expect } from '@playwright/test';

test('Task 1: End-to-End Flight Purchase Automation on BlazeDemo', async ({ page }) => {

  await page.goto('https://blazedemo.com/');
  await page.selectOption('select[name="fromPort"]', 'Boston');
  await page.selectOption('select[name="toPort"]', 'New York');
  await expect(page.locator('select[name="fromPort"]')).toHaveValue('Boston');
  await expect(page.locator('select[name="toPort"]')).toHaveValue('New York');
  await page.click('input[value="Find Flights"]');


  const lufthansaRow = page.locator('tr', { hasText: 'Lufthansa' }).first();
  await expect(lufthansaRow).toBeVisible();
  await lufthansaRow.locator('input[value="Choose This Flight"]').click();

  await expect(page).toHaveURL(/.*purchase.*/);
  await expect(page).toHaveTitle(/.*purchase.*/i);

  await expect(page.locator('body')).toContainText('United');
  await expect(page.locator('body')).toContainText('UA954');
  await expect(page.locator('body')).toContainText('400');
  await expect(page.locator('body')).toContainText('514.76');
  await expect(page.locator('body')).toContainText('914.76');

  await page.fill('#inputName', 'Playwright JS');
  await page.fill('#address', 'Bangalore');
  await page.fill('#city', 'Bangalore');
  await page.fill('#state', 'Karnataka');
  await page.fill('#zipCode', '560001');
  await page.selectOption('#cardType', 'American Express');
  await page.fill('#creditCardNumber', '556622333788');
  await page.fill('#creditCardMonth', '12');
  await page.fill('#creditCardYear', '2025');
  await page.fill('#nameOnCard', 'Playwright By Microsoft');
  await expect(page.locator('#inputName')).toHaveValue('Playwright JS');
  await expect(page.locator('#address')).toHaveValue('Bangalore');
  await expect(page.locator('#city')).toHaveValue('Bangalore');
  await expect(page.locator('#state')).toHaveValue('Karnataka');
  await expect(page.locator('#zipCode')).toHaveValue('560001');
  await expect(page.locator('#cardType')).toHaveValue('amex');
  await expect(page.locator('#creditCardNumber')).toHaveValue('556622333788');
  await expect(page.locator('#creditCardMonth')).toHaveValue('12');
  await expect(page.locator('#creditCardYear')).toHaveValue('2025');
  await expect(page.locator('#nameOnCard')).toHaveValue('Playwright By Microsoft');


  await page.check('#rememberMe');
  await expect(page.locator('#rememberMe')).toBeChecked();

  await page.click('input[value="Purchase Flight"]');
  await expect(page).toHaveURL(/.*confirmation.*/);

  const orderId = await page.locator('table tr td').nth(1).textContent();
  expect(orderId).not.toBeNull();
  expect(orderId?.trim()).not.toBe('');
  console.log('Order ID: ' + orderId?.trim());
});