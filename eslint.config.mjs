import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['node_modules/', 'allure-results/', 'allure-report/', 'apps/'] },
  ...tseslint.configs.recommended,
  {
    rules: {
      // aturan proyek: tidak ada browser.pause() / sleep
      'no-restricted-properties': [
        'error',
        { object: 'browser', property: 'pause', message: 'Pakai auto-wait atau waitUntil, bukan pause().' },
        { object: 'driver', property: 'pause', message: 'Pakai auto-wait atau waitUntil, bukan pause().' },
      ],
    },
  },
);
