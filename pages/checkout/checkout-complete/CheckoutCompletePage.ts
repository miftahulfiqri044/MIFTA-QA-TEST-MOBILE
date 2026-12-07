import { $ } from '@wdio/globals';

export class CheckoutCompletePage {
  get pageTitle() {
    return $('android=new UiSelector().text("CHECKOUT: COMPLETE!")');
  }

  get backHomeButton() {
    return $('~test-BACK HOME');
  }
}

export default new CheckoutCompletePage();
