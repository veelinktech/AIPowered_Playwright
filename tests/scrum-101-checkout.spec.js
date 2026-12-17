// @ts-check
const { test, expect } = require('@playwright/test');
const testData = require('../test-data/scrum-101.json');
const { readScrum101Config } = require('../utils/readScrum101Config');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { OverviewPage } = require('../pages/OverviewPage');
const { CompletePage } = require('../pages/CompletePage');

async function startCheckout(page) {
  const config = readScrum101Config();
  const login = new LoginPage(page);
  await login.open(config.applicationUrl);
  await login.login(config.username, config.password);
  await expect(page).toHaveURL(/inventory\.html/);

  const inventory = new InventoryPage(page);
  await inventory.addFirstProductToCart();
  await inventory.openCart();
  await expect(page).toHaveURL(/cart\.html/);

  const cart = new CartPage(page);
  await cart.proceedToCheckout();
  await expect(page).toHaveURL(/checkout-step-one\.html/);
}

async function openCart(page) {
  const config = readScrum101Config();
  const login = new LoginPage(page);
  await login.open(config.applicationUrl);
  await login.login(config.username, config.password);
  await expect(page).toHaveURL(/inventory\.html/);

  const inventory = new InventoryPage(page);
  await inventory.addFirstProductToCart();
  await inventory.openCart();
  await expect(page).toHaveURL(/cart\.html/);
  return config;
}

test.describe('SCRUM-101 e-commerce checkout', () => {
  test('TC-SCRUM-101-001: reviews cart items and checkout actions', async ({ page }) => {
    test.info().annotations.push(
      { type: 'user-story', description: 'SCRUM-101 / AC1' },
      { type: 'scenario', description: 'Review cart item details and available navigation actions' }
    );

    await openCart(page);
    const cart = new CartPage(page);
    await expect(cart.items).not.toHaveCount(0);
    await expect(cart.items.first()).toContainText('$');
    await expect(cart.continueShoppingButton).toBeVisible();
    await expect(cart.checkoutButton).toBeVisible();
  });

  test('TC-SCRUM-101-002: proceeds through checkout with valid information', async ({ page }) => {
    test.info().annotations.push(
      { type: 'user-story', description: 'SCRUM-101 / AC2, AC3' },
      { type: 'scenario', description: 'Enter valid checkout information and review the order' }
    );

    await startCheckout(page);
    const checkout = new CheckoutPage(page);
    await checkout.enterInformation(testData.validCheckout);
    await checkout.continue();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    const overview = new OverviewPage(page);
    await expect(overview.items).not.toHaveCount(0);
    await expect(overview.paymentInformation).toBeVisible();
    await expect(overview.shippingInformation).toBeVisible();
    await expect(overview.subtotal).toBeVisible();
    await expect(overview.tax).toBeVisible();
    await expect(overview.total).toBeVisible();
  });

  test('TC-SCRUM-101-003: validates mandatory checkout fields', async ({ page }) => {
    test.info().annotations.push(
      { type: 'user-story', description: 'SCRUM-101 / AC2' },
      { type: 'scenario', description: 'Continue with empty mandatory checkout fields' }
    );

    await startCheckout(page);
    const checkout = new CheckoutPage(page);
    await checkout.continue();
    await expect(checkout.error).toContainText('First Name is required');
  });

  test('TC-SCRUM-101-004: completes an order and returns home', async ({ page }) => {
    test.info().annotations.push(
      { type: 'user-story', description: 'SCRUM-101 / AC4' },
      { type: 'scenario', description: 'Finish a valid order and use Back Home' }
    );

    await startCheckout(page);
    const checkout = new CheckoutPage(page);
    await checkout.enterInformation(testData.validCheckout);
    await checkout.continue();

    const overview = new OverviewPage(page);
    await overview.finish();
    await expect(page).toHaveURL(/checkout-complete\.html/);

    const complete = new CompletePage(page);
    await expect(complete.header).toHaveText('Thank you for your order!');
    await expect(complete.backHomeButton).toBeVisible();
    await complete.backHomeButton.click();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('TC-SCRUM-101-005: cancels checkout and returns to cart', async ({ page }) => {
    test.info().annotations.push(
      { type: 'user-story', description: 'SCRUM-101 / Business Rule 5' },
      { type: 'scenario', description: 'Cancel checkout from information step' }
    );

    await startCheckout(page);
    const checkout = new CheckoutPage(page);
    await checkout.cancel();
    await expect(page).toHaveURL(/cart\.html/);
  });

  test('TC-SCRUM-101-006: rejects invalid special-character checkout data', async ({ page }) => {
    test.info().annotations.push(
      { type: 'user-story', description: 'SCRUM-101 / AC5' },
      { type: 'scenario', description: 'Reject special-character values in mandatory fields' }
    );

    await startCheckout(page);
    const checkout = new CheckoutPage(page);
    await checkout.enterInformation(testData.invalidCheckout);
    await checkout.continue();
    await expect(checkout.error).toBeVisible();
  });
});
