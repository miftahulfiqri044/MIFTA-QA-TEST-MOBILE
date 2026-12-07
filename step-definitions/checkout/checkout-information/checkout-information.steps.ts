import { Then, When } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import cartPage from '../../../pages/cart/cart/CartPage';
import checkoutInformationPage from '../../../pages/checkout/checkout-information/CheckoutInformationPage';

When('pengguna menekan tombol Checkout', async () => {
  await cartPage.checkout();
  await expect(checkoutInformationPage.pageTitle).toBeDisplayed();
});

When(
  'pengguna melanjutkan checkout dengan first name {string}, last name {string}, dan postal code {string}',
  async (firstName: string, lastName: string, postalCode: string) => {
    await checkoutInformationPage.continueWith(firstName, lastName, postalCode);
  },
);

Then('pengguna tetap berada di halaman informasi checkout', async () => {
  await expect(checkoutInformationPage.pageTitle).toBeDisplayed();
});

Then('muncul pesan error checkout {string}', async (message: string) => {
  await expect(checkoutInformationPage.errorMessage).toHaveText(expect.stringContaining(message));
});
