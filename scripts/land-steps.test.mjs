// Run: node --test scripts/land-steps.test.mjs

import assert from "node:assert/strict";
import { test } from "node:test";
import { pagesOf } from "./land-steps.mjs";

const lesson = { id: "L14", slug: "messages-api" };
const only = (...files) => (file) => files.includes(file);

test("a one-page step lands as its single page", () => {
  assert.deepEqual(pagesOf(lesson, only("lessons/L14-messages-api.html")), ["lessons/L14-messages-api.html"]);
});

test("a two-page step lands as both pages, first page first", () => {
  const pages = pagesOf(lesson, only("lessons/L14-messages-api-1.html", "lessons/L14-messages-api-2.html"));
  assert.deepEqual(pages, ["lessons/L14-messages-api-1.html", "lessons/L14-messages-api-2.html"]);
});

test("a missing second page or a missing step is described, not returned as pages", () => {
  assert.match(pagesOf(lesson, only("lessons/L14-messages-api-1.html")), /-2\.html is missing/);
  assert.match(pagesOf(lesson, only()), /no page at/);
});
