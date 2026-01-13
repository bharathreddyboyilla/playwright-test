const { test, expect } = require('@playwright/test');

// Test data
const users = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  locked: { username: 'locked_out_user', password: 'secret_sauce' },
  invalid: { username: 'wrong_user', password: 'usercore' }
};

test.describe('SauceDemo Tests', () => {

  // Test 1: POSITIVE - Successful Login
  test('Successful login with valid credentials', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', users.standard.username);
    await page.fill('#password', users.standard.password);
    await page.click('#login-button');
    
    // Verify
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.locator('.title')).toHaveText('Products');
    //await expect(page.locator('.inventory_item')).toHaveCount(6);
  });

  // Test 2: POSITIVE - Add Product to Cart
  test('Add product to cart', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', users.standard.username);
    await page.fill('#password', users.standard.password);
    await page.click('#login-button');
    
    // Add product to cart
   await page.locator('#add-to-cart-sauce-labs-bike-light').click();
    // Go to cart and verify item is there
    await page.click('.shopping_cart_link');
    await expect(page.locator('.cart_item')).toHaveCount(1);
    //await page.locator('[data-test="inventory-item-name"]').toHaveText('Sauce Labs Bike Light');
  });

  //Test 3 Complete Purchase
  test('Complete purchase flow', async ({ page }) => {
    // Login
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', users.standard.username);
    await page.fill('#password', users.standard.password);
    await page.click('#login-button');
    
    // Add product and go to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.click('.shopping_cart_link');
    await page.locator('[data-test="checkout"]').click();

    // Fill checkout info
    await page.locator('[data-test="firstName"]').fill('user');
    await page.locator('[data-test="lastName"]').fill('tester');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.click('#continue');
    
    // Verify success page
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Overview');
    // Complete purchase
    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
  });

  // Test 4: NEGATIVE - Login with locked user
  test('Login with locked out user should fail', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    
    // login with locked user
    await page.fill('#user-name', users.locked.username);
    await page.fill('#password', users.locked.password);
    await page.locator('[data-test="login-button"]').click();
    
    // Verify error message
    await expect(page.locator('[data-test="error"]')).toContainText('Sorry, this user has been locked out.');
    
    // Verify still on login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('#login-button')).toBeVisible();
  });

  // Test 5: NEGATIVE - Login with invalid credentials
  test('Login with invalid credentials should fail', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    
    // Try to login with wrong credentials
    await page.fill('#user-name', users.invalid.username);
    await page.fill('#password', users.invalid.password);
    await page.click('#login-button');
    
    // Verify error message
    await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match any user in this service');

    // Verify login fields still have the entered values (for correction)
    await expect(page.locator('#user-name')).toHaveValue(users.invalid.username);
    await expect(page.locator('#password')).toHaveValue(users.invalid.password);
  });

});