import { $, $$ } from '@wdio/globals';
import { xpathString } from '../../../support/selector';

export class CartPage {
  get cartItems() {
    return $$('~test-Item');
  }

  // tombol berada di bawah layar, jadi di-scroll dulu sampai terlihat
  get checkoutButton() {
    return $(
      'android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().description("test-CHECKOUT"))',
    );
  }

  // XPath dipakai karena tombol "REMOVE" hanya terhubung ke produknya lewat kartu (test-Item)
  removeButton(productName: string) {
    return $(
      `//android.widget.TextView[@text=${xpathString(productName)}]/ancestor::android.view.ViewGroup[@content-desc="test-Item"][1]//android.view.ViewGroup[@content-desc="test-REMOVE"]`,
    );
  }

  async removeProduct(productName: string): Promise<void> {
    await this.removeButton(productName).click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}

export default new CartPage();
