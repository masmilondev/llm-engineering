// Loads the course data (docs/syllabus/progress.mjs) and checks it against the step files in docs/syllabus/steps/.

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const progressPath = join(root, "docs/syllabus/progress.mjs");
const stepsDir = join(root, "docs/syllabus/steps");

export const DEPTH_LABEL = { deep: "গভীর", concept: "ধারণা" };
const STATUSES = new Set(["pending", "written"]);
const ID_PATTERN = /^(L\d{2}|P\d{1,2})$/;
const LESSON_FILE_PATTERN = /^lessons\/[\w.-]+\.html$/;
const HEADING_PATTERN = /^### (L\d{2}|P\d{1,2}): (.+) \((গভীর|ধারণা)\)$/;

export async function loadCourse() {
  const { default: course } = await import(pathToFileURL(progressPath).href);
  return course;
}

export function parseRoadmapSteps(markdown) {
  return markdown
    .split("\n")
    .map((line) => HEADING_PATTERN.exec(line.trimEnd()))
    .filter(Boolean)
    .map(([, id, title, depthLabel]) => ({ id, title, depthLabel }));
}

function hasCourseShape(course) {
  return Boolean(course) && Array.isArray(course.lessons) && Array.isArray(course.phases);
}

/** Problems inside the data itself. `fileExists` receives a project-relative path. */
export function findDataProblems(course, fileExists) {
  if (!hasCourseShape(course)) return ["progress.mjs must export default { phases: [...], lessons: [...] }"];

  const problems = [];
  const phaseIds = new Set(course.phases.map((phase) => phase.id));
  const seenIds = new Set();

  for (const lesson of course.lessons) {
    const where = `progress.mjs ${lesson.id ?? "(no id)"}`;
    if (!ID_PATTERN.test(lesson.id ?? "")) problems.push(`${where}: id must look like L05 or P2`);
    if (seenIds.has(lesson.id)) problems.push(`${where}: duplicate id`);
    seenIds.add(lesson.id);
    if (!phaseIds.has(lesson.phase)) problems.push(`${where}: unknown phase ${lesson.phase}`);
    if (!Number.isInteger(lesson.week) || lesson.week < 1 || lesson.week > course.totalWeeks) {
      problems.push(`${where}: week must be 1..${course.totalWeeks}`);
    }
    if (!(lesson.depth in DEPTH_LABEL)) problems.push(`${where}: depth must be deep or concept`);
    if (!STATUSES.has(lesson.status)) problems.push(`${where}: status must be pending or written`);
    if (typeof lesson.title !== "string" || lesson.title.trim() === "") problems.push(`${where}: title is empty`);

    if (lesson.status === "written") {
      if (!LESSON_FILE_PATTERN.test(lesson.file ?? "")) {
        problems.push(`${where}: written, so file must look like lessons/<name>.html`);
      } else if (!fileExists(lesson.file)) {
        problems.push(`${where}: file not found: ${lesson.file}`);
      }
    } else if (lesson.file) {
      problems.push(`${where}: has a file but status is not written`);
    }
  }
  return problems;
}

/** Differences between the data and the "### ID: title (depth)" headings of the step files. */
export function findRoadmapMismatches(course, roadmapSteps) {
  const problems = [];
  const roadmapById = new Map(roadmapSteps.map((step) => [step.id, step]));

  for (const lesson of course.lessons) {
    const step = roadmapById.get(lesson.id);
    if (!step) {
      problems.push(`${lesson.id}: in progress.mjs but has no "### ${lesson.id}:" heading in the step files`);
      continue;
    }
    if (step.title !== lesson.title) {
      problems.push(`${lesson.id}: title differs. steps "${step.title}" vs progress.mjs "${lesson.title}"`);
    }
    if (step.depthLabel !== DEPTH_LABEL[lesson.depth]) {
      problems.push(`${lesson.id}: depth differs. steps "${step.depthLabel}" vs progress.mjs "${lesson.depth}"`);
    }
  }

  const lessonIds = new Set(course.lessons.map((lesson) => lesson.id));
  for (const step of roadmapSteps) {
    if (!lessonIds.has(step.id)) problems.push(`${step.id}: in the step files but missing from progress.mjs`);
  }

  const sameOrder =
    roadmapSteps.map((step) => step.id).join(" ") === course.lessons.map((lesson) => lesson.id).join(" ");
  if (problems.length === 0 && !sameOrder) problems.push("Step order differs between the step files and progress.mjs");
  return problems;
}

/** Every problem with the course as it is on disk. An empty list means it is consistent. */
export function findProblems(course) {
  const dataProblems = findDataProblems(course, (file) => existsSync(join(root, file)));
  if (!hasCourseShape(course)) return dataProblems;
  if (!existsSync(stepsDir)) return [...dataProblems, "docs/syllabus/steps/ not found"];
  const stepsMarkdown = readdirSync(stepsDir)
    .filter((name) => name.endsWith(".md"))
    .sort()
    .map((name) => readFileSync(join(stepsDir, name), "utf8"))
    .join("\n");
  return [...dataProblems, ...findRoadmapMismatches(course, parseRoadmapSteps(stepsMarkdown))];
}
