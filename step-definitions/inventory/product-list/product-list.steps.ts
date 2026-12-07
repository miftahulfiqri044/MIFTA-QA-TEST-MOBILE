import { Then, When } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import productListPage from '../../../pages/inventory/product-list/ProductListPage';

When('pengguna mengurutkan produk dengan opsi {string}', async (optionName: string) => {
  await productListPage.sortBy(optionName);
});

Then('seluruh produk terurut dari harga terendah', async () => {
  const prices = await productListPage.getAllPrices();
  expect(prices.length).toBeGreaterThan(1);
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

Then('seluruh produk terurut dari harga tertinggi', async () => {
  const prices = await productListPage.getAllPrices();
  expect(prices.length).toBeGreaterThan(1);
  expect(prices).toEqual([...prices].sort((a, b) => b - a));
});

Then('produk pertama adalah {string} dengan harga {string}', async (productName: string, price: string) => {
  await expect(productListPage.firstProductNameText).toHaveText(productName);
  await expect(productListPage.firstProductPriceText).toHaveText(price);
});

When('pengguna menambahkan produk {string} ke keranjang', async (productName: string) => {
  await productListPage.addProductToCart(productName);
});
