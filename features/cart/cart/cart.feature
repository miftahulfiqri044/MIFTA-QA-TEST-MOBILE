Feature: Keranjang Belanja

  @TC-007 @positive @smoke
  Scenario: Menghapus produk dari keranjang menggunakan tombol Remove
    Given pengguna sudah login dengan akun "valid"
    And produk "Sauce Labs Backpack" sudah ada di keranjang
    When pengguna membuka halaman keranjang
    And pengguna menghapus produk "Sauce Labs Backpack" dari keranjang
    Then produk "Sauce Labs Backpack" tidak ada di keranjang
    And keranjang kosong
    And badge keranjang tidak tampil
