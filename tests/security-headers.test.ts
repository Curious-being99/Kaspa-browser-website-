import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { createServer } from 'vite';

import apiGithub from '../api/github';
import apiQuote from '../api/quote';
import apiToken from '../api/token';
import serverGithub from '../server-api/github';
import serverQuote from '../server-api/quote';
import serverToken from '../server-api/token';

function assertSecurityHeaders(headers: Record<string, string | undefined>, context: string) {
  const normalized: Record<string, string> = {};
  for (const [k, v] of Object.entries(headers)) {
    if (typeof v === 'string') normalized[k.toLowerCase()] = v;
  }

  const csp = normalized['content-security-policy'];
  assert.ok(csp, `${context}: Content-Security-Policy header must be set`);
  assert.match(csp, /\bframe-ancestors\s+'none'/, `${context}: CSP must include frame-ancestors`);
  const scriptSrc = csp.split(';').find((d) => d.trim().startsWith('script-src'));
  assert.ok(scriptSrc, `${context}: CSP must define script-src`);
  assert.ok(!scriptSrc.includes("'unsafe-inline'"), `${context}: script-src must not allow 'unsafe-inline'`);
  assert.ok(!scriptSrc.includes("'unsafe-eval'"), `${context}: script-src must not allow 'unsafe-eval'`);

  assert.equal(
    normalized['x-content-type-options'],
    'nosniff',
    `${context}: X-Content-Type-Options must be nosniff`
  );

  assert.equal(
    normalized['x-frame-options'],
    'DENY',
    `${context}: X-Frame-Options must be DENY`
  );

  const hsts = normalized['strict-transport-security'];
  assert.ok(hsts, `${context}: Strict-Transport-Security header must be set`);
  const maxAgeMatch = hsts.match(/max-age=(\d+)/i);
  assert.ok(maxAgeMatch, `${context}: HSTS must specify max-age`);
  assert.ok(
    Number(maxAgeMatch[1]) >= 15552000,
    `${context}: HSTS max-age must be at least 6 months (15552000s)`
  );
  assert.match(hsts, /\bincludeSubDomains\b/i, `${context}: HSTS must include includeSubDomains`);
}

function createMockRes() {
  const headers: Record<string, string> = {};
  const res: any = {
    statusCode: 200,
    body: null,
    setHeader(name: string, value: string) {
      headers[name.toLowerCase()] = value;
      return res;
    },
    status(code: number) {
      res.statusCode = code;
      return res;
    },
    json(payload: unknown) {
      res.body = payload;
      return res;
    },
    getHeaders() {
      return headers;
    }
  };
  return res;
}

test('vercel.json global headers cover all routes with required security headers', () => {
  const vercelPath = path.resolve(process.cwd(), 'vercel.json');
  const vercelConfig = JSON.parse(fs.readFileSync(vercelPath, 'utf8'));
  const globalRule = vercelConfig.headers?.find((rule: any) => rule.source === '/(.*)');
  assert.ok(globalRule, 'vercel.json must define a global headers rule for /(.*)');

  const headerMap: Record<string, string> = {};
  for (const h of globalRule.headers) {
    headerMap[h.key] = h.value;
  }
  assertSecurityHeaders(headerMap, 'vercel.json /(.*)');
});

test('GET / via Vite middleware sets all required security headers', async () => {
  const vite = await createServer({
    server: { middlewareMode: true, hmr: false },
    appType: 'spa',
    logLevel: 'silent'
  });

  try {
    const req: any = { url: '/', method: 'GET', headers: {} };
    const headers: Record<string, string> = {};
    const res: any = {
      statusCode: 200,
      setHeader(name: string, value: string) {
        headers[name.toLowerCase()] = String(value);
      },
      getHeader(name: string) {
        return headers[name.toLowerCase()];
      },
      end() {}
    };

    await new Promise<void>((resolve, reject) => {
      // Run middleware stack until security headers are applied or response finishes
      const originalEnd = res.end;
      res.end = (...args: unknown[]) => {
        originalEnd.apply(res, args);
        resolve();
      };
      vite.middlewares(req, res, (err?: unknown) => {
        if (err) reject(err);
        else resolve();
      });
    });

    assertSecurityHeaders(headers, 'GET /');
  } finally {
    await vite.close();
  }
});

test('All API and server-api handlers set required security headers', async () => {
  const cases = [
    { name: 'api/token', handler: apiToken, method: 'POST' },
    { name: 'api/github', handler: apiGithub, method: 'POST' },
    { name: 'api/quote', handler: apiQuote, method: 'GET' },
    { name: 'server-api/token', handler: serverToken, method: 'POST' },
    { name: 'server-api/github', handler: serverGithub, method: 'POST' },
    { name: 'server-api/quote', handler: serverQuote, method: 'GET' }
  ];

  for (const { name, handler, method } of cases) {
    const req: any = { method, query: {}, body: {} };
    const res = createMockRes();
    await handler(req, res);
    assertSecurityHeaders(res.getHeaders(), name);
  }
});
