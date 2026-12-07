import { Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import checkoutCompletePage from '../../../pages/checkout/checkout-complete/CheckoutCompletePage';

Then('pengguna diarahkan ke halaman checkout complete', async () => {
  await expect(checkoutCompletePage.pageTitle).toBeDisplayed();
});
