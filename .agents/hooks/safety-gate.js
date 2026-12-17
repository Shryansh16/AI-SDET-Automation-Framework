const fs = require('fs');
const path = require('path');

function allow() {
  process.stdout.write(JSON.stringify({ decision: 'allow' }));
}

function deny(reason) {
  process.stdout.write(JSON.stringify({ decision: 'deny', reason }));
}

function ask(reason) {
  process.stdout.write(JSON.stringify({ decision: 'ask', reason }));
}

try {
  const raw = fs.readFileSync(0, 'utf8');
  const payload = JSON.parse(raw || '{}');
  const toolName = payload?.toolCall?.name || '';
  const args = payload?.toolCall?.args || {};
  const workspaceRoot = path.resolve(payload.cwd || process.cwd());

  if (toolName === 'write_file' || toolName === 'edit_file') {
    const targetPath = args.Path || '';
    if (targetPath) {
      const resolved = path.resolve(workspaceRoot, targetPath);
      const base = path.basename(resolved).toLowerCase();

      if (base === '.env' || (base.startsWith('.env.') && base !== '.env.example')) {
        deny('Blocked by RULES.md (SEC-02): Do not write real .env secret files. Update .env.example instead.');
        process.exit(0);
      }

      const rel = path.relative(workspaceRoot, resolved);
      const isOutsideWorkspace = rel.startsWith('..') || path.isAbsolute(rel);
      const isArtifactBrain = resolved.toLowerCase().includes(`${path.sep}.gemini${path.sep}antigravity${path.sep}brain${path.sep}`);
      if (isOutsideWorkspace && !isArtifactBrain) {
        deny(`Blocked by RULES.md (BND-01/BND-02): Target path "${resolved}" is outside the workspace root.`);
        process.exit(0);
      }
    }
    allow();
    process.exit(0);
  }

  if (toolName === 'run_command') {
    const cmd = String(args.CommandLine || '');
    if (/\bgit\s+push\b/i.test(cmd)) {
      if (/--force\b|-f\b/i.test(cmd)) {
        deny('Blocked by RULES.md (CNF-06): Force push is prohibited.');
        process.exit(0);
      }
      ask('RULES.md (CNF-06): Confirm before pushing to a remote repository.');
      process.exit(0);
    }

    if (/\brm\s+-rf\s+[\/~]/i.test(cmd) || /\bRemove-Item\b.*(-Recurse|-Force).*([A-Z]:\\|\\\\)/i.test(cmd)) {
      deny('Blocked by RULES.md (BND-02): Destructive system-level deletion is prohibited.');
      process.exit(0);
    }
  }

  allow();
} catch {
  allow();
}
