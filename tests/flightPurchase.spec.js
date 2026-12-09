// flightPurchase.spec.js
import { test, expect } from '@playwright/test';

test('Task 1: End-to-End Flight Purchase Automation on BlazeDemo', async ({ page }) => {
  // Step 1: Open the BlazeDemo Website
  await page.goto('https://blazedemo.com/');
  await page.selectOption('select[name="fromPort"]', 'Boston');
  await page.selectOption('select[name="toPort"]', 'New York');
  await expect(page.locator('select[name="fromPort"]')).toHaveValue('Boston');
  await expect(page.locator('select[name="toPort"]')).toHaveValue('New York');
  await page.click('input[value="Find Flights"]');

  // Step 2: Select a Flight - Lufthansa
  const lufthansaRow = page.locator('tr', { hasText: 'Lufthansa' }).first();
  await expect(lufthansaRow).toBeVisible();
  await lufthansaRow.locator('input[value="Choose This Flight"]').click();

  // Step 3: Verify the Purchase Page
  await expect(page).toHaveURL(/.*purchase.*/);
  await expect(page).toHaveTitle(/.*purchase.*/i);

  // Step 4: Verify Flight Details
  await expect(page.locator('body')).toContainText('United');
  await expect(page.locator('body')).toContainText('UA954');
  await expect(page.locator('body')).toContainText('400');
  await expect(page.locator('body')).toContainText('514.76');
  await expect(page.locator('body')).toContainText('914.76');

  // Step 5: Fill in the Passenger and Payment Details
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

  // Step 6: Verify the Remember Me Checkbox
  await page.check('#rememberMe');
  await expect(page.locator('#rememberMe')).toBeChecked();

  // Step 7: Purchase the Flight
  await page.click('input[value="Purchase Flight"]');
  await expect(page).toHaveURL(/.*confirmation.*/);

  // Step 8: Verify the Confirmation Page
  const orderId = await page.locator('table tr td').nth(1).textContent();
  expect(orderId).not.toBeNull();
  expect(orderId?.trim()).not.toBe('');
  console.log('Order ID: ' + orderId?.trim());
});