# Playwright Popup Demo

A small Next.js app for practicing Playwright automation. The home page has two
buttons, each opening a popup that resists being dismissed:

- **Open Popup** — stays open through any interaction inside it, clicks on the
  overlay around it, and the Escape key. Closes only via **×** or **Cancel**.
- **Open Unclosable Popup** — the same dialog, except **×** and **Cancel** are
  decoys. They're visible, enabled, and register your clicks, but nothing closes
  the popup. Only a page reload clears it.

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

## Running the tests

The Playwright config starts the dev server automatically, so you don't need a
server running first.

```bash
npm test             # headless run
npm run test:ui      # interactive UI mode — best for learning
npm run test:headed  # watch a real browser drive the app
npm run test:report  # open the HTML report from the last run
```

Tests live in [tests/popup.spec.ts](tests/popup.spec.ts).

## What's where

| Path | Purpose |
| --- | --- |
| [src/app/page.tsx](src/app/page.tsx) | Home page, owns the popup open/closed state |
| [src/app/components/Popup.tsx](src/app/components/Popup.tsx) | The modal, used for both popups |
| [tests/popup.spec.ts](tests/popup.spec.ts) | The test suite (19 tests) |
| [playwright.config.ts](playwright.config.ts) | Config, incl. the `webServer` block |

## Popup behavior

This is the part worth understanding, since it's what the tests assert against.

A typical modal closes when you click its backdrop. Neither of these does: the
overlay has no click handler at all, so clicks landing outside the dialog do
nothing, and there's no Escape key handler either. That makes "did an
interaction dismiss the popup?" an unambiguous question for a test to ask.

Both popups render the same `Popup` component. The only difference is the
`onClose` prop — pass it and × / Cancel close the dialog; omit it and those
buttons still render and still count your clicks, but nothing dismisses it.

Three elements exist purely to give tests something observable:

- **Clicks inside popup: N** — increments on every click inside the dialog, so
  you can prove a click registered *and* the popup survived it. Without this, a
  "still visible" assertion would also pass if your click missed entirely.
- **Saved: ...** — appears after clicking Save, echoing the input value. Save
  intentionally does not close the popup.
- **Close attempts: N** — unclosable popup only. Proves the × button really was
  clicked and really did nothing.

## Selectors available

Every interactive element has a `data-testid`, and the dialog also carries
proper ARIA roles — so you can practice both styles of locator against the same
UI:

```ts
page.getByTestId("open-popup-button")            // test id
page.getByRole("button", { name: "Open Popup" }) // role + accessible name
page.getByRole("dialog")                         // the popup itself
```

Page-level test ids: `page-heading`, `open-popup-button`,
`open-unclosable-popup-button`.

Each popup's test ids are prefixed with its own id — `popup-*` for the closable
one, `unclosable-popup-*` for the other:

`{prefix}`, `{prefix}-overlay`, `{prefix}-title`, `{prefix}-text`,
`{prefix}-input`, `{prefix}-save-button`, `{prefix}-cancel-button`,
`{prefix}-close-button`, `{prefix}-saved-message`, `{prefix}-click-count`, and
`unclosable-popup-close-attempts`.

Only one popup is open at a time, so `getByRole("dialog")` is never ambiguous.

## Ideas for extending

- Allow both popups open at once, then practice scoping locators to one dialog.
- Make Save async with a spinner, then practice auto-waiting assertions.
- Add form validation and assert on error messages.
- Run against more browsers by adding projects to the Playwright config.
