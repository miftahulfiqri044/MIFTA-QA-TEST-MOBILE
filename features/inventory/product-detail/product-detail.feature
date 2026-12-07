Feature: Detail Produk

  @TC-004 @positive
  Scenario: Membuka halaman detail produk dari halaman katalog
    Given pengguna sudah login dengan akun "valid"
    When pengguna membuka detail produk "Sauce Labs Backpack"
    Then halaman detail menampilkan judul "Sauce Labs Backpack" dan harga "$29.99"
    And halaman detail menampilkan deskripsi produk

  @TC-012 @positive
  Scenario: Kembali ke daftar produk dari halaman detail
    Given pengguna sudah login dengan akun "valid"
    And pengguna membuka detail produk "Sauce Labs Backpack"
    When pengguna kembali ke daftar produk
    Then pengguna diarahkan ke halaman produk
