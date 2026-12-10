import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(
  resolve(process.cwd(), "src/components/learning-site.tsx"),
  "utf8",
);

test("mostra a verificação imediatamente e bloqueia um segundo login pendente", () => {
  assert.match(source, /const authRequestInFlightRef = useRef\(false\)/);
  assert.match(
    source,
    /const handleAccountAccess = async \(\) => \{[\s\S]*?if \(authRequestInFlightRef\.current\) return;/,
  );
  assert.match(source, /flushSync\(\(\) => setAuthBusy\(true\)\);/);
  assert.match(source, /authRequestInFlightRef\.current = false;/);
  assert.match(source, /const AUTH_REQUEST_TIMEOUT_MS = 15_000/);
  assert.match(source, /withAuthTimeout\(\s*authMode === "signup"/);
  assert.match(source, /E-mail ou senha estão incorretos\./);
  assert.match(source, /detail\.includes\("invalid login credentials"\)/);
  assert.match(source, /fetch\("\/api\/access\/claim", \{[\s\S]*?credentials: "same-origin"/);
  assert.match(source, /async function claimAccessWithSessionRetry\(accessToken\?: string\)/);
  assert.match(source, /response\.status !== 401/);
  assert.match(source, /setTimeout\(resolve, 250 \* \(attempt \+ 1\)\)/);
  assert.match(source, /result\.data\.session\?\.access_token/);
});
