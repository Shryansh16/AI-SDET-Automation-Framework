/**
 * Reflow, zoom blocker, and text-spacing checks covering WCAG 1.4.4, 1.4.10, and 1.4.12.
 * Adapted for CommonJS JS from msdordel/wcag-playwright-suite (MIT).
 */

const REFLOW_EXEMPT = ['table', '[data-reflow-exempt]', 'pre', 'code', '[role="application"]'];

const TEXT_SPACING_CSS = `
  * { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
  p { margin-bottom: 2em !important; }
`;

function parseZoomBlockers(content) {
  const props = new Map(
    String(content || '')
      .split(/[,;]/)
      .map((part) => part.split('=').map((s) => s.trim().toLowerCase()))
      .filter(([key]) => key)
      .map(([key, value = '']) => [key, value])
  );
  const problems = [];
  const scalable = props.get('user-scalable');
  if (scalable === 'no' || scalable === '0') problems.push(`user-scalable=${scalable} disables zoom`);
  const max = Number.parseFloat(props.get('maximum-scale') || '');
  if (Number.isFinite(max) && max < 2) problems.push(`maximum-scale=${props.get('maximum-scale')} limits zoom below 200%`);
  return problems;
}

async function horizontalOverflow(page, exempt = REFLOW_EXEMPT) {
  return page.evaluate((exemptSelectors) => {
    const vw = document.documentElement.clientWidth;
    if (document.documentElement.scrollWidth <= vw + 1) return [];
    return [...document.body.querySelectorAll('*')]
      .filter((el) => el.getBoundingClientRect().right > vw + 1)
      .filter((el) => !exemptSelectors.some((sel) => el.closest(sel)))
      .filter((el) => el.checkVisibility())
      .filter((el, _, all) => !all.some((other) => other !== el && other.contains(el)))
      .map((el) => `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}`);
  }, exempt);
}

async function zoomBlockers(page) {
  const contents = await page.evaluate(() =>
    [...document.querySelectorAll('meta[name="viewport" i]')].map((m) => m.getAttribute('content') || '')
  );
  return contents.flatMap(parseZoomBlockers);
}

async function clippedText(page) {
  return page.evaluate(() =>
    [...document.body.querySelectorAll('*')]
      .filter((el) => el.checkVisibility() && el.innerText?.trim())
      .filter((el) => {
        const cs = getComputedStyle(el);
        const hidesX = /hidden|clip/.test(cs.overflowX);
        const hidesY = /hidden|clip/.test(cs.overflowY);
        const isTruncationStyled = cs.textOverflow === 'ellipsis';
        return (
          (hidesY && el.scrollHeight > el.clientHeight + 1) ||
          (hidesX && !isTruncationStyled && el.scrollWidth > el.clientWidth + 1)
        );
      })
      .map((el) => `${el.tagName.toLowerCase()}: "${el.innerText.trim().slice(0, 50)}"`)
  );
}

module.exports = {
  REFLOW_EXEMPT,
  TEXT_SPACING_CSS,
  parseZoomBlockers,
  horizontalOverflow,
  zoomBlockers,
  clippedText,
};
