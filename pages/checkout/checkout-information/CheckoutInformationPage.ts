import { $ } from '@wdio/globals';

export class CheckoutInformationPage {
  get pageTitle() {
    return $('android=new UiSelector().text("CHECKOUT: INFORMATION")');
  }

  get firstNameField() {
    return $('~test-First Name');
  }

  get lastNameField() {
    return $('~test-Last Name');
  }

  get postalCodeField() {
    return $('~test-Zip/Postal Code');
  }

  get continueButton() {
    return $('~test-CONTINUE');
  }

  get errorMessage() {
    return $(
      'android=new UiSelector().description("test-Error message").childSelector(new UiSelector().className("android.widget.TextView"))',
    );
  }

  // kolom yang nilainya kosong dibiarkan tidak diisi
  async continueWith(firstName: string, lastName: string, postalCode: string): Promise<void> {
    if (firstName) await this.firstNameField.setValue(firstName);
    if (lastName) await this.lastNameField.setValue(lastName);
    if (postalCode) await this.postalCodeField.setValue(postalCode);
    await this.continueButton.click();
  }
}

export default new CheckoutInformationPage();
