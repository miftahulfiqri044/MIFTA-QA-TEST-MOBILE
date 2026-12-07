import { $ } from '@wdio/globals';

export class SideMenuComponent {
  // label di aplikasi huruf besar (ABOUT, LOGOUT), jadi nama menu disamakan
  menuItem(menuName: string) {
    return $(`~test-${menuName.toUpperCase()}`);
  }

  async selectMenu(menuName: string): Promise<void> {
    await this.menuItem(menuName).click();
  }
}

export default new SideMenuComponent();
