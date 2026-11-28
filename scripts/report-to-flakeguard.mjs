import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const REPORT_PATH = path.resolve('report.json');
const WEBHOOK_URL = process.env.FLAKEGUARD_WEBHOOK_URL || '';
const WEBHOOK_SECRET = process.env.FLAKEGUARD_WEBHOOK_SECRET || '';

function sanitizeText(input = '') {
  return String(input)
    .replace(/Bearer\s+[A-Za-z0-9\-._~+/]+=*/gi, 'Bearer [REDACTED]')
    .replace(/fg-session-token-[A-Za-z0-9-]+/gi, '[REDACTED_TOKEN]');
}

function extractPageObjectSnippet(stack = '') {
  const match = stack.match(/(pages[\\/][^:\s]+\.ts):(\d+)/);
  if (!match) return null;
  const relPath = match[1].replace(/\\/g, '/');
  const lineNum = Number(match[2]);
  if (!fs.existsSync(relPath)) return null;

  const lines = fs.readFileSync(relPath, 'utf8').split(/\r?\n/);
  const start = Math.max(0, lineNum - 10);
  const end = Math.min(lines.length, lineNum + 10);
  return {
    file: relPath,
    line: lineNum,
    snippet: lines.slice(start, end).join('\n'),
  };
}

function collectFailures(suite, acc = []) {
  for (const spec of suite.specs || []) {
    for (const test of spec.tests || []) {
      for (const result of test.results || []) {
        if (result.status === 'failed' || result.status === 'timedOut') {
          const errorMsg = result.error?.message || '';
          const errorStack = result.error?.stack || '';
          const attachments = (result.attachments || []).map((a) => ({
            name: a.name,
            contentType: a.contentType,
            path: a.path ? path.relative(process.cwd(), a.path).replace(/\\/g, '/') : undefined,
          }));

          let domSnapshot = null;
          const contextAtt = (result.attachments || []).find(
            (a) => a.name === 'error-context' && a.path && fs.existsSync(a.path)
          );
          if (contextAtt) {
            domSnapshot = sanitizeText(fs.readFileSync(contextAtt.path, 'utf8')).slice(0, 12000);
          }

          acc.push({
            title: spec.title,
            file: spec.file,
            line: spec.line,
            status: result.status,
            durationMs: result.duration,
            error: sanitizeText(errorMsg),
            stack: sanitizeText(errorStack),
            pageObjectSnippet: extractPageObjectSnippet(errorStack),
            domSnapshot,
            attachments,
          });
        }
      }
    }
  }
  for (const child of suite.suites || []) {
    collectFailures(child, acc);
  }
  return acc;
}

async function main() {
  if (!fs.existsSync(REPORT_PATH)) {
    console.error('report.json not found; skipping FlakeGuard webhook.');
    process.exit(0);
  }

  const report = JSON.parse(fs.readFileSync(REPORT_PATH, 'utf8'));
  const failures = (report.suites || []).flatMap((s) => collectFailures(s));

  const payload = {
    repository: process.env.GITHUB_REPOSITORY || 'local/flakeguard-sandbox',
    runId: process.env.GITHUB_RUN_ID || 'local-run',
    sha: process.env.GITHUB_SHA || 'HEAD',
    branch: process.env.GITHUB_REF_NAME || 'main',
    stats: report.stats || {},
    failures,
  };

  const body = JSON.stringify(payload);
  const signature = WEBHOOK_SECRET
    ? `sha256=${crypto.createHmac('sha256', WEBHOOK_SECRET).update(body).digest('hex')}`
    : '';

  if (!WEBHOOK_URL) {
    console.log(
      `FLAKEGUARD_WEBHOOK_URL not set. Bundled ${failures.length} failure(s) for inspection.`
    );
    return;
  }

  const res = await fetch(WEBHOOK_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(signature ? { 'X-FlakeGuard-Signature': signature } : {}),
    },
    body,
  });

  console.log(`FlakeGuard webhook responded with HTTP ${res.status}`);
  if (!res.ok) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('Failed to report to FlakeGuard:', err);
  process.exit(1);
});
