## End-to-end tests (WebdriverIO v10)

- Docs: https://webdriver.io/llms.txt - fetch the relevant page as Markdown (append `.md`) before using an API you are not sure about. Do not use APIs from WebdriverIO v8 or older.
- Mobile (Android) app tests with Cucumber + Appium. Read `README.md` and `docs/penamaan.md` before adding or changing tests; follow their structure and naming.
- Config: `wdio.conf.ts`. Features: `features/<modul>/<menu>/*.feature`. Steps: `step-definitions/<modul>/<menu>/*.steps.ts`. Page objects: `pages/<modul>/<menu>/*Page.ts`. Accounts come from `.env` via `support/akun.ts`.
- Gherkin keywords in English, scenario text in Indonesian, every scenario tagged `@TC-xxx` and `@positive` or `@negative`. `expect()` only in steps, locators only in page objects.
- An Android emulator must be running (`adb devices`) before any run.
- Run all tests: `npm test` (same as `npx wdio run wdio.conf.ts`)
- Run a single spec: `npx wdio run wdio.conf.ts --spec features/auth/login/login.feature`; by tag: `TAGS=@TC-001 npm test`
- Tests are async: always `await` commands, e.g. `await $('button').click()`. Never use the removed sync mode.
- Prefer Android selectors in this order: accessibility id (`$('~test-LOGIN')`), then `android=new UiSelector()...`, then resource-id. Avoid XPath.
- Rely on auto-waiting and `expect-webdriverio` matchers (`await expect($('h1')).toHaveText('Welcome')`) instead of `browser.pause()`.
- To explore the app or verify a selector, use the `wdio-mcp` MCP server.
- To drive the app from the shell, follow `.agents/skills/wdio-session/SKILL.md` (`npx wdio session`).
- When a test fails, read the DevTools trace in `test-results/` (see `transcript.md`) before changing code.
