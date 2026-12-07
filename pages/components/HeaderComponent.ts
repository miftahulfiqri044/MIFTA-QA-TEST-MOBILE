import { $ } from '@wdio/globals';

// Header yang tampil di hampir semua halaman setelah login (menu dan keranjang).
export class HeaderComponent {
  get menuIcon() {
    return $('~test-Menu');
  }

  get cartIcon() {
    return $('~test-Cart');
  }

  // angka kecil di ikon keranjang; hanya ada kalau keranjang berisi produk
  get cartBadge() {
    return $('android=new UiSelector().description("test-Cart").childSelector(new UiSelector().textMatches("[0-9]+"))');
  }

  async openMenu(): Promise<void> {
    await this.menuIcon.click();
  }

  async openCart(): Promise<void> {
    await this.cartIcon.click();
  }
}

export default new HeaderComponent();
