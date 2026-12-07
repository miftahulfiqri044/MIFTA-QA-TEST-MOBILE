import { Then, When } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import productComponent from '../../../pages/components/ProductComponent';
import checkoutOverviewPage from '../../../pages/checkout/checkout-overview/CheckoutOverviewPage';

Then('pengguna diarahkan ke halaman overview checkout', async () => {
  await expect(checkoutOverviewPage.pageTitle).toBeDisplayed();
});

Then('overview checkout menampilkan produk {string}', async (productName: string) => {
  await expect(productComponent.productNameText(productName)).toBeDisplayed();
});

When('pengguna menekan tombol Finish', async () => {
  await checkoutOverviewPage.finish();
});
