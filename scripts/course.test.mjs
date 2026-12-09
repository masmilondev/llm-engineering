// Run: node --test scripts/course.test.mjs

import assert from "node:assert/strict";
import { test } from "node:test";
import { findDataProblems, findRoadmapMismatches, parseRoadmapSteps } from "./course.mjs";

const everyFileExists = () => true;
const noFileExists = () => false;

function courseWith(lessonOverrides = {}) {
  return {
    totalWeeks: 16,
    phases: [{ id: 0, title: "প্রস্তুতি", weeks: [1, 1] }],
    lessons: [
      { id: "L01", phase: 0, week: 1, depth: "concept", status: "pending", file: "", title: "বড় ছবি", ...lessonOverrides },
    ],
  };
}

test("a valid pending step has no problems", () => {
  assert.deepEqual(findDataProblems(courseWith(), everyFileExists), []);
});

test("a missing or malformed course is reported, not thrown", () => {
  assert.equal(findDataProblems(undefined, everyFileExists).length, 1);
  assert.equal(findDataProblems({ lessons: "nope" }, everyFileExists).length, 1);
});

test("a written step needs a lesson file that exists", () => {
  const noFile = findDataProblems(courseWith({ status: "written" }), everyFileExists);
  assert.match(noFile[0], /file must look like/);

  const missing = findDataProblems(courseWith({ status: "written", file: "lessons/L01-x.html" }), noFileExists);
  assert.match(missing[0], /file not found/);

  const outside = findDataProblems(courseWith({ status: "written", file: "../secret.html" }), everyFileExists);
  assert.match(outside[0], /file must look like/);

  const good = findDataProblems(courseWith({ status: "written", file: "lessons/L01-x.html" }), everyFileExists);
  assert.deepEqual(good, []);
});

test("bad ids, phases, weeks, depth and status are each reported", () => {
  const problems = findDataProblems(
    courseWith({ id: "lesson1", phase: 9, week: 40, depth: "shallow", status: "done" }),
    everyFileExists,
  );
  assert.equal(problems.length, 5);
});

test("duplicate ids are reported", () => {
  const course = courseWith();
  course.lessons.push({ ...course.lessons[0] });
  assert.match(findDataProblems(course, everyFileExists).join("\n"), /duplicate id/);
});

test("roadmap headings are parsed, including titles that contain brackets", () => {
  const steps = parseRoadmapSteps("## Phase\n### L24: Tool use (function calling) (গভীর)\n- text\n### P1: Project: tool (গভীর)");
  assert.deepEqual(steps, [
    { id: "L24", title: "Tool use (function calling)", depthLabel: "গভীর" },
    { id: "P1", title: "Project: tool", depthLabel: "গভীর" },
  ]);
});

test("title, depth and missing-step differences with the roadmap are reported", () => {
  const course = courseWith();
  assert.deepEqual(findRoadmapMismatches(course, [{ id: "L01", title: "বড় ছবি", depthLabel: "ধারণা" }]), []);
  assert.match(findRoadmapMismatches(course, [{ id: "L01", title: "অন্য নাম", depthLabel: "ধারণা" }])[0], /title differs/);
  assert.match(findRoadmapMismatches(course, [{ id: "L01", title: "বড় ছবি", depthLabel: "গভীর" }])[0], /depth differs/);
  assert.match(findRoadmapMismatches(course, [])[0], /no "### L01:" heading/);
  assert.match(
    findRoadmapMismatches(course, [
      { id: "L01", title: "বড় ছবি", depthLabel: "ধারণা" },
      { id: "L02", title: "নতুন", depthLabel: "গভীর" },
    ])[0],
    /missing from progress\.mjs/,
  );
});

test("project ids may have two digits", () => {
  assert.deepEqual(parseRoadmapSteps("### P10: Project: pilot (গভীর)"), [{ id: "P10", title: "Project: pilot", depthLabel: "গভীর" }]);
  const course = courseWith({ id: "P10" });
  assert.deepEqual(findDataProblems(course, everyFileExists), []);
});
