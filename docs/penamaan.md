# Standar Penamaan dan Struktur Folder

Tujuan: semua orang menamai hal yang sama dengan cara yang sama, sehingga kode mudah dicari dan dibaca. Standar ini **sama dengan versi web**, hanya strategi locator yang disesuaikan untuk mobile.

## Ringkasan cepat

| Objek                     | Format                          | Contoh                              |
| ------------------------- | ------------------------------- | ----------------------------------- |
| Folder                    | kebab-case                      | `auth`, `product-list`              |
| File feature              | kebab-case + `.feature`         | `login.feature`                     |
| File step                 | kebab-case + `.steps.ts`        | `login.steps.ts`                    |
| File Page Object          | PascalCase + `Page.ts`          | `LoginPage.ts`                      |
| File support              | kebab-case                      | `akun.ts`                           |
| Class                     | PascalCase                      | `LoginPage`                         |
| Locator (getter)          | camelCase + jenis elemen        | `usernameField`, `loginButton`      |
| Method aksi               | camelCase, diawali kata kerja   | `login()`, `addToCart()`            |
| Method pengecekan boolean | diawali `is` / `has`            | `isLoggedIn()`                      |
| Variabel dan parameter    | camelCase                       | `productName`                       |
| Konstanta                 | UPPER_SNAKE_CASE                | `APP_PACKAGE`                       |
| Tag Gherkin               | `@TC-xxx` dan jenis huruf kecil | `@TC-001`, `@positive`, `@negative` |

---

## 1. Struktur folder

```text
features/<modul>/<menu>/<nama>.feature
step-definitions/<modul>/<menu>/<nama>.steps.ts
pages/<modul>/<menu>/<Nama>Page.ts
```

- `<modul>` adalah kelompok besar fitur (`auth`, `inventory`, `cart`). `<menu>` adalah halaman atau menu di dalamnya.
- `step-definitions/` selalu mengikuti struktur `features/`.
- Nama `feature`, `steps`, dan `Page` untuk satu menu memakai **satu akar nama** (`product-list` / `ProductList`).
- Folder huruf kecil, kata dipisah tanda hubung. Tanpa spasi dan karakter khusus.
- Nama folder, file, class, dan locator memakai **bahasa Inggris**. Isi skenario Gherkin memakai **bahasa Indonesia**.
- `support/` untuk file pendukung, `data/` untuk data tes, `docs/` untuk dokumentasi.
- `pages/components/` untuk komponen UI yang dipakai banyak halaman. Nama file berakhiran `Component` (`HeaderComponent.ts`), bukan `Page`.
- `step-definitions/common/` untuk step yang dipakai lintas fitur (mis. prasyarat login). Step milik satu halaman tetap di folder halamannya.

Satu file = satu hal. Jangan menaruh dua Page Object dalam satu file.

Teks dinamis (nama produk, opsi menu) **wajib** disisipkan ke selector lewat `uiString()` / `xpathString()` dari `support/selector.ts`, bukan `${...}` mentah, supaya tanda kutip tidak merusak selector.

---

## 2. Class dan method

- Page Object: PascalCase, berakhiran `Page`, nama class sama dengan nama file.
- Method aksi diawali kata kerja, dari sudut pandang pengguna: `login(username, password)`, `addToCart()`, `openCart()`. Hindari `doLogin()`, `click1()`.
- Pengecekan boolean: `is...` atau `has...`. Mengambil nilai: `get...`.
- **Assertion (`expect`) ditulis di step, bukan di Page Object.**
- Page Object diekspor sebagai instance: `export default new LoginPage();`.
- Awalan `~` pada `$('~test-LOGIN')` berarti accessibility id. Tanpa `~`, string dianggap selector CSS (web) dan elemen tidak ketemu.

---

## 3. Penamaan locator

### Rumus

```
<nama-bermakna><Jenis elemen>
```

Nama menjelaskan **fungsi elemen**, akhiran menjelaskan **jenis elemen**.

| Jenis elemen           | Akhiran        | Contoh                           |
| ---------------------- | -------------- | -------------------------------- |
| Kolom input teks       | `Field`        | `usernameField`, `passwordField` |
| Tombol                 | `Button`       | `loginButton`, `addToCartButton` |
| Ikon                   | `Icon`         | `cartIcon`, `menuIcon`           |
| Teks biasa             | `Text`         | `firstProductNameText`           |
| Judul halaman          | `Title`        | `pageTitle`                      |
| Pesan error            | `ErrorMessage` | `errorMessage`                   |
| Gambar                 | `Image`        | `productImage`                   |
| Daftar (banyak elemen) | bentuk jamak   | `cartItems`, `productCards`      |
| Item dalam daftar      | `Item`         | `cartItem`                       |
| Badge / penghitung     | `Badge`        | `cartBadge`                      |

