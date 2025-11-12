import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { ProductPage } from '../pages/productPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/checkoutPage';

test('Login, add 2 products, verify cart and checkout', async ({ page }) => {
  const login = new LoginPage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  // Login
  await login.gotoLogin();
  await login.login('test11nov@test.com', '123456');
  await expect(page.getByRole('link', { name: /Log out/i })).toBeVisible({ timeout: 5000 });
  // Add two products
  await product.openHome();
  await product.addFirstNProducts(2);

  // Verify cart count
  const qty = await product.getCartQty();
  expect(qty, `Expected cart quantity >= 2 but got ${qty}`).toBeGreaterThanOrEqual(2);

  // Verify cart items
  await cart.openCart();
  const lines = await cart.getLineItemCount();
  expect(lines, 'Expected at least one line item in cart').toBeGreaterThanOrEqual(1);

  // Checkout
  await cart.proceedToCheckout();
  await checkout.completeCheckoutQuick();
//   await checkout.assertSuccess();
});
