import { $ } from '@wdio/globals';

export class CheckoutOverviewPage {
  get pageTitle() {
    return $('android=new UiSelector().text("CHECKOUT: OVERVIEW")');
  }

  // tombol berada di bawah layar, jadi di-scroll dulu sampai terlihat
  get finishButton() {
    return $(
      'android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().description("test-FINISH"))',
    );
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}

export default new CheckoutOverviewPage();
