import { $ } from '@wdio/globals';

export class LoginPage {
  get usernameField() {
    return $('~test-Username');
  }

  get passwordField() {
    return $('~test-Password');
  }

  get loginButton() {
    return $('~test-LOGIN');
  }

  get errorMessage() {
    return $(
      'android=new UiSelector().description("test-Error message").childSelector(new UiSelector().className("android.widget.TextView"))',
    );
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameField.setValue(username);
    await this.passwordField.setValue(password);
    await this.loginButton.click();
  }
}

export default new LoginPage();
