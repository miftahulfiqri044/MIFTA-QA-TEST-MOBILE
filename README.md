# MIFTA-QA-TEST-MOBILE

Test automation mobile (Android) untuk **Sauce Labs Sample App** dengan **WebdriverIO v10**, **Appium (UiAutomator2)**, **Cucumber (Gherkin)**, **TypeScript**, dan laporan **Allure**.

Project pendamping dari versi web ([mifta-qa-test](../MIFTA-QA-TEST-WEB/mifta-qa-test)) dengan struktur, penamaan, dan gaya penulisan yang sama.

> Semua perintah dijalankan dari folder ini (tempat `package.json` berada).

## Daftar isi

1. [Setup, instalasi dependensi, dan konfigurasi](#1-setup-instalasi-dependensi-dan-konfigurasi)
2. [Arsitektur dan panduan penulisan skrip](#2-arsitektur-dan-panduan-penulisan-skrip)
3. [Panduan menjalankan pengujian](#3-panduan-menjalankan-pengujian)
4. [Laporan Allure](#4-laporan-allure)
5. [Troubleshooting](#5-troubleshooting)
6. [Status yang diketahui](#6-status-yang-diketahui)

---

## 1. Setup, instalasi dependensi, dan konfigurasi

### 1.1 Prasyarat sistem

| Kebutuhan              | Versi                                                         | Cek                  |
| ---------------------- | ------------------------------------------------------------- | -------------------- |
| Node.js                | 22 atau lebih baru (memakai `process.loadEnvFile`)            | `node -v`            |
| npm                    | 10 atau lebih baru                                            | `npm -v`             |
| Java JDK               | 11 atau lebih baru (dibutuhkan `allure-commandline`)          | `java -version`      |
| Android SDK + emulator | `ANDROID_HOME` terisi                                         | `echo $ANDROID_HOME` |
| Appium                 | terpasang di npm project ini (service `@wdio/appium-service`) | otomatis             |

Beda dengan versi web: laporan memakai `allure-commandline` (Allure 2), jadi **Java dibutuhkan**.

### 1.2 Instalasi dari awal

```bash
# 1. Pasang semua dependensi (dari package.json)
npm install

# 2. Siapkan environment
cp .env.example .env     # lalu isi nilai akun di .env

# 3. Nyalakan emulator (lihat daftar AVD dengan: emulator -list-avds)
$ANDROID_HOME/emulator/emulator -avd Pixel_6

# 4. Pastikan device terbaca
adb devices
```

APK sudah ada di `apps/Android.SauceLabs.Mobile.Sample.app.2.7.1.apk` (package `com.swaglabsmobileapp`).

| Paket                                                | Fungsi                                                      |
| ---------------------------------------------------- | ----------------------------------------------------------- |
| `@wdio/cli`, `@wdio/local-runner`                    | Runner WebdriverIO                                          |
| `@wdio/cucumber-framework`                           | Menjalankan file `.feature` langsung (tanpa tahap generate) |
| `@wdio/appium-service`, `appium-uiautomator2-driver` | Menjalankan server Appium dan driver Android                |
| `@wdio/spec-reporter`                                | Ringkasan hasil di terminal                                 |
| `@wdio/allure-reporter`, `allure-commandline`        | Hasil mentah Allure dan CLI pembuat laporan                 |
| `expect-webdriverio`                                 | Matcher `expect(...)`                                       |
| `@wdio/globals`, `@types/node`                       | Global dan tipe TypeScript                                  |
| `typescript`                                         | Cek tipe (`npm run typecheck`)                              |
| `eslint`, `typescript-eslint`, `prettier`            | Lint dan format kode (`npm run lint`, `npm run format`)     |
| `appium`                                             | Server Appium (versi dikunci di `package.json`)             |

### 1.3 Isi file `.env`

File `.env` ada di `.gitignore`. `.env.example` ikut di git (nama variabel saja).

| Variabel                               | Default                                              | Dibaca oleh       | Fungsi                              |
| -------------------------------------- | ---------------------------------------------------- | ----------------- | ----------------------------------- |
| `DEVICE_NAME`                          | `Android Emulator`                                   | `wdio.conf.ts`    | Nama device pada capabilities       |
| `APP_PATH`                             | `apps/Android.SauceLabs.Mobile.Sample.app.2.7.1.apk` | `wdio.conf.ts`    | Lokasi APK                          |
| `TAGS`                                 | kosong                                               | `wdio.conf.ts`    | Filter tag Cucumber, mis. `@TC-001` |
| `VALID_USER`, `VALID_PASSWORD`         | tidak ada                                            | `support/akun.ts` | Akun `"valid"`                      |
| `LOCKED_USER`, `LOCKED_PASSWORD`       | tidak ada                                            | `support/akun.ts` | Akun `"terkunci"`                   |
| `WRONGPASS_USER`, `WRONGPASS_PASSWORD` | tidak ada                                            | `support/akun.ts` | Akun `"password salah"`             |

Akun yang dipakai adalah akun demo publik Sauce Labs. Jangan menulis kredensial di file `.feature`.

### 1.4 File konfigurasi utama

**`wdio.conf.ts`**

| Bagian                 | Nilai                                                            | Artinya                                 |
| ---------------------- | ---------------------------------------------------------------- | --------------------------------------- |
| `specs`                | `./features/**/*.feature`                                        | Lokasi skenario                         |
| `cucumberOpts.require` | `./step-definitions/**/*.ts`                                     | Lokasi kode step                        |
| `cucumberOpts.tags`    | `TAGS` dari `.env`                                               | Filter skenario                         |
| `capabilities`         | Android, UiAutomator2, `appium:app`, `appPackage`, `appActivity` | Aplikasi dan device yang diuji          |
| `maxInstances`         | `1`                                                              | Satu device = satu sesi pada satu waktu |
| `services`             | `appium`                                                         | Server Appium dijalankan otomatis       |
| `reporters`            | `spec`, `allure` (`allure-results/`)                             | Terminal dan Allure                     |
| `beforeScenario`       | `terminateApp` + `activateApp`                                   | Tiap skenario mulai dari layar login    |
| `afterStep`            | screenshot ke Allure saat step gagal                             | Bukti kegagalan                         |

**Script di `package.json`**

| Script                    | Kegunaan                                                     |
| ------------------------- | ------------------------------------------------------------ |
| `npm test`                | Jalankan semua skenario                                      |
| `npm run test:smoke`      | Hanya skenario bertag `@smoke` (TC-001, 007, 010, 011, 015)  |
| `npm run test:auth`       | Fitur login (TC-001 sampai TC-003, TC-013, TC-014)           |
| `npm run test:inventory`  | Daftar produk dan detail produk (TC-004, 006, 011, 012, 018) |
| `npm run test:navigation` | Side menu (TC-005, TC-015)                                   |
| `npm run test:cart`       | Keranjang (TC-007)                                           |
| `npm run test:checkout`   | Checkout (TC-008, 009, 010, 016, 017)                        |
| `npm run typecheck`       | Cek tipe TypeScript                                          |
| `npm run lint`            | ESLint                                                       |
| `npm run format:check`    | Cek format Prettier (`npm run format` untuk memperbaiki)     |
| `npm run inspector`       | Jalankan Appium Inspector untuk mencari locator (lihat 2.4)  |
| `npm run report:generate` | `allure-results/` menjadi `allure-report/`                   |
| `npm run report:open`     | Buka laporan di browser                                      |
| `npm run report`          | Generate lalu buka                                           |
| `npm run clean`           | Hapus `allure-results` dan `allure-report`                   |

---

## 2. Arsitektur dan panduan penulisan skrip

### 2.1 Alur kerja satu skenario

```
login.feature  ──wdio──>  login.steps.ts  ──>  LoginPage.ts  ──Appium──>  emulator / device
 (kalimat)                (+ expect)           (locator + aksi)
```

1. WebdriverIO membaca file `.feature` dan mencocokkan tiap kalimat dengan step di `step-definitions/`.
2. Step memanggil Page Object (locator dan aksi).
3. Hasil dicek dengan `expect()` **di step**.

### 2.2 Struktur direktori

```
MIFTA-QA-TEST-MOBILE/
├── README.md                  dokumen ini
├── apps/                      file APK
├── features/                  skenario Gherkin (.feature)
│   ├── auth/login/
│   ├── cart/cart/
│   ├── checkout/checkout-information/
│   ├── checkout/checkout-overview/
│   ├── inventory/product-detail/
│   ├── inventory/product-list/
│   └── navigation/side-menu/
├── step-definitions/          kode step, struktur mengikuti features/
│   └── common/                step lintas fitur (login prasyarat, buka keranjang, badge)
├── pages/                     Page Object (locator + aksi)
│   ├── auth/login/LoginPage.ts
│   ├── cart/cart/CartPage.ts
│   ├── checkout/checkout-information/CheckoutInformationPage.ts
│   ├── checkout/checkout-overview/CheckoutOverviewPage.ts
│   ├── checkout/checkout-complete/CheckoutCompletePage.ts
│   ├── inventory/product-detail/ProductDetailPage.ts
│   ├── inventory/product-list/ProductListPage.ts
│   └── components/            komponen UI bersama
│       ├── HeaderComponent.ts
│       ├── ProductComponent.ts   nama produk (sama di daftar, detail, keranjang)
│       └── SideMenuComponent.ts
├── support/akun.ts            pemetaan nama akun ke variabel .env
├── support/selector.ts        escape teks untuk UiSelector dan XPath
├── data/                      data pendukung
├── docs/penamaan.md           standar penamaan
├── allure-results/            DIBUAT OTOMATIS: hasil mentah Allure
├── allure-report/             DIBUAT OTOMATIS: laporan Allure
├── wdio.conf.ts               konfigurasi WebdriverIO + Appium
├── tsconfig.json
├── eslint.config.mjs, .prettierrc.json   lint dan format
├── package.json
├── .env.example               contoh environment
└── .env                       environment lokal (tidak di git)
```

| Folder                              | Fungsi                                                              | Masuk git? |
| ----------------------------------- | ------------------------------------------------------------------- | ---------- |
| `features/`                         | Skenario yang bisa dibaca QA, PM, dan developer tanpa perlu coding  | Ya         |
| `step-definitions/`                 | Kode yang dijalankan saat sebuah kalimat skenario ditemukan         | Ya         |
| `pages/`                            | Satu class per halaman. Perubahan tampilan cukup diperbaiki di sini | Ya         |
| `support/`                          | File pendukung (`akun.ts`, `selector.ts`)                           | Ya         |
| `allure-results/`, `allure-report/` | Hasil run dan laporan                                               | Tidak      |

### 2.3 Standar penulisan tiap lapisan

Aturan lengkap ada di [docs/penamaan.md](docs/penamaan.md). Ringkasnya:

#### a. `features/*.feature`

- Keyword Gherkin **bahasa Inggris** (`Feature`, `Scenario`, `Given`, `When`, `Then`, `And`). Isi langkah dan judul **bahasa Indonesia**.
- Tiap skenario punya tag `@TC-xxx` dan `@positive` atau `@negative`.
- Akun diacu dengan **nama** (`"valid"`, `"terkunci"`), bukan username dan password.

Contoh asli, [login.feature](features/auth/login/login.feature):

```gherkin
@TC-002 @negative
Scenario: Login gagal menggunakan akun yang terkunci
  Given pengguna berada di halaman login
  When pengguna login dengan akun "terkunci"
  Then muncul pesan error "Sorry, this user has been locked out."
  And pengguna tetap berada di halaman login
```

Daftar skenario saat ini:

| Tag       | Jenis    | Feature                         | Skenario                                                             |
| --------- | -------- | ------------------------------- | -------------------------------------------------------------------- |
| `@TC-001` | positive | `auth/login`                    | Login berhasil menggunakan kredensial valid                          |
| `@TC-002` | negative | `auth/login`                    | Login gagal menggunakan akun yang terkunci                           |
| `@TC-003` | negative | `auth/login`                    | Login gagal menggunakan password yang salah                          |
| `@TC-004` | positive | `inventory/product-detail`      | Membuka halaman detail produk dari halaman katalog                   |
| `@TC-005` | positive | `navigation/side-menu`          | Membuka halaman eksternal melalui side menu                          |
| `@TC-006` | positive | `inventory/product-list`        | Mengurutkan produk dari harga terendah                               |
| `@TC-007` | positive | `cart/cart`                     | Menghapus produk dari keranjang menggunakan tombol Remove            |
| `@TC-008` | negative | `checkout/checkout-information` | Melanjutkan checkout dengan formulir data pembeli kosong             |
| `@TC-009` | positive | `checkout/checkout-information` | Melanjutkan checkout dengan formulir terisi, sampai halaman overview |
| `@TC-010` | positive | `checkout/checkout-overview`    | Menyelesaikan pesanan dari halaman overview checkout                 |
| `@TC-011` | positive | `inventory/product-list`        | Menambahkan produk ke keranjang dari daftar produk                   |
| `@TC-012` | positive | `inventory/product-detail`      | Kembali ke daftar produk dari halaman detail                         |
| `@TC-013` | negative | `auth/login`                    | Login gagal ketika username dikosongkan                              |
| `@TC-014` | negative | `auth/login`                    | Login gagal ketika password dikosongkan                              |
| `@TC-015` | positive | `navigation/side-menu`          | Logout melalui side menu                                             |
| `@TC-016` | negative | `checkout/checkout-information` | Melanjutkan checkout tanpa mengisi last name                         |
| `@TC-017` | negative | `checkout/checkout-information` | Melanjutkan checkout tanpa mengisi postal code                       |
| `@TC-018` | positive | `inventory/product-list`        | Mengurutkan produk dari harga tertinggi                              |

Nomor dan judul TC-001 sampai TC-009 **sama dengan versi web** (TC-006 dan TC-009 kini dipecah, sehingga sebagian langkahnya pindah ke TC-010 dan TC-011); TC-010 sampai TC-018 khusus versi mobile. Perbedaannya pada data dan hal khas mobile: produk yang dipakai di TC-007 sampai TC-011 adalah "Sauce Labs Backpack" (produk pertama di daftar, tanpa scroll), dan TC-005 memastikan menu About membuka browser Chrome (aplikasi mobile membuka `https://saucelabs.com/` di luar app, bukan di tab yang sama).

Skenario di luar login memulai dengan prasyarat `pengguna sudah login dengan akun "valid"` (didefinisikan di `step-definitions/common/common.steps.ts`, bersama step lintas fitur lain). Satu skenario menguji satu perilaku; hindari menggabungkan beberapa alur dalam satu skenario. Satu kalimat step cukup didefinisikan **sekali**.

#### b. `pages/*.ts` (Page Object)

- Satu class per halaman, nama file = nama class (`LoginPage` di `LoginPage.ts`).
- Isinya hanya getter locator (berakhiran jenis elemen: `loginButton`, `usernameField`) dan method aksi berawalan kata kerja (`login()`, `addToCart()`).
- **Tidak ada `expect()`** di Page Object.
- Strategi locator Android, urut prioritas: accessibility id (`~test-LOGIN`), UiSelector (`android=new UiSelector()...`), resource-id. **Hindari XPath**.
- XPath hanya dipakai bila tidak ada pilihan lain, dengan komentar alasannya. Saat ini hanya untuk tombol "ADD TO CART" dan "REMOVE" per produk, karena tombol itu tidak membawa nama produk dan hanya terhubung lewat kartu produknya.

Awalan di depan string `$()` menentukan **cara** WebdriverIO mencari elemen:

| Penulisan                                        | Artinya                                                                   |
| ------------------------------------------------ | ------------------------------------------------------------------------- |
| `$('~test-LOGIN')`                               | accessibility id (`content-desc` di Android). Tanda `~` adalah penandanya |
| `$('android=new UiSelector().text("PRODUCTS")')` | UiAutomator: cari lewat text, description, dan lainnya                    |
| `$('//android.widget...')`                       | XPath (diawali `//`), dihindari                                           |
| `$('#id')` / `$('.class')`                       | CSS, hanya untuk web, **tidak berlaku di mobile**                         |

Tanpa `~`, `$('test-LOGIN')` dianggap selector CSS dan elemen tidak ketemu.

Contoh asli, [LoginPage.ts](pages/auth/login/LoginPage.ts):

```ts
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

  async login(username: string, password: string): Promise<void> {
    await this.usernameField.setValue(username);
    await this.passwordField.setValue(password);
    await this.loginButton.click();
  }
}

export default new LoginPage();
```

Getter dipakai (bukan properti di constructor) karena elemen WebdriverIO baru dicari saat dipakai.

#### c. `step-definitions/*.steps.ts`

- Penghubung antara kalimat Gherkin dan Page Object. **Seluruh `expect()` ditulis di sini.**
- `Given`, `When`, `Then` diimpor dari `@wdio/cucumber-framework`.
- Parameter `{string}` dan `{int}` menyusul sebagai argumen fungsi.

Satu skenario lengkap, dari kalimat sampai kode (`login.feature` dan `login.steps.ts`):

```gherkin
Given pengguna berada di halaman login
When pengguna login dengan akun "terkunci"
Then muncul pesan error "Sorry, this user has been locked out."
```

```ts
Given('pengguna berada di halaman login', async () => {
  await expect(loginPage.loginButton).toBeDisplayed();
});

When('pengguna login dengan akun {string}', async (namaAkun: string) => {
  const { username, password } = ambilAkun(namaAkun); // dari .env lewat support/akun.ts
  await loginPage.login(username, password);
});

Then('muncul pesan error {string}', async (message: string) => {
  await expect(loginPage.errorMessage).toHaveText(expect.stringContaining(message));
});
```

Teks di dalam `Given(...)`, `When(...)`, `Then(...)` harus **sama persis** dengan kalimat di `.feature`. Bagian `{string}` mengambil teks di dalam tanda kutip.

#### d. `support/akun.ts`

Memetakan **nama akun** di `.feature` ke variabel di `.env`:

```ts
const akun = {
  valid: { user: 'VALID_USER', password: 'VALID_PASSWORD' },
  terkunci: { user: 'LOCKED_USER', password: 'LOCKED_PASSWORD' },
  'password salah': { user: 'WRONGPASS_USER', password: 'WRONGPASS_PASSWORD' },
};
```

Untuk menambah akun baru: tambah satu baris di sini, dua variabel di `.env` dan `.env.example`, lalu pakai namanya di `.feature`.

### 2.4 Cara mendapatkan locator

Locator mobile dicari lewat **Appium Inspector** (plugin `inspector`, sudah terpasang di Appium lokal).

1. Nyalakan emulator, pastikan `adb devices` menampilkan device.
2. Jalankan Inspector (terminal tertahan sampai `Ctrl+C`):
   ```bash
   npm run inspector
   ```
3. Buka http://localhost:4723/inspector di browser.
4. Isi capabilities, lalu **Start Session**:
   ```json
   {
     "platformName": "Android",
     "appium:automationName": "UiAutomator2",
     "appium:appPackage": "com.swaglabsmobileapp",
     "appium:appActivity": "com.swaglabsmobileapp.SplashActivity",
     "appium:noReset": true
   }
   ```
5. Klik elemen di layar, lihat atributnya (`content-desc`, `text`, `resource-id`), lalu salin ke Page Object sesuai prioritas di [docs/penamaan.md](docs/penamaan.md): accessibility id, lalu UiSelector, lalu resource-id. Hindari XPath.

Hal yang perlu diingat:

- **Hentikan Inspector sebelum `npm test`.** Keduanya memakai port 4723 dan satu device.
- Elemen yang **tidak muncul** di Inspector biasanya ada di luar layar. Scroll dulu di emulator, atau pakai `UiScrollable` (contoh di `ProductDetailPage.ts`).
- Alternatif tanpa Inspector: `adb shell uiautomator dump /sdcard/ui.xml && adb pull /sdcard/ui.xml /tmp/ui.xml`.

### 2.5 Menambah fitur baru

1. **Feature**: `features/<modul>/<menu>/<nama>.feature` dengan tag `@TC-xxx`.
2. **Page Object**: `pages/<modul>/<menu>/<Nama>Page.ts` (locator dan aksi, tanpa `expect`).
3. **Step**: `step-definitions/<modul>/<menu>/<nama>.steps.ts`, `expect()` ditulis di sini.
4. **Jalankan**: `npm test` atau `TAGS=@TC-004 npm test`.
5. Kalau perlu akun baru: tambah di `support/akun.ts`, `.env`, dan `.env.example`.

Tidak ada tahap `bddgen` seperti di versi web: WebdriverIO membaca file `.feature` secara langsung.

---

## 3. Panduan menjalankan pengujian

Pastikan emulator menyala dan `adb devices` menampilkan device berstatus `device`.

| Tujuan             | Perintah                                                             |
| ------------------ | -------------------------------------------------------------------- |
| Semua skenario     | `npm test`                                                           |
| Satu fitur         | `npm run test:auth` atau `npm run test:cart`                         |
| Satu file          | `npx wdio run wdio.conf.ts --spec features/auth/login/login.feature` |
| Satu tag           | `TAGS=@TC-001 npm test`                                              |
| Beberapa tag       | `TAGS="@TC-001 or @TC-002" npm test`                                 |
| Hanya yang negatif | `TAGS=@negative npm test`                                            |
| Tanpa tag tertentu | `TAGS="not @wip" npm test`                                           |

Server Appium dijalankan dan dihentikan otomatis oleh `@wdio/appium-service`.

---

## 4. Laporan Allure

Menjalankan tes mengisi `allure-results/` (hasil mentah). Laporan HTML dibuat terpisah:

```bash
npm run report            # generate lalu buka (terminal tertahan sampai Ctrl+C)
```

Atau terpisah: `npm run report:generate`, lalu `npm run report:open`.

- Screenshot dilampirkan otomatis ke Allure **hanya untuk step yang gagal**.
- `allure-results/` menumpuk dari run ke run. Jalankan `npm run clean` sebelum run baru kalau ingin laporan bersih.
- `report:open` menjalankan server lokal, jadi jalankan di terminal tersendiri.

---

## 5. Troubleshooting

| Masalah                                           | Penyebab dan solusi                                                                                          |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `invalid session id` / skenario saling bentrok    | Dua sesi jalan di satu device. `maxInstances` harus `1` (sudah diatur).                                      |
| `adb devices` kosong                              | Emulator belum menyala. Jalankan `$ANDROID_HOME/emulator/emulator -avd <nama>`.                              |
| `ANDROID_HOME` tidak ditemukan                    | Isi `ANDROID_HOME` dan `ANDROID_SDK_ROOT` ke folder Android SDK.                                             |
| `Akun "..." tidak dikenal`                        | Nama akun di `.feature` tidak ada di `support/akun.ts`.                                                      |
| `... belum diisi di file .env`                    | Salin `.env.example` ke `.env` dan isi nilainya.                                                             |
| `element wasn't found` pada tombol di bawah layar | Elemen belum ada di hierarchy karena di luar layar. Pakai `UiScrollable` (contoh di `ProductDetailPage.ts`). |
| Skenario berikutnya mulai dari halaman yang salah | State app terbawa. Hook `beforeScenario` di `wdio.conf.ts` me-restart app.                                   |
| `allure: command not found` / Java error          | Pakai `npm run report`, dan pastikan Java terpasang.                                                         |
| `Missing step definitions` / `Undefined`          | Kalimat di `.feature` tidak sama persis dengan teks di step.                                                 |

---

## 6. Status yang diketahui

- 18 skenario (TC-001 sampai TC-018), semuanya lulus di emulator Pixel_6 (Android) pada run terakhir.
- Skenario yang gagal diulang sekali (`retry: 1`, ubah lewat `RETRY=0 npm test`). Laporan Allure menandai skenario yang lulus setelah diulang. TC-007 pernah sesekali butuh ulang karena klik Remove tidak teregistrasi saat layar keranjang masih beranimasi; perlu dipantau.
- Hanya Android. iOS belum dicakup.
- TC-005 hanya memastikan Chrome terbuka (`com.android.chrome`), belum memeriksa alamat di address bar, karena Chrome bisa menampilkan layar first-run yang butuh persetujuan pengguna.
- Pengecekan urutan harga (TC-006, TC-018) membaca seluruh daftar dengan scroll. Pengecekan "produk pertama" harus dilakukan sebelum itu karena daftar berakhir di posisi paling bawah.
- Belum ada CI (GitHub Actions). Emulator di CI butuh setup tersendiri. Suite cepat untuk CI: `npm run test:smoke` (tag `@smoke`).
- Kualitas kode: `npm run typecheck`, `npm run lint`, `npm run format:check`.

## Rencana berikutnya

- Menambah skenario: user khusus (`problem_user`, `performance_glitch_user`), keranjang multi-produk, cancel checkout, verifikasi total di overview.
- CI dengan emulator.
