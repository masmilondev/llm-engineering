// Validates the course data, then writes two things:
// - tracker.html: one self-contained page (styles inlined, no scripts), so it opens anywhere,
//   including the desktop app's static preview pane;
// - the generated parts of the study app for phones (index.html, manifest.webmanifest, sw.js).
// Run after every change to docs/syllabus/progress.mjs or to a lesson: node scripts/build-tracker.mjs

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildApp } from "./build-app.mjs";
import { DEPTH_LABEL, findProblems, loadCourse, root } from "./course.mjs";
import { bn, escapeHtml } from "./text.mjs";

const STATE_LABEL = { written: "লেখা হয়েছে", next: "এরপর লেখা হবে", pending: "বাকি" };

function stateOf(lesson, nextId) {
  if (lesson.status === "written") return "written";
  return lesson.id === nextId ? "next" : "pending";
}

function describe(lesson, state) {
  return `${lesson.id}: ${lesson.title}। সপ্তাহ ${bn(lesson.week)}, ${DEPTH_LABEL[lesson.depth]}, ${STATE_LABEL[state]}।`;
}

function markClass(lesson, state) {
  const shape = lesson.id.startsWith("P") ? " mark--project" : "";
  const fill = state === "pending" ? "" : ` is-${state}`;
  return `mark${shape}${fill}`;
}

function renderChip(lesson) {
  const modifier = lesson.depth === "deep" ? " chip--deep" : "";
  return `<span class="chip${modifier}">${DEPTH_LABEL[lesson.depth]}</span>`;
}

function renderSummary(total, writtenCount) {
  if (writtenCount === total) return `${bn(total)}টা ধাপই লেখা হয়েছে।`;
  return `${bn(total)}টা ধাপের মধ্যে ${bn(writtenCount)}টা লেখা হয়েছে, ${bn(total - writtenCount)}টা বাকি।`;
}

function renderStrip(course, nextId) {
  return course.phases
    .map((phase) => {
      const cells = course.lessons
        .filter((lesson) => lesson.phase === phase.id)
        .map((lesson) => {
          const state = stateOf(lesson, nextId);
          const label = escapeHtml(describe(lesson, state));
          return `<a class="${markClass(lesson, state)}" href="#step-${lesson.id}" title="${label}" aria-label="${label}"></a>`;
        })
        .join("");
      return `        <div class="strip-group" title="${escapeHtml(phase.title)}">${cells}</div>`;
    })
    .join("\n");
}

function renderNext(next) {
  if (!next) return `      <p class="next-title">সব ধাপ লেখা শেষ।</p>`;
  return [
    `      <h2 id="next-heading">এরপর লেখা হবে</h2>`,
    `      <p class="next-title">${next.id}: ${escapeHtml(next.title)}</p>`,
    `      <p class="next-meta">${renderChip(next)}<span>সপ্তাহ ${bn(next.week)}</span></p>`,
    `      <p class="next-hint">নতুন Claude session-এ এই লাইনটা দিন। লাইনে click করলে পুরোটা select হবে।</p>`,
    `      <code class="prompt">docs/syllabus/ROADMAP.md পড়ে পরের ধাপটা (${next.id}) লেখো।</code>`,
  ].join("\n");
}

function renderStep(lesson, nextId) {
  const state = stateOf(lesson, nextId);
  const rowState = state === "pending" ? "" : ` is-${state}`;
  const title = escapeHtml(lesson.title);
  const titleHtml =
    lesson.status === "written"
      ? `<a class="step-title" href="${escapeHtml(lesson.file)}">${title}</a>`
      : `<span class="step-title">${title}</span>`;
  return (
    `          <li class="step${rowState}" id="step-${lesson.id}">` +
    `<span class="${markClass(lesson, state)}" aria-hidden="true"></span>` +
    `<span class="step-id">${lesson.id}</span>${titleHtml}` +
    `<span class="step-meta">${renderChip(lesson)}<span>সপ্তাহ ${bn(lesson.week)}</span>` +
    `<span class="step-state">${STATE_LABEL[state]}</span></span></li>`
  );
}

