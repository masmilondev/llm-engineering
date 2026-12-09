// Run: node --test scripts/build-app.test.mjs

import assert from "node:assert/strict";
import { test } from "node:test";
import vm from "node:vm";
import { appFiles, paperColor, renderHome, renderManifest, renderServiceWorker, secondPage } from "./build-app.mjs";

const course = {
  totalWeeks: 2,
  phases: [
    { id: 0, title: "প্রস্তুতি", weeks: [1, 1] },
    { id: 1, title: "পরের phase", weeks: [2, 2] },
  ],
  lessons: [
    { id: "L01", phase: 0, week: 1, depth: "concept", status: "written", file: "lessons/L01-big-picture.html", title: "বড় ছবি" },
    { id: "L02", phase: 0, week: 1, depth: "deep", status: "written", file: "lessons/L02-first-api-call-1.html", title: "প্রথম <API> call" },
    { id: "L03", phase: 1, week: 2, depth: "deep", status: "pending", file: "", title: "এখনো নেই" },
  ],
};

test("only a first page has a second page", () => {
  assert.equal(secondPage("lessons/L02-first-api-call-1.html"), "lessons/L02-first-api-call-2.html");
  assert.equal(secondPage("lessons/L01-big-picture.html"), null);
});

test("the offline list holds the shell, the stylesheets and every written page that exists", () => {
  const everything = appFiles(course, () => true, ["lessons/assets/course.css"]);
  assert.ok(everything.includes("index.html"));
  assert.ok(everything.includes("lessons/assets/course.css"));
  assert.ok(everything.includes("lessons/L01-big-picture.html"));
  assert.ok(everything.includes("lessons/L02-first-api-call-2.html"));
  assert.ok(!everything.some((file) => file === "" || file.includes("L03")));

  const withoutPartTwo = appFiles(course, (file) => !file.endsWith("-2.html"), []);
  assert.ok(!withoutPartTwo.includes("lessons/L02-first-api-call-2.html"));
});

test("the home page links written steps to the reader and leaves pending ones as text", () => {
  const html = renderHome(course, "#f4efe3");
  assert.match(html, /href="reader\.html\?p=lessons%2FL01-big-picture\.html"/);
  assert.match(html, /data-step="L02"/);
  assert.match(html, /প্রথম &lt;API&gt; call/);
  assert.match(html, /<li class="step step--pending"><span class="step-id">L03<\/span>/);
  assert.doesNotMatch(html, /reader\.html\?p=[^"]*L03/);
  assert.match(html, /<details class="phase" open>/);
  assert.match(html, /<details class="phase">\n\s+<summary><span class="phase-title">পরের phase/);
  assert.match(html, /<meta name="theme-color" content="#f4efe3">/);
});

test("the page colour comes from course.css", () => {
  assert.equal(paperColor(":root {\n  --surface: #f4efe3; /* paper */\n}"), "#f4efe3");
  assert.throws(() => paperColor(":root {}"), /no --surface colour/);
});

test("the manifest is valid JSON with both icon sizes and the given colour", () => {
  const manifest = JSON.parse(renderManifest("#f4efe3"));
  assert.equal(manifest.display, "standalone");
  assert.equal(manifest.background_color, "#f4efe3");
  assert.deepEqual([...new Set(manifest.icons.map((icon) => icon.sizes))], ["192x192", "512x512"]);
});

test("the service worker parses, names its cache by version and lists the files", () => {
  const source = renderServiceWorker(["index.html", "lessons/L01-big-picture.html"], "abc123");
  assert.doesNotThrow(() => new vm.Script(source));
  assert.match(source, /const CACHE = "ai-course-abc123";/);
  assert.match(source, /"lessons\/L01-big-picture\.html"/);
});
