import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the Founder Atlas", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /VOYAGE Founder Atlas/i);
  assert.match(html, /Everything affects something else/i);
  assert.match(html, /North Dakota LLC/i);
  assert.match(html, /Dual-class/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|Starter Project/i);
});

test("project preserves the legacy schema and staged target schema", async () => {
  const legacy = await readFile(new URL("../database/legacy/voyage_schema_original.sql", import.meta.url), "utf8");
  const target = await readFile(new URL("../database/executable/schema.sql", import.meta.url), "utf8");
  assert.match(legacy, /CREATE TABLE public\.anime/i);
  assert.match(target, /migrations\/001_foundation\.sql/);
  await access(new URL("public/og.png", root));
});