### Aturan

1. Nama menjelaskan fungsi, bukan lokasi atau tampilan (`loginButton`, bukan `blueButton`).
2. Selalu pakai akhiran jenis elemen (`usernameField`, bukan `username`).
3. Daftar elemen pakai bentuk jamak (`cartItems`).
4. Satu elemen = satu locator.
5. Jangan menyimpan nilai teks di locator. Nilai dicek lewat `expect` di step.
6. Elemen yang dicari berdasarkan nama dibuat sebagai method yang mengembalikan elemen, mis. `productCard(productName)`.

### Urutan prioritas strategi locator (Android)

1. **Accessibility id** (`~test-LOGIN`, dari `content-desc`)
2. **UiSelector** (`android=new UiSelector().text("PRODUCTS")`, `.description(...)`)
3. **resource-id** (`android=new UiSelector().resourceId("...")`)
4. **UiScrollable** untuk elemen di luar layar (`...scrollIntoView(...)`)
5. **XPath: dihindari.** Pakai hanya bila tidak ada pilihan lain, dan beri komentar alasannya.

Cari elemen seperti pengguna melihatnya. Untuk mengecek locator, pakai Appium Inspector atau dump `getPageSource()`.

---

## 4. Penamaan Gherkin

### Feature dan skenario

- Keyword memakai bahasa Inggris. **Jangan** memakai `# language: id`.
- Judul `Feature:` singkat, satu frasa.
- Judul `Scenario:` menjelaskan kondisi dan hasil: `Login gagal menggunakan akun yang terkunci`. Hindari `Test 1`, `Cek login`.

### Step

- Sudut pandang pengguna, kalimat utuh, huruf kecil di awal.
- Nilai yang berubah-ubah jadi parameter: `{string}`, `{int}`.
- Akun diacu dengan **nama** (`"valid"`, `"terkunci"`). Nilai asli di `.env`.
- Tidak menyebut elemen teknis (`id`, `xpath`, `content-desc`) di kalimat step.
- Satu kalimat step hanya didefinisikan **sekali** dan dipakai ulang.

| Keyword | Dipakai untuk               | Contoh                                   |
| ------- | --------------------------- | ---------------------------------------- |
| `Given` | kondisi awal                | `pengguna berada di halaman login`       |
| `When`  | aksi pengguna               | `pengguna login dengan akun "..."`       |
| `Then`  | hasil yang diharapkan       | `muncul pesan error "..."`               |
| `And`   | lanjutan keyword sebelumnya | `pengguna tetap berada di halaman login` |

### Tag

Setiap skenario wajib punya `@TC-xxx` (tiga digit, urut) dan satu tag jenis `@positive` atau `@negative`:

```gherkin
@TC-001 @positive
Scenario: Login berhasil menggunakan kredensial valid
```

Tag tambahan yang boleh dipakai: `@smoke`, `@regression`, `@wip`. Filter saat run: `TAGS=@TC-001 npm test`. `@smoke` menandai skenario inti yang cepat dan stabil; jalankan dengan `npm run test:smoke`.

Satu skenario menguji **satu perilaku**. Alur panjang dipecah dan prasyaratnya disiapkan lewat `Given`.

---

## 5. Penamaan data

- File di `data/`: kebab-case sesuai isi, kunci JSON camelCase.
- Jangan menyimpan password atau token asli di repo. Data rahasia lewat `.env`.
- Akun disimpan sebagai variabel `.env` berpola `<JENIS>_USER` dan `<JENIS>_PASSWORD` (`VALID_USER`, `LOCKED_PASSWORD`). `.env.example` hanya berisi nama variabel.

---

## 6. Checklist sebelum commit

- [ ] Nama folder kebab-case dan `step-definitions/` mengikuti `features/`.
- [ ] Nama file sesuai jenisnya (`.feature`, `.steps.ts`, `...Page.ts`).
- [ ] Semua locator berakhiran jenis elemen.
- [ ] Method aksi diawali kata kerja.
- [ ] Tidak ada nama seperti `button1`, `test1`, `temp`.
- [ ] Locator hanya ada di Page Object, `expect` hanya ada di step.
- [ ] Tidak ada XPath tanpa alasan.
- [ ] Setiap skenario punya `@TC-xxx` dan `@positive` atau `@negative`.
- [ ] Keyword Gherkin bahasa Inggris, tanpa `# language: id`.
- [ ] Tidak ada username atau password asli di file `.feature`.
- [ ] `npm run typecheck`, `npm run lint`, dan `npm run format:check` bersih.
- [ ] `npm test` lulus di emulator.