function renderPhase(phase, course, nextId) {
  const lessons = course.lessons.filter((lesson) => lesson.phase === phase.id);
  const written = lessons.filter((lesson) => lesson.status === "written").length;
  const [firstWeek, lastWeek] = phase.weeks;
  const weeks = firstWeek === lastWeek ? bn(firstWeek) : `${bn(firstWeek)}–${bn(lastWeek)}`;
  return [
    `      <section class="phase">`,
    `        <div class="phase-head">`,
    `          <h2>${escapeHtml(phase.title)}</h2>`,
    `          <p class="phase-meta">সপ্তাহ ${weeks}। ${bn(lessons.length)}টার মধ্যে ${bn(written)}টা লেখা হয়েছে</p>`,
    `        </div>`,
    `        <ol class="steps">`,
    ...lessons.map((lesson) => renderStep(lesson, nextId)),
    `        </ol>`,
    `      </section>`,
  ].join("\n");
}

function renderPage(course, styles) {
  const next = course.lessons.find((lesson) => lesson.status !== "written");
  const nextId = next ? next.id : null;
  const writtenCount = course.lessons.filter((lesson) => lesson.status === "written").length;

  return `<!doctype html>
<!--
  GENERATED FILE: do not edit and do not read it to find progress.
  Source of truth: docs/syllabus/progress.mjs. Rules for writing lessons: docs/syllabus/ROADMAP.md.
  Rebuild with: node scripts/build-tracker.mjs
-->
<html lang="bn">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>AI Engineering শেখার পথ</title>
    <style>
${styles}
    </style>
  </head>
  <body>
    <main class="page">
      <header class="hero">
        <h1>AI Engineering শেখার পথ</h1>
        <p class="summary">${renderSummary(course.lessons.length, writtenCount)}</p>
        <nav class="strip" aria-label="সব ধাপ, phase অনুযায়ী">
${renderStrip(course, nextId)}
        </nav>
        <ul class="legend">
          <li><span class="mark is-written" aria-hidden="true"></span>লেখা হয়েছে</li>
          <li><span class="mark is-next" aria-hidden="true"></span>এরপর লেখা হবে</li>
          <li><span class="mark" aria-hidden="true"></span>বাকি</li>
          <li><span class="mark mark--project" aria-hidden="true"></span>গোল মানে project</li>
        </ul>
      </header>

      <section class="next" aria-labelledby="next-heading">
${renderNext(next)}
      </section>

${course.phases.map((phase) => renderPhase(phase, course, nextId)).join("\n\n")}

      <footer class="notes">
        <p><span class="chip chip--deep">গভীর</span> নিজে ব্যাখ্যা করতে, সিদ্ধান্ত নিতে আর Claude-এর ভুল ধরতে পারতে হবে। পড়তে ৬০–৯০ মিনিট।</p>
        <p><span class="chip">ধারণা</span> জিনিসটা কী, কেন আছে, কখন লাগে জানলেই চলবে। পড়তে ৩০–৪৫ মিনিট।</p>
        <p>প্রতিটা ধাপে কী শিখবেন আর কী বাদ, তা আছে <code>docs/syllabus/steps/</code> folder-এ।</p>
      </footer>
    </main>
  </body>
</html>
`;
}

async function main() {
  let course;
  try {
    course = await loadCourse();
  } catch (error) {
    console.error(`FAIL: could not load docs/syllabus/progress.mjs: ${error.message}`);
    process.exit(1);
  }

  const problems = findProblems(course);
  if (problems.length > 0) {
    console.error(`FAIL: ${problems.length} problem(s). tracker.html was not changed.`);
    for (const problem of problems) console.error(`  - ${problem}`);
    process.exit(1);
  }

  const styles = ["lessons/assets/course.css", "scripts/tracker.css"]
    .map((file) => readFileSync(join(root, file), "utf8").trimEnd())
    .join("\n\n");
  writeFileSync(join(root, "tracker.html"), renderPage(course, styles));

  let cachedFiles;
  try {
    cachedFiles = buildApp(course);
  } catch (error) {
    console.error(`FAIL: tracker.html was written, but the study app was not: ${error.message}`);
    process.exit(1);
  }

  const written = course.lessons.filter((lesson) => lesson.status === "written").length;
  const next = course.lessons.find((lesson) => lesson.status !== "written");
  console.log(
    `OK: ${course.lessons.length} steps, ${written} written, next: ${next ? next.id : "none (all written)"}. ` +
      `Wrote tracker.html and the study app (${cachedFiles} files for offline use)`,
  );
}

await main();
