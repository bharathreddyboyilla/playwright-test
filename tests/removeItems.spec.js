const { test, expect } = require('@playwright/test');

// Test data
const users = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  locked: { username: 'locked_out_user', password: 'secret_sauce' },
  invalid: { username: 'wrong_user', password: 'usercore' }
};
test.describe('SauceDemo Tests', () => {
//remove items from cart 2 to 1
test('Remove items from cart from inventory and cart page', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', users.standard.username);
    await page.fill('#password', users.standard.password);
    await page.click('#login-button');
  
  // Add multiple items
  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  await page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');
  await page.click('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
  
  // Verify 3 items in cart
  await expect(page.locator('.shopping_cart_badge')).toHaveText('3');
  
  // Test 8a: Remove from inventory page
  await page.click('[data-test="remove-sauce-labs-backpack"]');
  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
  
  // Test 8b: Remove from cart page
  await page.click('.shopping_cart_link');
  
  // Verify 2 items in cart
  await expect(page.locator('.cart_item')).toHaveCount(2);
  
  // Remove one item from cart page
  await page.click('[data-test="remove-sauce-labs-bike-light"]');
  
  // Verify 1 item remaining
  await expect(page.locator('.cart_item')).toHaveCount(1);
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  
  // Test 8c: Continue shopping and verify button state
  await page.click('[data-test="continue-shopping"]');
  
  // Verify "Add to cart" button is back for removed items
  await expect(page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')).toBeVisible();
  await expect(page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]')).toBeVisible();
  
  // Verify "Remove" button for item still in cart
  await expect(page.locator('[data-test="remove-sauce-labs-bolt-t-shirt"]')).toBeVisible();
})});