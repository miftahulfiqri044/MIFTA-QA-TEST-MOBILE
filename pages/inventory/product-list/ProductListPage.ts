import { $, $$, driver } from '@wdio/globals';
import { uiString, xpathString } from '../../../support/selector';
import productComponent from '../../components/ProductComponent';

export class ProductListPage {
  get pageTitle() {
    return $('android=new UiSelector().text("PRODUCTS")');
  }

  get sortButton() {
    return $('~test-Modal Selector Button');
  }

  get productCards() {
    return $$('~test-Item');
  }

  get scrollableList() {
    return $('android=new UiSelector().scrollable(true)');
  }

  get firstProductNameText() {
    return $('android=new UiSelector().description("test-Item title").instance(0)');
  }

  get firstProductPriceText() {
    return $('android=new UiSelector().description("test-Price").instance(0)');
  }

  sortOption(optionName: string) {
    return $(`android=new UiSelector().text(${uiString(optionName)})`);
  }

  // XPath dipakai di sini karena tombol "ADD TO CART" tidak punya penanda nama produk;
  // satu-satunya kaitan ke produknya adalah kartu (test-Item) yang sama.
  addToCartButton(productName: string) {
    return $(
      `//android.widget.TextView[@text=${xpathString(productName)}]/ancestor::android.view.ViewGroup[@content-desc="test-Item"][1]//android.view.ViewGroup[@content-desc="test-ADD TO CART"]`,
    );
  }

  async sortBy(optionName: string): Promise<void> {
    await this.sortButton.click();
    await this.sortOption(optionName).click();
  }

  async openProduct(productName: string): Promise<void> {
    await productComponent.productNameText(productName).click();
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.addToCartButton(productName).click();
  }

  // Harga seluruh produk dari atas ke bawah. Daftar di-scroll sampai habis karena layar hanya
  // memuat sebagian produk. Satu putaran = satu getPageSource (jauh lebih cepat daripada
  // membaca tiap elemen lewat Appium). Nama produk dipakai sebagai kunci karena ada harga kembar.
  async getAllPrices(): Promise<number[]> {
    const prices = new Map<string, number>();
    const scrollable = await this.scrollableList.elementId;
    let canScrollMore = true;

    for (let round = 0; canScrollMore && round < 20; round++) {
      const source = await driver.getPageSource();
      let pendingName = '';
      for (const [node, kind] of source.matchAll(/<[^>]*content-desc="test-(Item title|Price)"[^>]*>/g)) {
        const text = /\stext="([^"]*)"/.exec(node)?.[1] ?? '';
        if (kind === 'Item title') pendingName = text;
        else if (pendingName) {
          prices.set(pendingName, Number(text.replace('$', '')));
          pendingName = '';
        }
      }
      canScrollMore = (await driver.execute('mobile: scrollGesture', {
        elementId: scrollable,
        direction: 'down',
        percent: 0.6,
      })) as boolean;
    }

    return [...prices.values()];
  }
}

export default new ProductListPage();
