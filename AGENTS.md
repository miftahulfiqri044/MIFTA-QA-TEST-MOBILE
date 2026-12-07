## End-to-end tests (WebdriverIO v10)

- Docs: https://webdriver.io/llms.txt - fetch the relevant page as Markdown (append `.md`) before using an API you are not sure about. Do not use APIs from WebdriverIO v8 or older.
- Mobile (Android) app tests with Cucumber + Appium. Read `README.md` and `docs/penamaan.md` before adding or changing tests; follow their structure and naming.
- Config: `wdio.conf.ts`. Features: `features/<modul>/<menu>/*.feature`. Steps: `step-definitions/<modul>/<menu>/*.steps.ts`. Page objects: `pages/<modul>/<menu>/*Page.ts`. Shared steps (login precondition, open cart, cart badge) live in `step-definitions/common/`; shared UI parts in `pages/components/*Component.ts`. Accounts come from `.env` via `support/akun.ts`.
- Gherkin keywords in English, scenario text in Indonesian, every scenario tagged `@TC-xxx` and `@positive` or `@negative`. `expect()` only in steps, locators only in page objects. One scenario tests one behavior; set up preconditions with `Given`.
- An Android emulator must be running (`adb devices`) before any run.
- Run all tests: `npm test` (same as `npx wdio run wdio.conf.ts`)
- Run the fast subset: `npm run test:smoke` (tag `@smoke`). Failed scenarios retry once; use `RETRY=0` to see real flakiness.
- Run a single spec: `npx wdio run wdio.conf.ts --spec features/auth/login/login.feature`; by tag: `TAGS=@TC-001 npm test`
- Tests are async: always `await` commands, e.g. `await $('button').click()`. Never use the removed sync mode.
- Prefer Android selectors in this order: accessibility id (`$('~test-LOGIN')`), then `android=new UiSelector()...`, then resource-id. Avoid XPath (allowed only with a comment explaining why). Insert dynamic text into selectors with `uiString()` / `xpathString()` from `support/selector.ts`, never raw `${...}`.
- Rely on auto-waiting and `expect-webdriverio` matchers (`await expect($('h1')).toHaveText('Welcome')`) instead of `browser.pause()`.
- To explore the app or verify a selector, use the `wdio-mcp` MCP server if it is configured; otherwise use Appium Inspector (`npm run inspector`) or the `wdio session` skill below.
- To drive the app from the shell, follow `.agents/skills/wdio-session/SKILL.md` (`npx wdio session`).
- When a test fails, read the failure details before changing code: the spec output, and the Allure results in `allure-results/` (each failed step has a screenshot and the page source attached). Run `npm run report` for the HTML report.
- Before finishing a change, run `npm run typecheck`, `npm run lint`, and `npm run format:check`; they must pass.
