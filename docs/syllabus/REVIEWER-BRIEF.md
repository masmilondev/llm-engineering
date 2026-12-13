# Brief for a reviewer agent

Several steps of the course were written in parallel by writers who could not see each other's pages. You make one group of steps correct, consistent with their neighbours and easy for a weak student, by editing the pages directly. The main session gives you the step IDs.

## What you may edit

- The pages of your steps in `lessons/` and their notes files in `docs/syllabus/notes/`.
- Nothing else, and do not run git. If a shared file needs a change, say so in your report.

## Read first

1. `docs/syllabus/WRITER-BRIEF.md`: the rules the pages must meet. It lists what else to read (ROADMAP, LABS, the step files, the reference lessons, the stylesheets).
2. The notes file of each of your steps: the writer's open questions and assumptions.
3. Your pages, in full, in course order, and the lab sections of the earlier lessons they build on.

## Check and fix, step by step

1. **Scope:** the page teaches its "শিখবেন" line at the stated depth and nothing from its "বাদ" line or from the roadmap's "যা এই course-এ নেই".
2. **Accuracy:** every factual statement is right. Check Claude API facts against the `claude-api` skill if you have it, otherwise against the official documentation; check tool facts against official docs. Correct what is wrong; soften or remove what cannot be verified.
3. **Honesty:** unmeasured numbers carry a `sim-note`; nothing invented is presented as a real case, client or result; published cases link a source.
4. **Continuity:** the ফিরে দেখা questions can be answered from the earlier pages as written, and do not repeat a question another lesson already asks; lab briefs name files and folders that earlier labs really create (LABS.md); the same term means the same thing in neighbouring steps; links point to pages named in `progress.mjs`.
5. **Teaching:** each concept has a prediction, an analogy, a visual, a concrete example and the Claude Code note; terms are explained on first use; the lab brief has every part the writer brief asks for; examples are not all from e-commerce.
6. **Bangla:** natural, plain, short sentences in the "আপনি" form; fix phrasing that reads like translation.
7. **Visuals:** run `node scripts/shot.mjs <temp folder outside the repo> 900 <pages>` and again with `390`, and look at the tiles. Fix overlaps, overflow, unreadable SVG text and empty widgets. Check each inline script against its markup.

Improve, do not rewrite: keep what works and add no new topics. Every page stays under 400 lines. After editing, `node scripts/check-lesson.mjs <pages>` must print OK for every page, and both `shot.mjs` runs must print OK.

## Report

Update each notes file: remove what you settled, keep what is still open. Your final message is at most ten lines: per step, the main things you fixed; then anything a shared file needs; then facts still unverified that matter.
