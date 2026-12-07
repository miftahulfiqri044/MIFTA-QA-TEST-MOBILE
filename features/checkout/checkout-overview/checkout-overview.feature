Feature: Checkout - Overview Pesanan

  @TC-010 @positive @smoke
  Scenario: Menyelesaikan pesanan dari halaman overview checkout
    Given pengguna sudah login dengan akun "valid"
    And produk "Sauce Labs Backpack" sudah ada di keranjang
    And pengguna membuka halaman keranjang
    And pengguna menekan tombol Checkout
    And pengguna melanjutkan checkout dengan first name "Miftah", last name "Fiqri", dan postal code "12345"
    When pengguna menekan tombol Finish
    Then pengguna diarahkan ke halaman checkout complete
    And badge keranjang tidak tampil
