const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

try {
  const raw = fs.readFileSync(0, 'utf8');
  const payload = JSON.parse(raw || '{}');
  const args = payload?.toolCall?.args || {};
  const targetPath = args.Path || '';
  const workspaceRoot = path.resolve(payload.cwd || process.cwd());

  if (!targetPath || !targetPath.endsWith('.js')) {
    process.stdout.write('{}');
    process.exit(0);
  }

  const resolved = path.resolve(workspaceRoot, targetPath);
  if (!fs.existsSync(resolved)) {
    process.stdout.write('{}');
    process.exit(0);
  }

  const warnings = [];

  try {
    execFileSync(process.execPath, ['--check', resolved], { stdio: 'pipe' });
  } catch (err) {
    const stderr = (err.stderr || err.message || '').toString().trim();
    warnings.push(`Syntax check failed in ${path.basename(resolved)}: ${stderr}`);
  }

  const rel = path.relative(workspaceRoot, resolved).replace(/\\/g, '/');
  if (rel.startsWith('framework/') || rel.startsWith('tests/')) {
    const content = fs.readFileSync(resolved, 'utf8');
    if (/waitForTimeout\s*\(/.test(content)) {
      warnings.push('RULES.md (PW-01): Avoid page.waitForTimeout(); use web-first assertions or event waits.');
    }
    if (/catch\s*(\([^)]*\))?\s*\{\s*\}/.test(content)) {
      warnings.push('RULES.md (PW-05): Avoid empty catch blocks that swallow errors.');
    }
  }

  if (warnings.length > 0) {
    process.stdout.write(
      JSON.stringify({
        overwriteResult: `File updated with hook warnings:\n- ${warnings.join('\n- ')}`,
      })
    );
  } else {
    process.stdout.write('{}');
  }
} catch {
  process.stdout.write('{}');
}
