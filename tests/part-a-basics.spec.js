import { test, expect } from '@playwright/test';

const VALID_USERNAME = 'standard_user';
const VALID_PASSWORD = 'secret_sauce';

/**
 * Helper used inside Part A only (Part A intentionally uses raw locators,
 * per the assignment - the Page Object refactor is required only in Part B).
 */
async function login(page, username, password) {
  await page.goto('/');
  await page.locator('#user-name').fill(username);
  await page.locator('#password').fill(password);
  await page.locator('#login-button').click();
}

test.describe('Part A - Automation Basics', () => {
  test('1. Login with valid credentials lands on the inventory page', async ({ page }) => {
    await login(page, VALID_USERNAME, VALID_PASSWORD);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('.inventory_list')).toBeVisible();
  });

  test('2. Login with invalid password shows an error message', async ({ page }) => {
    await login(page, VALID_USERNAME, 'wrong_password');

    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
    await expect(error).toContainText('Username and password do not match');
  });

  test('3. Adding 2 items to the cart updates the cart badge to "2"', async ({ page }) => {
    await login(page, VALID_USERNAME, VALID_PASSWORD);

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
  });

  test('4. Completing checkout shows the "Thank you for your order!" message', async ({ page }) => {
    await login(page, VALID_USERNAME, VALID_PASSWORD);

    // Add an item and go to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('.shopping_cart_link').click();

    // Start checkout
    await page.locator('[data-test="checkout"]').click();

    // Fill checkout information
    await page.locator('#first-name').fill('John');
    await page.locator('#last-name').fill('Doe');
    await page.locator('#postal-code').fill('12345');
    await page.locator('[data-test="continue"]').click();

    // Finish checkout
    await page.locator('[data-test="finish"]').click();

    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  });

  test('5. Logout via burger menu redirects back to the login page', async ({ page }) => {
    await login(page, VALID_USERNAME, VALID_PASSWORD);
    await expect(page).toHaveURL(/inventory\.html/);

    await page.locator('#react-burger-menu-btn').click();
    await page.locator('#logout_sidebar_link').click();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('#login-button')).toBeVisible();
  });

  test('6. Sorting products by Price (Low to High) orders items correctly', async ({ page }) => {
    await login(page, VALID_USERNAME, VALID_PASSWORD);

    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

    const prices = page.locator('.inventory_item_price');
    const count = await prices.count();

    const firstPriceText = await prices.first().textContent();
    const lastPriceText = await prices.nth(count - 1).textContent();

    const firstPrice = parseFloat((firstPriceText ?? '').replace('$', ''));
    const lastPrice = parseFloat((lastPriceText ?? '').replace('$', ''));

    expect(firstPrice).toBeLessThan(lastPrice);
  });
});
