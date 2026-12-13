// Lints lesson pages before they are committed.
// Run: node scripts/check-lesson.mjs lessons/L07-tokens-1.html lessons/L07-tokens-2.html
// Prints "OK" for each clean file, or every problem found, and exits 1 if any file has problems.

import { readFileSync } from "node:fs";
import { basename } from "node:path";
import { pathToFileURL } from "node:url";
import vm from "node:vm";

export const MAX_LINES = 400;
const LAB_SECTIONS = ["Lab", "বোঝানোর পরীক্ষা", "নিজেকে যাচাই", "Card", "দেখানো"];
const PROJECT_SECTIONS = ["লক্ষ্য", "Architecture", "ধাপ", "শেষ হয়েছে বুঝবেন যখন", "শুরুর prompt", "দেখানো"];
const PAIRED_TAGS = ["section", "figure", "details", "div", "ol", "ul", "dl", "table", "pre", "script", "style", "svg"];
const REMOTE_RESOURCE = /<(link|img|script|video|audio|source|iframe)\b[^>]*\b(src|href)="https?:/i;

/** "part1" and "part2" are the two pages of a গভীর step; "single" is a ধারণা step; "project" is a project guide. */
export function pageKind(fileName) {
  if (/^P\d{1,2}-/.test(fileName)) return "project";
  if (/-1\.html$/.test(fileName)) return "part1";
  if (/-2\.html$/.test(fileName)) return "part2";
  return "single";
}

const count = (html, pattern) => (html.match(pattern) ?? []).length;
const stripTags = (text) => text.replace(/<[^>]+>/g, "").trim();

function headings(html) {
  return [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map((match) => stripTags(match[1]));
}

function scriptProblems(html) {
  const problems = [];
  for (const [, attributes, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\bsrc=/.test(attributes)) continue;
    try {
      new vm.Script(body);
    } catch (error) {
      problems.push(`inline script does not parse: ${error.message}`);
    }
  }
  return problems;
}

function duplicateIds(html) {
  const seen = new Set();
  const duplicates = new Set();
  for (const [, id] of html.matchAll(/\bid="([^"]+)"/g)) {
    if (seen.has(id)) duplicates.add(id);
    seen.add(id);
  }
  return [...duplicates];
}

/** Every problem in one lesson page. An empty list means the page is fine. */
export function findLessonProblems(html, fileName) {
  const problems = [];
  const kind = pageKind(fileName);
  const lineCount = html.split("\n").length - (html.endsWith("\n") ? 1 : 0);

  if (lineCount > MAX_LINES) problems.push(`${lineCount} lines; the limit is ${MAX_LINES}`);
  if (!/<html lang="bn">/.test(html)) problems.push('missing <html lang="bn">');
  for (const sheet of ["assets/course.css", "assets/lesson.css"]) {
    if (!html.includes(`href="${sheet}"`)) problems.push(`does not link ${sheet}`);
  }
  if (html.includes("../assets")) problems.push('uses "../assets"; link stylesheets as "assets/..."');
  if (/<script\b[^>]*\bsrc=/.test(html)) problems.push("loads an external script; scripts must be inline");
  if (REMOTE_RESOURCE.test(html)) problems.push("loads a resource from the network");

  for (const tag of PAIRED_TAGS) {
    const opened = count(html, new RegExp(`<${tag}\\b`, "g"));
    const closed = count(html, new RegExp(`</${tag}>`, "g"));
    if (opened !== closed) problems.push(`<${tag}> opened ${opened} times but closed ${closed} times`);
  }
  for (const id of duplicateIds(html)) problems.push(`duplicate id "${id}"`);
  problems.push(...scriptProblems(html));

  // The phone app's reader recognises a lesson by this element.
  if (!/<main class="lesson"/.test(html)) problems.push('missing <main class="lesson">');

  const titles = headings(html);
  if (kind === "project") {
    for (const section of PROJECT_SECTIONS) {
      if (!titles.some((title) => title.startsWith(section))) problems.push(`missing the "${section}" section`);
    }
    if (count(html, /<figure class="visual"/g) < 1) problems.push("a project guide needs at least one visual");
    return problems;
  }
  if (kind !== "part2") {
    if (!titles.includes("এক নজরে")) problems.push('missing the "এক নজরে" section');
    if (count(html, /class="block block--predict"/g) < 1) problems.push("no prediction (অনুমান) block");
    if (count(html, /<figure class="visual"/g) < 2) problems.push("fewer than two visuals");
  }
  if (kind !== "part1") {
    for (const section of LAB_SECTIONS) {
      if (!titles.some((title) => title.startsWith(section))) problems.push(`missing the "${section}" section`);
    }
  }
  if (kind === "part1" && !html.includes(fileName.replace(/-1\.html$/, "-2.html"))) problems.push("part 1 does not link to part 2");
  if (kind === "part2" && !html.includes(fileName.replace(/-2\.html$/, "-1.html"))) problems.push("part 2 does not link to part 1");

  return problems;
}

function main(files) {
  if (files.length === 0) {
    console.error("usage: node scripts/check-lesson.mjs <lesson.html> [more.html]");
    process.exit(1);
  }
  let failed = false;
  for (const file of files) {
    const problems = findLessonProblems(readFileSync(file, "utf8"), basename(file));
    if (problems.length === 0) {
      console.log(`OK: ${file}`);
      continue;
    }
    failed = true;
    console.error(`FAIL: ${file}`);
    for (const problem of problems) console.error(`  - ${problem}`);
  }
  if (failed) process.exit(1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main(process.argv.slice(2));
