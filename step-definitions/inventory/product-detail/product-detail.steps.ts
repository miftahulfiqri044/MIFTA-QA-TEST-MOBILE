import { Then, When } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import productComponent from '../../../pages/components/ProductComponent';
import productDetailPage from '../../../pages/inventory/product-detail/ProductDetailPage';
import productListPage from '../../../pages/inventory/product-list/ProductListPage';

When('pengguna membuka detail produk {string}', async (productName: string) => {
  await productListPage.openProduct(productName);
});

Then('halaman detail menampilkan judul {string} dan harga {string}', async (productName: string, price: string) => {
  await expect(productComponent.productNameText(productName)).toBeDisplayed();
  await expect(productDetailPage.priceText).toHaveText(price);
});

Then('halaman detail menampilkan deskripsi produk', async () => {
  await expect(productDetailPage.descriptionText).toBeDisplayed();
});

When('pengguna kembali ke daftar produk', async () => {
  await productDetailPage.goBack();
});
