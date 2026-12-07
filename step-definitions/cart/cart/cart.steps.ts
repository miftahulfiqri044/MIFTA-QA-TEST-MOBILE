import { Given, Then, When } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import cartPage from '../../../pages/cart/cart/CartPage';
import headerComponent from '../../../pages/components/HeaderComponent';
import productComponent from '../../../pages/components/ProductComponent';
import productListPage from '../../../pages/inventory/product-list/ProductListPage';

Given('produk {string} sudah ada di keranjang', async (productName: string) => {
  await productListPage.addProductToCart(productName);
  // setup saja: pastikan produk benar-benar masuk (nilai badge dicek di skenario yang memang mengujinya)
  await expect(headerComponent.cartBadge).toBeDisplayed();
});

When('pengguna menghapus produk {string} dari keranjang', async (productName: string) => {
  await cartPage.removeProduct(productName);
});

Then('keranjang menampilkan produk {string}', async (productName: string) => {
  await expect(productComponent.productNameText(productName)).toBeDisplayed();
});

Then('produk {string} tidak ada di keranjang', async (productName: string) => {
  await expect(productComponent.productNameText(productName)).not.toBeExisting();
});

Then('keranjang kosong', async () => {
  await expect(cartPage.cartItems).toBeElementsArrayOfSize(0);
});
