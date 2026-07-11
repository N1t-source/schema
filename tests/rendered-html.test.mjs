import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("static-exports the Founder Atlas", async () => {
  const html = await readFile(new URL("../out/index.html", import.meta.url), "utf8");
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
