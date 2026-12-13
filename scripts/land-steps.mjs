// Lands finished steps: checks their pages, marks them written, rebuilds the tracker and the
// study app, and makes one commit per step.
// Run: node scripts/land-steps.mjs L14 L15 P1 [--push] [--trailer "Co-Authored-By: Name <mail>"]
// Nothing is changed unless every named step passes the lesson linter first.

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { pathToFileURL } from "node:url";
import { findLessonProblems } from "./check-lesson.mjs";
import { loadCourse, root } from "./course.mjs";

const GENERATED = ["docs/syllabus/progress.mjs", "tracker.html", "index.html", "sw.js", "manifest.webmanifest"];

/** The page files of a step, first page first, or a string saying what is missing. */
export function pagesOf(lesson, fileExists) {
  const stem = `lessons/${lesson.id}-${lesson.slug}`;
  if (fileExists(`${stem}.html`)) return [`${stem}.html`];
  if (!fileExists(`${stem}-1.html`)) return `no page at ${stem}.html or ${stem}-1.html`;
  return fileExists(`${stem}-2.html`) ? [`${stem}-1.html`, `${stem}-2.html`] : `${stem}-2.html is missing`;
}

function parseArgs(args) {
  const trailerAt = args.indexOf("--trailer");
  const trailer = trailerAt >= 0 ? args[trailerAt + 1] : null;
  const ids = args.filter((arg, index) => !arg.startsWith("--") && (trailerAt < 0 || index !== trailerAt + 1));
  return { ids, trailer, push: args.includes("--push") };
}

const run = (command, commandArgs) => execFileSync(command, commandArgs, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
const onDisk = (file) => existsSync(join(root, file));

/** What stops these steps from landing. An empty list means they can land. */
function findBlockers(course, ids) {
  const blockers = [];
  const plan = [];
  for (const id of ids) {
    const lesson = course.lessons.find((candidate) => candidate.id === id);
    if (!lesson) blockers.push(`${id}: not in progress.mjs`);
    else if (lesson.status !== "pending") blockers.push(`${id}: already ${lesson.status}`);
    else if (!lesson.slug) blockers.push(`${id}: has no slug in progress.mjs`);
    if (!lesson || lesson.status !== "pending" || !lesson.slug) continue;

    const pages = pagesOf(lesson, onDisk);
    if (typeof pages === "string") {
      blockers.push(`${id}: ${pages}`);
      continue;
    }
    for (const page of pages) {
      for (const problem of findLessonProblems(readFileSync(join(root, page), "utf8"), basename(page))) {
        blockers.push(`${page}: ${problem}`);
      }
    }
    plan.push({ lesson, pages });
  }
  return { blockers, plan };
}

function land({ lesson, pages }, trailer) {
  const progressPath = join(root, "docs/syllabus/progress.mjs");
  const entry = new RegExp(`(\\{ id: "${lesson.id}", [^\\n]*?)status: "pending", file: ""`);
  const text = readFileSync(progressPath, "utf8");
  if (!entry.test(text)) throw new Error(`${lesson.id}: could not find its pending entry in progress.mjs`);
  writeFileSync(progressPath, text.replace(entry, (_, head) => `${head}status: "written", file: "${pages[0]}"`));

  run("node", ["scripts/build-tracker.mjs"]);
  const notes = `docs/syllabus/notes/${lesson.id}.md`;
  run("git", ["add", ...pages, ...GENERATED, ...(onDisk(notes) ? [notes] : [])]);
  const message = ["-m", `Add ${lesson.id}: ${lesson.slug.replaceAll("-", " ")}`, ...(trailer ? ["-m", trailer] : [])];
  run("git", ["commit", "-q", ...message]);
}

async function main() {
  const { ids, trailer, push } = parseArgs(process.argv.slice(2));
  if (ids.length === 0) {
    console.error('usage: node scripts/land-steps.mjs <ID> [more IDs] [--push] [--trailer "..."]');
    process.exit(1);
  }
  const { blockers, plan } = findBlockers(await loadCourse(), ids);
  if (blockers.length > 0) {
    console.error(`FAIL: nothing was landed. ${blockers.length} problem(s):`);
    for (const blocker of blockers) console.error(`  - ${blocker}`);
    process.exit(1);
  }
  for (const step of plan) {
    try {
      land(step, trailer);
    } catch (error) {
      console.error(`FAIL at ${step.lesson.id}: ${error.stderr || error.message}`);
      process.exit(1);
    }
    console.log(`landed ${step.lesson.id} (${step.pages.length} page${step.pages.length > 1 ? "s" : ""})`);
  }
  if (push) run("git", ["push", "-q"]);
  console.log(`OK: ${plan.length} step(s) landed${push ? " and pushed" : ""}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
