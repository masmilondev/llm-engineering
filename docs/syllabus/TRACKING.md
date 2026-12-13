# Tracking: writing the remaining steps

Started 2026-12-13. The user asked for every remaining step to be written: L14–L92 and P1–P11 (90 steps).

## Where the job stands (stopped on 2026-12-13 at the user's request)

The user asked to stop once the running writers finished, and to do the rest later. Nothing is running. Start again only when the user asks.

- **Landed and pushed (24 steps):** L01–L23 and P1. Groups G01, G02 and G03 are done.
- **Written, NOT reviewed, NOT committed (5 steps):** L24, L25, L26, L27, L28. Their pages are untracked files in `lessons/` and their notes are untracked files in `docs/syllabus/notes/`. They pass `check-lesson.mjs`. They are deliberately not in git: an unreviewed lesson must not reach the public site, and L23's next-step link already points at L24's page. Do not delete them.
- **Not written (74 steps):** P2, L29–L92, P3–P11.

To continue, in this order:

1. Review G04 (L24 L25 L26 L27) with one reviewer agent, then land it. Things for that reviewer: L27's first recall question assumes L26 teaches the permission filter at retrieval; L26 makes small changes to `index.py`, `chunking.py` and `answer.py`, so walk the labs L20 to L26 in order as a reader; L24 part 1 has no room under 400 lines.
2. Write P2 (it reuses `lab/rag/` as LABS.md describes it), L29 and L30. L28 is already written; its lab stops at two requests on purpose, and its notes say what L29's loop must finish. Then review G05 (P2 L28 L29 L30) and land it. L28's lab brief names `lab/L27-text-to-sql/guard.py`: check it after L27's review.
3. When L28 lands, add a dated line to ROADMAP's "Roadmap-এর পরিবর্তন": the lab has three tools instead of two, and strict tool use, server tools and `pause_turn` are taught briefly. L26's notes may ask for one too.
4. Go on from G06 as the table below says.

## How the job runs

- One writer agent per step, in course order, following `WRITER-BRIEF.md`. At most three agents run at once (the user asked for a slow pace).
- When every step of a group is written, one reviewer agent takes the group, following `REVIEWER-BRIEF.md`.
- When the review is done: `node scripts/land-steps.mjs <IDs> --push --trailer "<co-author line>"`. It lints, marks the steps written, rebuilds the tracker and the phone app, commits each step and pushes.
- Each writer leaves `docs/syllabus/notes/<ID>.md`; the reviewer updates it.

## After a compaction or a new session

1. Read this file.
2. Run `git status --short`, `git log --oneline | head -5` and `node scripts/build-tracker.mjs`.
3. Check which agents are still running before starting more. A step with a page on disk but no line in the log below was being written when the session stopped: check the page with `check-lesson.mjs` before deciding to keep or rewrite it.

## Groups

A group is reviewed and landed together.

| Group | Steps |
|---|---|
| G01 | L14 L15 L16 L17 |
| G02 | L18 L19 P1 |
| G03 | L20 L21 L22 L23 |
| G04 | L24 L25 L26 L27 |
| G05 | P2 L28 L29 L30 |
| G06 | L31 L32 L33 L34 |
| G07 | L35 L36 P3 |
| G08 | L37 L38 L39 L40 |
| G09 | L41 P4 L42 L43 |
| G10 | L44 L45 L46 |
| G11 | L47 L48 L49 L50 |
| G12 | L51 L52 L53 P5 |
| G13 | L54 L55 L56 L57 |
| G14 | L58 L59 L60 L61 |
| G15 | L62 L63 L64 L65 |
| G16 | P6 P7 |
| G17 | L66 L67 L68 L69 P8 |
| G18 | L70 L71 L72 L73 |
| G19 | L74 L75 L76 P9 |
| G20 | L77 L78 L79 L80 |
| G21 | L81 L82 L83 L84 P10 |
| G22 | L85 L86 L87 L88 |
| G23 | L89 L90 L91 L92 P11 |

## Log

One line per event, newest last: `written <ID>`, `reviewed <group>`, `landed <group>`, and anything that went wrong.

- 2026-12-13: job prepared (slugs in progress.mjs, briefs, shot.mjs, land-steps.mjs).
- written L16
- written L15
- written L14
- written L17 (G01 complete, review started)
- written L18
- written L19
- reviewed G01
- landed G01 (L14 L15 L16 L17), pushed
- written L20
- written P1 (G02 complete, review started)
- reviewed G02
- landed G02 (L18 L19 P1), pushed
- written L21
- 2026-12-13: the user asked to STOP after G09 (L43, the end of phase 7). Do not start G10 or later (L44–L92, P5–P11) until the user asks; they will be written in a later session.
- written L22
- written L23 (G03 complete, review started)
- written L24
- written L25
- reviewed G03
- landed G03 (L20 L21 L22 L23), pushed
- 2026-12-13: the user asked to STOP as soon as the running writers (L26, L27, L28) finish. Start no new agent, writer or reviewer. This replaces the earlier stop point (L43).
- written L26 (not reviewed)
- written L27 (not reviewed; its first recall question assumes L26 teaches the permission filter at retrieval: check in review)
- 2026-12-13: stopped at the user's request. Written and not reviewed: L24 L25 L26 L27 L28 (L28 logged here). See "Where the job stands".
