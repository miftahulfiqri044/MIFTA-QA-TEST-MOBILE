import { $ } from '@wdio/globals';

export class ProductDetailPage {
  get priceText() {
    return $('~test-Price');
  }

  get descriptionText() {
    return $('~test-Description');
  }

  get backButton() {
    return $('~test-BACK TO PRODUCTS');
  }

  async goBack(): Promise<void> {
    await this.backButton.click();
  }
}

export default new ProductDetailPage();
