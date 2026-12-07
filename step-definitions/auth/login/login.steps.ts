import { Given, Then, When } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import { ambilAkun } from '../../../support/akun';
import loginPage from '../../../pages/auth/login/LoginPage';

Given('pengguna berada di halaman login', async () => {
  await expect(loginPage.loginButton).toBeDisplayed();
});

When('pengguna login dengan akun {string}', async (namaAkun: string) => {
  const { username, password } = ambilAkun(namaAkun);
  await loginPage.login(username, password);
});

When('pengguna login dengan username kosong menggunakan password akun {string}', async (namaAkun: string) => {
  await loginPage.login('', ambilAkun(namaAkun).password);
});

When('pengguna login dengan password kosong menggunakan username akun {string}', async (namaAkun: string) => {
  await loginPage.login(ambilAkun(namaAkun).username, '');
});

Then('pengguna diarahkan ke halaman login', async () => {
  await expect(loginPage.loginButton).toBeDisplayed();
});

Then('muncul pesan error {string}', async (message: string) => {
  await expect(loginPage.errorMessage).toHaveText(expect.stringContaining(message));
});

Then('pengguna tetap berada di halaman login', async () => {
  await expect(loginPage.loginButton).toBeDisplayed();
});
