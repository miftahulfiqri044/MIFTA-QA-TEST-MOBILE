import { $ } from '@wdio/globals';
import { uiString } from '../../support/selector';

// Nama produk yang tampil di daftar, detail, dan keranjang (teks yang sama di semua halaman).
export class ProductComponent {
  productNameText(productName: string) {
    return $(`android=new UiSelector().text(${uiString(productName)})`);
  }
}

export default new ProductComponent();
