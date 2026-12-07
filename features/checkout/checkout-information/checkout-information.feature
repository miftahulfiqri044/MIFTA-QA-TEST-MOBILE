Feature: Checkout - Informasi Pembeli

  @TC-008 @negative
  Scenario: Melanjutkan checkout dengan formulir data pembeli kosong
    Given pengguna sudah login dengan akun "valid"
    And produk "Sauce Labs Backpack" sudah ada di keranjang
    And pengguna membuka halaman keranjang
    When pengguna menekan tombol Checkout
    And pengguna melanjutkan checkout dengan first name "", last name "", dan postal code ""
    Then pengguna tetap berada di halaman informasi checkout
    And muncul pesan error checkout "First Name is required"

  @TC-016 @negative
  Scenario: Melanjutkan checkout tanpa mengisi last name
    Given pengguna sudah login dengan akun "valid"
    And produk "Sauce Labs Backpack" sudah ada di keranjang
    And pengguna membuka halaman keranjang
    When pengguna menekan tombol Checkout
    And pengguna melanjutkan checkout dengan first name "Miftah", last name "", dan postal code "12345"
    Then pengguna tetap berada di halaman informasi checkout
    And muncul pesan error checkout "Last Name is required"

  @TC-017 @negative
  Scenario: Melanjutkan checkout tanpa mengisi postal code
    Given pengguna sudah login dengan akun "valid"
    And produk "Sauce Labs Backpack" sudah ada di keranjang
    And pengguna membuka halaman keranjang
    When pengguna menekan tombol Checkout
    And pengguna melanjutkan checkout dengan first name "Miftah", last name "Fiqri", dan postal code ""
    Then pengguna tetap berada di halaman informasi checkout
    And muncul pesan error checkout "Postal Code is required"

  @TC-009 @positive
  Scenario: Melanjutkan checkout dengan formulir data pembeli terisi
    Given pengguna sudah login dengan akun "valid"
    And produk "Sauce Labs Backpack" sudah ada di keranjang
    And pengguna membuka halaman keranjang
    When pengguna menekan tombol Checkout
    And pengguna melanjutkan checkout dengan first name "Miftah", last name "Fiqri", dan postal code "12345"
    Then pengguna diarahkan ke halaman overview checkout
    And overview checkout menampilkan produk "Sauce Labs Backpack"
