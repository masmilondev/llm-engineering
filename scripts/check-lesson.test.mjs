// Run: node --test scripts/check-lesson.test.mjs

import assert from "node:assert/strict";
import { test } from "node:test";
import { findLessonProblems, MAX_LINES, pageKind } from "./check-lesson.mjs";

const HEAD =
  '<html lang="bn"><link rel="stylesheet" href="assets/course.css"><link rel="stylesheet" href="assets/lesson.css"><main class="lesson"></main>';
const PROJECT =
  '<h2>লক্ষ্য</h2><h2>Architecture</h2><h2>ধাপের checklist</h2><h2>শেষ হয়েছে বুঝবেন যখন</h2><h2>শুরুর prompt</h2><h2>দেখানো</h2><figure class="visual"></figure>';
const IDEAS =
  '<h2>এক নজরে</h2><div class="block block--predict"></div><figure class="visual"></figure><figure class="visual"></figure>';
const CHECKS = "<h2>Lab: কিছু একটা</h2><h2>বোঝানোর পরীক্ষা</h2><h2>নিজেকে যাচাই</h2><h2>Card: কখন কী করব</h2><h2>দেখানো</h2>";

test("a project guide has its own sections and needs no lesson sections", () => {
  assert.equal(pageKind("P1-project-extraction-tool.html"), "project");
  assert.equal(pageKind("P10-project-local-ai-pilot.html"), "project");
  assert.deepEqual(findLessonProblems(HEAD + PROJECT, "P1-project-extraction-tool.html"), []);
  const incomplete = findLessonProblems(HEAD + PROJECT.replace("<h2>শুরুর prompt</h2>", ""), "P1-project-extraction-tool.html");
  assert.match(incomplete.join("\n"), /missing the "শুরুর prompt" section/);
});

test("a page without the lesson element is reported", () => {
  const page = (HEAD + IDEAS + CHECKS).replace('<main class="lesson"></main>', "");
  assert.match(findLessonProblems(page, "L06-next-token.html").join("\n"), /missing <main class="lesson">/);
});

test("the file name decides the kind of page", () => {
  assert.equal(pageKind("L07-tokens-1.html"), "part1");
  assert.equal(pageKind("L07-tokens-2.html"), "part2");
  assert.equal(pageKind("L01-big-picture.html"), "single");
});

test("complete pages of each kind pass", () => {
  assert.deepEqual(findLessonProblems(HEAD + IDEAS + CHECKS, "L06-next-token.html"), []);
  assert.deepEqual(findLessonProblems(`${HEAD}${IDEAS}<a href="L07-tokens-2.html">lab</a>`, "L07-tokens-1.html"), []);
  assert.deepEqual(findLessonProblems(`${HEAD}${CHECKS}<a href="L07-tokens-1.html">back</a>`, "L07-tokens-2.html"), []);
});

test("missing sections and missing links between the two parts are reported", () => {
  assert.match(findLessonProblems(HEAD + IDEAS, "L06-next-token.html").join("\n"), /missing the "Lab" section/);
  assert.match(findLessonProblems(HEAD + CHECKS, "L06-next-token.html").join("\n"), /"এক নজরে"/);
  assert.match(findLessonProblems(HEAD + IDEAS, "L07-tokens-1.html").join("\n"), /does not link to part 2/);
  assert.match(findLessonProblems(HEAD + CHECKS, "L07-tokens-2.html").join("\n"), /does not link to part 1/);
});

test("pages that cannot work in the preview pane or offline are reported", () => {
  const page = HEAD + IDEAS + CHECKS;
  assert.match(findLessonProblems(`${page}<script src="x.js"></script>`, "L06-a.html").join("\n"), /external script/);
  assert.match(findLessonProblems(`${page}<img src="https://example.com/a.png">`, "L06-a.html").join("\n"), /network/);
  assert.match(findLessonProblems(page.replace("assets/lesson.css", "../assets/lesson.css"), "L06-a.html").join("\n"), /"\.\.\/assets"/);
});

test("broken markup, broken scripts, duplicate ids and long pages are reported", () => {
  const page = HEAD + IDEAS + CHECKS;
  assert.match(findLessonProblems(`${page}<details>`, "L06-a.html").join("\n"), /<details> opened 1 times but closed 0/);
  assert.match(findLessonProblems(`${page}<script>const = ;</script>`, "L06-a.html").join("\n"), /does not parse/);
  assert.match(findLessonProblems(`${page}<p id="a"></p><p id="a"></p>`, "L06-a.html").join("\n"), /duplicate id "a"/);
  assert.match(findLessonProblems(page + "\n".repeat(MAX_LINES + 1), "L06-a.html").join("\n"), /the limit is 400/);
});
