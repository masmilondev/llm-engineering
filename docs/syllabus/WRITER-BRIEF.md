# Brief for a writer agent

You are writing one step of a Bangla self-study course on AI engineering, while other agents write neighbouring steps at the same time. The main session gives you the step ID, your file names, and the previous and next page names.

The reader ships production software with Claude Code but is new to how LLMs work. They call themself a weak student who cannot memorize, and they learn by building. They want to build custom and local AI solutions for companies in Bangladesh, from large factories to small workshops, and to start a business on it. Every idea must be practical and visual.

## What you own

- Your lesson page or pages in `lessons/`, and one notes file, `docs/syllabus/notes/<ID>.md`.
- Nothing else. Do not edit stylesheets, scripts, ROADMAP, LABS, step files, `progress.mjs`, `tracker.html`, `index.html` or another lesson, and do not run git. If a shared file needs a change, say so in your notes file.

## Read first, in this order

1. `docs/syllabus/ROADMAP.md`: the sections "শেখার পদ্ধতি" and "Lesson লেখার নিয়ম" are binding.
2. `docs/syllabus/LABS.md`: the lab machine, folders and conventions.
3. The step file that holds your step (`grep -rln "^### <ID>:" docs/syllabus/steps/`), in full. Your entry is your scope: teach its "শিখবেন" line (or build its "বানাবেন" line), build at least its "Visual" line, turn its "Lab" line into the lab, and never teach its "বাদ" line. The other entries show what neighbouring steps cover; leave that to them.
4. `docs/syllabus/progress.mjs`: every step in order. A written step has `file`; a planned one has `slug`, so its page will be `lessons/<ID>-<slug>.html` (one page) or `-1.html` and `-2.html` (two pages).
5. The reference lessons: `lessons/L01-big-picture.html` (one page) and `lessons/L11-sampling-1.html` with `lessons/L11-sampling-2.html` (two pages). Match their voice, markup and section order.
6. `lessons/assets/lesson.css`, `visuals.css` and `widgets.css`: the components you may use, documented in their comments. Link the ones you use as `assets/<name>.css`.
7. The lab sections of earlier lessons your lab builds on, so that file and folder names match. If such a lesson is not written yet, follow LABS.md and note the assumption.

## Page structure

- **ধারণা step:** one page with all nine sections, chip `<span class="chip">ধারণা</span>`.
- **গভীর step:** two pages.
  - Part 1 (`-1.html`): header as in the reference (back link to `../tracker.html`; h1; `lesson-meta` with the ID, `<span class="chip chip--deep">গভীর</span>`, the week, and "দুই ভাগের প্রথম ভাগ: ধারণা আর visual"). Sections 1 to 4: এক নজরে, ফিরে দেখা, one section per concept, সাধারণ ভুল. It ends with a `<div class="next-step">` linking to part 2.
  - Part 2 (`-2.html`): back link to part 1 with the text "প্রথম ভাগে ফিরুন: ধারণা আর visual", the same h1 followed by ": lab আর যাচাই", `lesson-meta` saying "দ্বিতীয় ভাগ". Sections 5 to 9: Lab, বোঝানোর পরীক্ষা, নিজেকে যাচাই, Card, দেখানো. It ends with a next-step box linking to the next step's first page.
- **Project (ID starts with P):** one page, a guide, not a lesson. Its h2s start with "লক্ষ্য", "Architecture", "ধাপ", "শেষ হয়েছে বুঝবেন যখন", "শুরুর prompt" and "দেখানো" (a case-study outline and a two-minute demo script), with at least one visual. It says which earlier labs it reuses, by file name. Its start prompt keeps the plan in `projects/<name>/docs/PLAN.md` (see LABS.md).
- Every page uses `<main class="lesson">` and `<html lang="bn">`, and its `<title>` is "<ID>: <title>" (part 2 adds ": lab আর যাচাই").
- Each concept section has, in order: a prediction (`block block--predict`), an analogy, the visual, a concrete example, and "Claude Code দিয়ে কাজ করার সময় এটা কোথায় লাগে".

## Rules

- **Visuals:** every concept gets one built for it: inline SVG (class `diagram`), CSS, or a widget with an inline `<script>`. No image or video files. Prefer something the reader can operate or step through; use motion to show a process. Every widget shows a meaningful state before any script runs. Unique ids and radio group names. No hard-coded colours and no dark-mode rules: use the tokens.
- **Numbers:** measured (say from what) or made up for illustration and marked with `<p class="sim-note">`. Never present invented numbers as measurements.
- **Facts:** do not state Claude API facts from memory. If your Skill tool lists `claude-api`, load it; otherwise read the official documentation (platform.claude.com/docs) with a web fetch. No model IDs or prices in prose; a price in a widget is an editable input with a pointer to today's price. For other tools, check official docs when unsure, or describe the goal and leave exact commands to the lab's Claude Code. If the field has moved on from what the step file says, teach the current state and record it in your notes.
- **Honesty:** never invent a case study, a client, a company result or a statistic. A real company's name may stand for a kind of business, never with invented facts about it. A published use case needs a source you opened, linked.
- **Examples:** rotate across three settings in the Bangladesh context: e-commerce, a factory (steel, plastic goods, garments, food) and a small business or workshop. Do not use only e-commerce.
- **Lab:** follow LABS.md. Give a brief in Bangla to paste into Claude Code, in `<pre class="brief">`, not the code itself. Include a prediction to write first, what gets built, what to observe, one thing to change and rerun, how the reader verifies Claude's work, expected time and cost, and a "শেষ হয়েছে বুঝবেন যখন" line. The brief names the files it creates and the earlier files it reuses.
- **Bangla:** plain, short sentences, the "আপনি" form, technical terms in English as the industry writes them, Bangla digits in prose. Define each term on first use. No em dashes, no hype, nothing to memorize.
- **Size:** every page stays under 400 lines; keep each paragraph on one line.
- **Links:** inside the course, only to pages named in `progress.mjs` (by `file` or by `slug`) and to `../tracker.html`. A link to official documentation or to a source you opened is welcome as a normal `https` link.

## Verify before you finish

1. `node scripts/check-lesson.mjs <your pages>` until every page prints OK.
2. `node scripts/shot.mjs <a temp folder outside the repo> 900 <your pages>` and again with `390`. Both must print OK. Look at the screenshot tiles: fix overlaps, clipped labels, unreadable SVG text and empty widgets.
3. Re-read each page once from top to bottom: every script matches its markup, and the Bangla reads naturally.

## Notes file and report

Write `docs/syllabus/notes/<ID>.md`, at most 30 lines, in English:

- one line per visual and one for the lab;
- facts you could not verify, with how you worded them;
- assumptions about other steps (file names, what an earlier lab created);
- anything a shared file needs.

Your final message to the main session is at most six lines: the files with line counts, whether both checks pass, and anything the main session must act on. The details belong in the notes file.
