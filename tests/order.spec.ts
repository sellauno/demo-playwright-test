import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("https://www.saucedemo.com/inventory.html");
});

test.describe("positive", () => {
  test("order from product page", async ({ page }) => {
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

test.describe("negative", () => {
  test.beforeEach(async ({ page }) => {
    await page.getByRole("button", { name: "Open Menu" }).click();
    await page.locator('[data-test="reset-sidebar-link"]').click();

    await page
      .locator('[data-test="add-to-cart-sauce-labs-bike-light"]')
      .click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
  });

  test("first name empty", async ({ page }) => {
    await page.locator('[data-test="lastName"]').click();
    await page.locator('[data-test="lastName"]').fill("abc");
    await page.locator('[data-test="postalCode"]').click();
    await page.locator('[data-test="postalCode"]').fill("123000");
    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('[data-test="error"]')).toHaveText(
      "Error: First Name is required",
    );
  });

  test("last name empty", async ({ page }) => {
    await page.locator('[data-test="firstName"]').click();
    await page.locator('[data-test="firstName"]').fill("abc");
    await page.locator('[data-test="postalCode"]').click();
    await page.locator('[data-test="postalCode"]').fill("123000");
    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('[data-test="error"]')).toHaveText(
      "Error: Last Name is required",
    );
  });

  test("postal code empty", async ({ page }) => {
    await page.locator('[data-test="firstName"]').click();
    await page.locator('[data-test="firstName"]').fill("abc");
    await page.locator('[data-test="lastName"]').click();
    await page.locator('[data-test="lastName"]').fill("fgh");
    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('[data-test="error"]')).toHaveText(
      "Error: Postal Code is required",
    );
  });
});
