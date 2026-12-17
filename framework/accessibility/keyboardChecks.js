/**
 * Keyboard traversal, focus visibility, and non-obscured focus checks
 * covering WCAG 2.1.1, 2.1.2, 2.4.7, and 2.4.11.
 * Adapted for CommonJS JS from msdordel/wcag-playwright-suite (MIT).
 */

const stopSelector = (stop) => `[data-a11y-stop="${stop.id}"]`;

function tabKey(page, { reverse = false } = {}) {
  const isMacWebKit = page.context().browser()?.browserType().name() === 'webkit' && process.platform === 'darwin';
  return `${reverse ? 'Shift+' : ''}${isMacWebKit ? 'Alt+' : ''}Tab`;
}

async function activeElement(page) {
  return page.evaluate(() => {
    if (!document.hasFocus()) return null;
    let el = document.activeElement;
    while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
    if (!el || el === document.body || el === document.documentElement) return null;

    if (!el.dataset.a11yStop) {
      window.__a11yStopSeq = (window.__a11yStopSeq || 0) + 1;
      el.dataset.a11yStop = String(window.__a11yStopSeq);
    }

    const r = el.getBoundingClientRect();
    const name = (el.getAttribute('aria-label') || el.innerText || el.getAttribute('title') || el.value || '')
      .trim()
      .replace(/\s+/g, ' ')
      .slice(0, 60);

    return {
      id: el.dataset.a11yStop,
      tag: el.tagName.toLowerCase(),
      role: el.getAttribute('role'),
      name,
      tabindex: el.getAttribute('tabindex'),
      rect: { x: r.x, y: r.y, width: r.width, height: r.height },
    };
  });
}

async function hasTabbableAfter(page, stop) {
  return page.locator(stopSelector(stop)).evaluate((el) =>
    [
      ...document.querySelectorAll(
        'a[href], button, input:not([type="hidden"]), select, textarea, summary, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]'
      ),
    ].some(
      (c) =>
        c !== el &&
        !el.contains(c) &&
        Boolean(el.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_FOLLOWING) &&
        !c.disabled &&
        c.checkVisibility()
    )
  );
}

/**
 * Tab forward from the top of the document until focus leaves or wraps.
 * Detects keyboard traps (WCAG 2.1.2).
 */
async function tabThrough(page, { max = 300, onStop } = {}) {
  await page.evaluate(() => document.activeElement?.blur());
  const stops = [];
  const seen = new Set();

  for (let i = 0; i < max; i++) {
    await page.keyboard.press(tabKey(page));
    const stop = await activeElement(page);
    if (!stop) {
      if (stops.length) return { stops, trappedAt: null, exhausted: false };
      continue;
    }

    if (seen.has(stop.id)) {
      if (stop.id === stops[stops.length - 1]?.id && !(await hasTabbableAfter(page, stop))) {
        return { stops, trappedAt: null, exhausted: false };
      }
      const trapped = stop.id !== stops[0].id;
      return { stops, trappedAt: trapped ? stop : null, exhausted: false };
    }

    seen.add(stop.id);
    stops.push(stop);
    if (onStop) await onStop(stop);
  }
  return { stops, trappedAt: null, exhausted: true };
}

/**
 * Detect visible focusable elements never reached by Tab (WCAG 2.1.1).
 */
async function unreachableFocusables(page) {
  const skipLinksInTab =
    page.context().browser()?.browserType().name() === 'webkit' && process.platform !== 'darwin';
  return page.evaluate((omitLinks) => {
    const selector = omitLinks
      ? 'button, input:not([type="hidden"]):not([type="radio"]), select, textarea, summary, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]'
      : 'a[href], button, input:not([type="hidden"]):not([type="radio"]), select, textarea, summary, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';
    const candidates = document.querySelectorAll(selector);
    return [...candidates]
      .filter((el) => !el.dataset.a11yStop)
      .filter((el) => !el.disabled && !el.closest('[inert], [aria-hidden="true"]'))
      .filter((el) => el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }))
      .map((el) => el.outerHTML.slice(0, 120));
  }, skipLinksInTab);
}

const INDICATOR_PROPS = [
  'outline-style', 'outline-width', 'outline-color', 'outline-offset', 'box-shadow',
  'border-top-color', 'border-bottom-color', 'border-bottom-width', 'background-color',
  'color', 'text-decoration-line',
];

/**
 * Verify a focused element shows a visible focus indicator (WCAG 2.4.7).
 */
async function hasVisibleFocusIndicator(page, stop) {
  const el = page.locator(stopSelector(stop));
  if (stop.rect.width === 0 || stop.rect.height === 0) return false;

  const isFocused = await el.evaluate((n) => document.activeElement === n);
  if (!isFocused) {
    await el.evaluate((n) => n.focus({ focusVisible: true }));
  }

  const readStyles = () =>
    el.evaluate((n, props) => {
      const cs = getComputedStyle(n);
      const noOutline = cs.outlineStyle === 'none';
      return props.map((p) => (noOutline && p.startsWith('outline-') ? 'none' : cs.getPropertyValue(p))).join('|');
    }, INDICATOR_PROPS);

  const focusedStyles = await readStyles();
  await el.evaluate((n) => n.blur());
  const blurredStyles = await readStyles();
  await el.evaluate((n) => n.focus({ focusVisible: true }));

  if (focusedStyles !== blurredStyles) return true;

  const pad = 8;
  const vp = page.viewportSize();
  if (!vp) return false;
  const x = Math.max(0, stop.rect.x - pad);
  const y = Math.max(0, stop.rect.y - pad);
  const width = Math.min(vp.width, stop.rect.x + stop.rect.width + pad) - x;
  const height = Math.min(vp.height, stop.rect.y + stop.rect.height + pad) - y;
  if (width <= 0 || height <= 0) return false;

  const clip = { x, y, width, height };
  await el.evaluate((n) => n.blur());
  const blurredShot = await page.screenshot({ clip, animations: 'disabled', caret: 'hide' });
  await el.evaluate((n) => n.focus({ focusVisible: true }));
  const focusedShot = await page.screenshot({ clip, animations: 'disabled', caret: 'hide' });
  return !focusedShot.equals(blurredShot);
}

/**
 * Verify a focused element is not entirely hidden by sticky headers/banners (WCAG 2.4.11).
 */
async function isEntirelyObscured(page, stop) {
  return page.locator(stopSelector(stop)).evaluate((el, rect) => {
    const own = el.getBoundingClientRect();
    const r = own.width && own.height ? own : { left: rect.x, top: rect.y, width: rect.width, height: rect.height };
    if (r.width === 0 || r.height === 0) return true;
    const samples = [[0.5, 0.5], [0.1, 0.1], [0.9, 0.1], [0.1, 0.9], [0.9, 0.9]];
    return samples.every(([fx, fy]) => {
      const x = r.left + r.width * fx;
      const y = r.top + r.height * fy;
      if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) return true;
      const hit = document.elementFromPoint(x, y);
      return Boolean(hit) && hit !== el && !el.contains(hit) && !hit.contains(el);
    });
  }, stop.rect);
}

function expectedFocusStopCount(browserName, fullCount, linkCount = 1) {
  const omitsLinks = browserName === 'webkit' && process.platform !== 'darwin';
  return omitsLinks ? Math.max(0, fullCount - linkCount) : fullCount;
}

module.exports = {
  stopSelector,
  tabKey,
  activeElement,
  tabThrough,
  unreachableFocusables,
  hasVisibleFocusIndicator,
  isEntirelyObscured,
  expectedFocusStopCount,
};
