const AxeBuilder = require('@axe-core/playwright').default;
const { expect } = require('@playwright/test');
const { axeTags, WCAG_TARGET } = require('./wcagCriteria');

/**
 * Format axe violations into readable per-criterion diagnostic messages.
 */
function formatViolations(label, violations) {
  if (!violations.length) return '';
  const lines = violations.map((v) => {
    const wcag = v.tags
      .filter((t) => /^wcag\d{3,}$/.test(t))
      .map((t) => t.replace(/^wcag(\d)(\d)(\d+)$/, '$1.$2.$3'));
    const shown = v.nodes.slice(0, 5).map((n) => {
      const issue = (n.any[0] || n.all[0] || n.none[0])?.message;
      return `      - ${n.target.join(' ')}${issue ? ` — ${issue.replace(/\s+/g, ' ').trim()}` : ''}`;
    });
    if (v.nodes.length > 5) shown.push(`      - ...and ${v.nodes.length - 5} more`);
    return `  [${v.impact}] ${v.id} (SC ${wcag.join(', ') || 'n/a'}): ${v.help}\n    ${v.helpUrl}\n${shown.join('\n')}`;
  });
  return `${violations.length} WCAG violation(s) on ${label}:\n${lines.join('\n')}`;
}

/**
 * Run an axe-core WCAG 2.2 AA scan, attach JSON evidence, flag incomplete checks
 * for manual review, and assert zero blocking violations.
 */
async function analyzeAxe(page, testInfo, opts = {}) {
  let builder = new AxeBuilder({ page });
  builder = opts.rules ? builder.withRules(opts.rules) : builder.withTags(axeTags(opts.target));

  for (const selector of opts.include || []) builder = builder.include(selector);
  for (const selector of opts.exclude || []) builder = builder.exclude(selector);

  const results = await builder.analyze();
  const currentUrl = page.url();
  const defaultLabel = currentUrl.startsWith('http') ? new URL(currentUrl).pathname : 'page';
  const label = opts.label || defaultLabel;

  await testInfo.attach(`axe-${label.replace(/[^a-zA-Z0-9_-]/g, '_')}.json`, {
    contentType: 'application/json',
    body: JSON.stringify(
      {
        url: currentUrl,
        target: opts.target || WCAG_TARGET,
        violations: results.violations,
        incomplete: results.incomplete,
      },
      null,
      2
    ),
  });

  if (results.incomplete.length > 0) {
    testInfo.annotations.push({
      type: 'needs-manual-review',
      description: results.incomplete.map((r) => `${r.id} (${r.nodes.length})`).join(', '),
    });
  }

  expect.soft(results.violations, formatViolations(label, results.violations)).toEqual([]);
  return results;
}

module.exports = { analyzeAxe, formatViolations };
