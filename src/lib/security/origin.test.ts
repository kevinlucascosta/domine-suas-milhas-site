import assert from "node:assert/strict";
import test from "node:test";
import { isTrustedRequestOrigin } from "./origin";

test("aceita origem canônica e rejeita origem externa", () => {
  assert.equal(
    isTrustedRequestOrigin(
      new Request("https://lary-milhas.vercel.app/api/access/claim", {
        headers: { Origin: "https://lary-milhas.vercel.app" },
      }),
    ),
    true,
  );
  assert.equal(
    isTrustedRequestOrigin(
      new Request("https://lary-milhas.vercel.app/api/access/claim", {
        headers: { Origin: "https://evil.example" },
      }),
    ),
    false,
  );
});

test("permite chamadas sem cabeçalhos de navegação", () => {
  assert.equal(
    isTrustedRequestOrigin(
      new Request("https://lary-milhas.vercel.app/api/access/claim"),
    ),
    true,
  );
});

