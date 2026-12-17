const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
let failures = 0;

function ok(label, detail) {
  console.log(`[OK]   ${label}: ${detail}`);
}

function warn(label, detail) {
  console.log(`[WARN] ${label}: ${detail}`);
}

function fail(label, detail) {
  failures += 1;
  console.log(`[FAIL] ${label}: ${detail}`);
}

console.log('\n=== AI SDET Framework Setup Doctor ===\n');

// 1. Node.js version
const majorNode = Number.parseInt(process.version.slice(1).split('.')[0], 10);
if (majorNode >= 20) {
  ok('Node.js', `${process.version} (>= 20 required)`);
} else {
  fail('Node.js', `${process.version} found — upgrade to Node.js 20 LTS or newer`);
}

// 2. Required packages
const requiredPackages = ['@playwright/test', '@axe-core/playwright', '@faker-js/faker'];
const missingPackages = [];
for (const pkg of requiredPackages) {
  try {
    require.resolve(pkg, { paths: [ROOT] });
  } catch (error) {
    missingPackages.push(`${pkg} (${error.code || 'not found'})`);
  }
}

if (missingPackages.length === 0) {
  ok('Packages', requiredPackages.join(', '));
} else {
  fail('Packages', `Missing ${missingPackages.join('; ')} — run: npm install`);
}

// 3. Playwright Chromium browser
try {
  const { chromium } = require('@playwright/test');
  const execPath = chromium.executablePath();
  if (execPath && fs.existsSync(execPath)) {
    ok('Browser', `Chromium installed (${path.basename(path.dirname(path.dirname(execPath)))})`);
  } else {
    fail('Browser', 'Chromium not installed — run: npx playwright install chromium');
  }
} catch (error) {
  fail('Browser', `Could not check Chromium (${error.message}) — run: npm install && npx playwright install chromium`);
}

// 4. Environment configuration (.env)
const envPath = path.join(ROOT, '.env');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const hasBaseUrl = /^\s*BASE_URL\s*=\s*\S+/m.test(envContent);
  ok('.env file', hasBaseUrl ? 'Found and BASE_URL is set' : 'Found (set BASE_URL inside .env when testing a live app)');
} else {
  warn('.env file', 'Not created yet (smoke & local a11y tests still run; for live apps run: cp .env.example .env)');
}

// 5. Next step summary
console.log('\n--------------------------------------');
if (failures === 0) {
  console.log('Status: READY. Try running:');
  console.log('  npm run test:smoke');
  console.log('  npm run test:a11y');
  console.log('  npm run report:exec\n');
  process.exit(0);
} else {
  console.log(`Status: ${failures} issue(s) found. Fix the [FAIL] items above and re-run: npm run doctor\n`);
  process.exit(1);
}
