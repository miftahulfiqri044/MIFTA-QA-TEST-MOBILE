Feature: Side Menu

  @TC-005 @positive
  Scenario: Membuka halaman eksternal melalui side menu
    Given pengguna sudah login dengan akun "valid"
    When pengguna membuka side menu
    Then menu "About" tampil di side menu
    When pengguna memilih menu "About"
    Then halaman tujuan dibuka di browser

  @TC-015 @positive @smoke
  Scenario: Logout melalui side menu
    Given pengguna sudah login dengan akun "valid"
    When pengguna membuka side menu
    And pengguna memilih menu "Logout"
    Then pengguna diarahkan ke halaman login
