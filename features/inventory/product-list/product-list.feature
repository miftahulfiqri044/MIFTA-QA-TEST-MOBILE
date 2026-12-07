Feature: Daftar Produk

  @TC-006 @positive
  Scenario: Mengurutkan produk dari harga terendah
    Given pengguna sudah login dengan akun "valid"
    When pengguna mengurutkan produk dengan opsi "Price (low to high)"
    Then produk pertama adalah "Sauce Labs Onesie" dengan harga "$7.99"
    And seluruh produk terurut dari harga terendah

  @TC-018 @positive
  Scenario: Mengurutkan produk dari harga tertinggi
    Given pengguna sudah login dengan akun "valid"
    When pengguna mengurutkan produk dengan opsi "Price (high to low)"
    Then seluruh produk terurut dari harga tertinggi

  @TC-011 @positive @smoke
  Scenario: Menambahkan produk ke keranjang dari daftar produk
    Given pengguna sudah login dengan akun "valid"
    When pengguna menambahkan produk "Sauce Labs Backpack" ke keranjang
    Then badge keranjang menampilkan angka 1
    When pengguna membuka halaman keranjang
    Then keranjang menampilkan produk "Sauce Labs Backpack"
