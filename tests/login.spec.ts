import test, { expect } from "@playwright/test";

test('standard login', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('username').fill('standard_user');
    await page.getByPlaceholder('password').fill('secret_sauce');
    await page.locator('#login-button').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.locator('[data-test="title"]')).toBeVisible();
});

test('login locked user', async({page}) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('username').fill('locked_out_user');
    await page.getByPlaceholder('password').fill('secret_sauce');
    await page.locator('#login-button').click();
    await expect(page.getByRole('alert')).toContainText('this user has been locked out.');
});

