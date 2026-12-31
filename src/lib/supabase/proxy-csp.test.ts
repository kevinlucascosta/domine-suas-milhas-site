import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { resolve } from "node:path";

const proxy = readFileSync(resolve(process.cwd(), "src/lib/supabase/proxy.ts"), "utf8");

test("encaminha a CSP com nonce ao Next antes da renderização", () => {
  assert.match(proxy, /const nonce = createNonce\(\);/);
  assert.match(proxy, /`script-src 'self' 'nonce-\$\{nonce\}'/);
  assert.match(
    proxy,
    /requestHeaders\.set\("Content-Security-Policy", contentSecurityPolicy\);\s+const createNextResponse = \(\) => \{\s+const nextResponse = NextResponse\.next\(\{ request: \{ headers: requestHeaders \} \}\);/,
  );
  assert.match(proxy, /nextResponse\.headers\.set\("Content-Security-Policy", contentSecurityPolicy\);/);
});
