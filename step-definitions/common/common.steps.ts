import { Given, Then, When } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import { ambilAkun } from '../../support/akun';
import headerComponent from '../../pages/components/HeaderComponent';
import loginPage from '../../pages/auth/login/LoginPage';
import productListPage from '../../pages/inventory/product-list/ProductListPage';

// Step yang dipakai lintas fitur (prasyarat login, navigasi header, badge keranjang).

// Prasyarat untuk fitur lain (cart, checkout, dll): login dulu sampai masuk halaman produk.
Given('pengguna sudah login dengan akun {string}', async (namaAkun: string) => {
  const { username, password } = ambilAkun(namaAkun);
  await loginPage.login(username, password);
  await expect(productListPage.pageTitle).toBeDisplayed();
});

Then('pengguna diarahkan ke halaman produk', async () => {
  await expect(productListPage.pageTitle).toBeDisplayed();
});

When('pengguna membuka halaman keranjang', async () => {
  await headerComponent.openCart();
});

Then('badge keranjang menampilkan angka {int}', async (count: number) => {
  await expect(headerComponent.cartBadge).toHaveText(String(count));
});

Then('badge keranjang tidak tampil', async () => {
  await expect(headerComponent.cartBadge).not.toBeExisting();
});
