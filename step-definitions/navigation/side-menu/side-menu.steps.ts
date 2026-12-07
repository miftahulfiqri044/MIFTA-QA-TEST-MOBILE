import { Then, When } from '@wdio/cucumber-framework';
import { driver, expect } from '@wdio/globals';
import headerComponent from '../../../pages/components/HeaderComponent';
import sideMenuComponent from '../../../pages/components/SideMenuComponent';

const BROWSER_PACKAGE = 'com.android.chrome';

When('pengguna membuka side menu', async () => {
  await headerComponent.openMenu();
});

Then('menu {string} tampil di side menu', async (menuName: string) => {
  await expect(sideMenuComponent.menuItem(menuName)).toBeDisplayed();
});

When('pengguna memilih menu {string}', async (menuName: string) => {
  await sideMenuComponent.selectMenu(menuName);
});

// Menu About membuka https://saucelabs.com/ di Chrome (aplikasi lain, bukan layar di dalam app).
Then('halaman tujuan dibuka di browser', async () => {
  await driver.waitUntil(async () => (await driver.getCurrentPackage()) === BROWSER_PACKAGE, {
    timeout: 15000,
    timeoutMsg: `Browser (${BROWSER_PACKAGE}) tidak terbuka setelah memilih menu`,
  });
});
