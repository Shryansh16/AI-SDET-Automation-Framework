const { test, expect } = require('../../framework/fixtures/fixtures');
const { sc } = require('../../framework/accessibility/wcagCriteria');
const {
  tabThrough,
  unreachableFocusables,
  hasVisibleFocusIndicator,
  isEntirelyObscured,
  expectedFocusStopCount,
} = require('../../framework/accessibility/keyboardChecks');
const {
  TEXT_SPACING_CSS,
  horizontalOverflow,
  zoomBlockers,
  clippedText,
} = require('../../framework/accessibility/reflowChecks');

const SAMPLE_HTML = `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Accessible Login Demo</title>
    <style>
      body { font-family: system-ui, sans-serif; margin: 0; padding: 16px; color: #1f2937; background: #ffffff; }
      a:focus-visible, button:focus-visible, input:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 2px; }
      .field { margin-bottom: 12px; max-width: 320px; }
      label { display: block; margin-bottom: 4px; font-weight: 600; }
      input { width: 100%; box-sizing: border-box; padding: 8px; border: 1px solid #4b5563; }
      button { padding: 10px 16px; background: #1d4ed8; color: #ffffff; border: none; min-height: 44px; cursor: pointer; }
    </style>
  </head>
  <body>
    <a href="#main-content">Skip to main content</a>
    <main id="main-content">
      <h1>Sign in</h1>
      <form>
        <div class="field">
          <label for="email">Email address</label>
          <input id="email" type="email" autocomplete="username" required />
        </div>
        <div class="field">
          <label for="password">Password</label>
          <input id="password" type="password" autocomplete="current-password" required />
        </div>
        <button type="submit">Sign in</button>
      </form>
    </main>
  </body>
  </html>
`;

test.describe('WCAG 2.2 AA Accessibility Suite', () => {
  test('passes axe-core WCAG 2.2 AA scan on semantic form', sc('1.1.1', '1.3.1', '1.4.3', '2.4.1', '3.1.1', '4.1.2'), async ({ page, axe }) => {
    await page.setContent(SAMPLE_HTML);
    await axe({ label: 'accessible-login-demo' });
  });

  test('supports full keyboard traversal with visible, unobscured focus', sc('2.1.1', '2.1.2', '2.4.7', '2.4.11'), async ({ page, browserName }) => {
    await page.setContent(SAMPLE_HTML);

    const { stops, trappedAt, exhausted } = await tabThrough(page, {
      onStop: async (stop) => {
        expect(await hasVisibleFocusIndicator(page, stop), `Missing focus ring on ${stop.tag}#${stop.id}`).toBe(true);
        expect(await isEntirelyObscured(page, stop), `Focus obscured on ${stop.tag}#${stop.id}`).toBe(false);
      },
    });
    expect(trappedAt, 'Keyboard focus must not get trapped').toBeNull();
    expect(exhausted).toBe(false);
    expect(stops.length).toBeGreaterThanOrEqual(expectedFocusStopCount(browserName, 4, 1));

    const missed = await unreachableFocusables(page);
    expect(missed, 'All visible controls must be reachable via Tab').toEqual([]);
  });

  test('supports 320px reflow, pinch zoom, and WCAG text spacing', sc('1.4.4', '1.4.10', '1.4.12'), async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.setContent(SAMPLE_HTML);

    expect(await zoomBlockers(page)).toEqual([]);
    expect(await horizontalOverflow(page)).toEqual([]);

    await page.addStyleTag({ content: TEXT_SPACING_CSS });
    expect(await clippedText(page)).toEqual([]);
  });

  test('audits target BASE_URL home page when configured', sc('1.1.1', '1.3.1', '1.4.3', '2.1.2', '2.4.7', '2.4.11', '4.1.2'), async ({ page, axe }) => {
    test.skip(!process.env.BASE_URL, 'Set BASE_URL in .env to run WCAG 2.2 AA audit against your app');

    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await axe({ label: 'home' });

    const { trappedAt } = await tabThrough(page, { max: 200 });
    expect(trappedAt).toBeNull();

    await page.setViewportSize({ width: 320, height: 640 });
    expect(await zoomBlockers(page)).toEqual([]);
    expect(await horizontalOverflow(page)).toEqual([]);
  });
});
