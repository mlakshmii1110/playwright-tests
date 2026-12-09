import {test, expect} from '@playwright/test';
test('Mouse actions', async ({page}) => {
    await page.goto('https://demoqa.com/buttons');
    await page.waitForTimeout(2000);
    await page.locator('#doubleClickBtn').doubleClick();
    await page.waitForTimeout(5000);
}