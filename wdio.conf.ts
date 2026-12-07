import fs from 'node:fs';
import path from 'node:path';
import { browser, driver } from '@wdio/globals';
import allure from '@wdio/allure-reporter';

// Baca file .env (akun, nama device, lokasi APK). Diabaikan kalau file tidak ada.
try {
  process.loadEnvFile('.env');
} catch {
  // tanpa .env: pakai nilai default / environment sistem
}

const APP_PACKAGE = 'com.swaglabsmobileapp';
const APP_PATH = path.resolve(process.env.APP_PATH || 'apps/Android.SauceLabs.Mobile.Sample.app.2.7.1.apk');
const DEVICE_NAME = process.env.DEVICE_NAME || 'Android Emulator';

export const config: WebdriverIO.Config = {
  runner: 'local',
  tsConfigPath: './tsconfig.json',
  port: 4723,

  specs: ['./features/**/*.feature'],

  // satu emulator/device = satu sesi pada satu waktu
  maxInstances: 1,

  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': DEVICE_NAME,
      // UDID opsional: wajib diisi kalau lebih dari satu device terhubung (adb devices)
      ...(process.env.UDID ? { 'appium:udid': process.env.UDID } : {}),
      'appium:app': APP_PATH,
      'appium:appPackage': APP_PACKAGE,
      'appium:appActivity': 'com.swaglabsmobileapp.SplashActivity',
      'appium:autoGrantPermissions': true,
      'appium:newCommandTimeout': 240,
      // mesin/emulator lambat: beri waktu lebih untuk pasang server UiAutomator2 dan perintah adb
      'appium:uiautomator2ServerInstallTimeout': 60000,
      'appium:adbExecTimeout': 60000,
    },
  ],

  logLevel: 'info',
  bail: 0,
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  services: ['appium'],
  framework: 'cucumber',

  // Sesi Appium kadang mati di tengah spec (invalid session id): ulangi spec sekali dalam sesi baru.
  specFileRetries: 1,

  reporters: [
    'spec',
    ['allure', { outputDir: 'allure-results', disableWebdriverStepsReporting: true, useCucumberStepReporter: true }],
  ],

  cucumberOpts: {
    require: ['./step-definitions/**/*.ts'],
    backtrace: false,
    dryRun: false,
    failFast: false,
    failAmbiguousDefinitions: true,
    snippets: true,
    source: true,
    strict: true,
    tags: process.env.TAGS || '',
    // satu step seharusnya selesai jauh di bawah ini; auto-wait sudah 10 detik
    timeout: 30000,
    // skenario yang gagal diulang sekali. Allure mencatat percobaan ulang, jadi flakiness tetap terlihat.
    retry: Number(process.env.RETRY ?? 1),
    ignoreUndefinedDefinitions: false,
  },

  // Info environment untuk laporan Allure.
  onPrepare: function () {
    fs.mkdirSync('allure-results', { recursive: true });
    const info = [
      'Platform=Android',
      `Device=${DEVICE_NAME}`,
      `App=${path.basename(APP_PATH)}`,
      `Package=${APP_PACKAGE}`,
      `Node=${process.version}`,
    ];
    fs.writeFileSync(path.join('allure-results', 'environment.properties'), info.join('\n') + '\n');
  },

  beforeScenario: async function () {
    // mulai ulang aplikasi supaya setiap skenario dimulai dari layar login
    await driver.terminateApp(APP_PACKAGE);
    await driver.activateApp(APP_PACKAGE);
  },

  afterStep: async function (_step, _scenario, result) {
    if (result.passed) return;
    // sesi bisa sudah mati saat step gagal; jangan sampai lampiran menimbulkan error kedua
    try {
      const png = await browser.takeScreenshot();
      allure.addAttachment('Screenshot', Buffer.from(png, 'base64'), 'image/png');
      const source = await browser.getPageSource();
      allure.addAttachment('Page source', source, 'application/xml');
    } catch (error) {
      console.warn(`Gagal mengambil lampiran kegagalan: ${(error as Error).message}`);
    }
  },
};
