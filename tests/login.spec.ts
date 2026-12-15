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

test('password incorrect', async({page}) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('wrong_password');
    await page.getByTestId('login-button').click();
    await expect(page.getByRole('alert')).toHaveText('Epic sadface: Username and password do not match any user in this service');

});

test('username incorrect', async({page}) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByTestId('username').fill('standard_user1');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();
    await expect(page.getByRole('alert')).toHaveText('Epic sadface: Username and password do not match any user in this service');

})