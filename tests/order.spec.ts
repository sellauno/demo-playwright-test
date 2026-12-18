import { test, expect } from "@playwright/test";

test.use({
  storageState: "playwright/.auth/user.json",
});

test.describe("positive", () => {
  test("order from product page", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').click();
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').click();
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').click();
    await page.locator('[data-test="firstName"]').fill("Firstnameuser");
    await page.locator('[data-test="lastName"]').click();
    await page.locator('[data-test="lastName"]').fill("Lastnameuser");
    await page.locator('[data-test="postalCode"]').click();
    await page.locator('[data-test="postalCode"]').fill("123000");
    await page.locator('[data-test="continue"]').click();
    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('[data-test="complete-text"]')).toHaveText(
      "Your order has been dispatched, and will arrive just as fast as the pony can get there!",
    );
  });

  test("order from detail page", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').click();
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="username"]').press("Tab");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();
    await page.locator('[data-test="item-5-title-link"]').click();
    await page.locator('[data-test="add-to-cart"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').click();
    await page.locator('[data-test="firstName"]').fill("MyFirstName");
    await page.locator('[data-test="firstName"]').press("Tab");
    await page.locator('[data-test="lastName"]').fill("MyLastName");
    await page.locator('[data-test="lastName"]').press("Tab");
    await page.locator('[data-test="postalCode"]').fill("000123");
    await page.locator('[data-test="continue"]').click();
    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('[data-test="complete-text"]')).toHaveText(
      "Your order has been dispatched, and will arrive just as fast as the pony can get there!",
    );
  });

  test("removing item from cart", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').click();
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="username"]').press("Tab");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      "1",
    );
    await page
      .locator('[data-test="add-to-cart-sauce-labs-bike-light"]')
      .click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      "2",
    );
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      "1",
    );
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.getByText("Continue ShoppingCheckout").click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator(".checkout_info").click();
    await page.locator('[data-test="firstName"]').click();
    await page.locator('[data-test="firstName"]').fill("first");
    await page.locator('[data-test="lastName"]').click();
    await page.locator('[data-test="lastName"]').fill("name");
    await page.locator('[data-test="postalCode"]').click();
    await page.locator('[data-test="postalCode"]').fill("00123");
    await page.locator('[data-test="continue"]').click();
    await page.locator('[data-test="inventory-item"]').click();
    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('[data-test="complete-text"]')).toHaveText(
      "Your order has been dispatched, and will arrive just as fast as the pony can get there!",
    );
  });
});
