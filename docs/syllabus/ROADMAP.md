# AI Engineering শেখার Roadmap (Claude Code দিয়ে কাজ করা developer-এর জন্য: মূল course ২৮ সপ্তাহ, বিশেষ track ১২ সপ্তাহ)

> **নতুন Claude session:** এই ফাইলটাই নির্দেশনা। "Lesson লেখার নিয়ম" অংশ মেনে
> `docs/syllabus/progress.mjs`-এর প্রথম `pending` ধাপটা লিখুন। পুরো course নতুন করে plan করবেন না।

## লক্ষ্য

- **কে:** একজন developer, যিনি Claude Code দিয়ে production-মানের software বানান। LLM-এর ভেতরের কাজ তাঁর কাছে নতুন। মুখস্থ করে নয়, বানিয়ে শেখেন।
- **পরিধি:** AI engineering-এর পুরোটা: তৈরি model-এর উপর app আর agent বানানো, agent চালানোর harness, model নিজের মতো করে নেওয়া (fine-tuning, distillation), দ্রুত আর সস্তা করা (optimization), আর একটা company-র জন্য custom solution বানিয়ে চালু করে দেওয়া (forward deployed engineering)। সাথে নানা industry-র আসল use case, নিজে idea বের করা, নিজের কাজ দেখানো আর নিজের business শুরু করা। মূল course-এর পরে তিনটা বিশেষ track: multimodal (ছবি, audio, video), কারখানা আর SME-র জন্য local AI, আর physical AI (ESP32, Raspberry Pi)।
- **শেষে যা পারবেন:** একটা company-র সমস্যা বুঝে সেরা সমাধান design করা; prompt, RAG, agent আর harness দিয়ে তা বানানো; দরকারে model fine-tune আর optimize করা; মান মাপা, নিরাপদ রাখা, খরচ হিসাব করা; চালু করে বুঝিয়ে দেওয়া; নিজের কাজের প্রমাণ দেখিয়ে client পাওয়া।
- **Claude Code:** প্রতিটা ধাপের lab Claude Code দিয়ে হবে। Code Claude লিখবে; আপনার কাজ চাওয়া, বোঝা আর যাচাই করা। তাই কোথাও হাতে algorithm বা training loop লেখা নেই।
- **সময়:** মূল course ২৮ সপ্তাহ (৭৭ ধাপ), তারপর তিনটা বিশেষ track মিলিয়ে ১২ সপ্তাহ (২৬ ধাপ)। দিনে ২–৩ ঘণ্টা। সব মিলিয়ে ৯২টা lesson আর ১১টা project, মোট ১০৩ ধাপ।
- **তিন মাইলফলক:** ১৯ সপ্তাহ শেষে তৈরি model আর API দিয়ে company-র জন্য custom solution বানিয়ে দিতে পারবেন। ২৬ সপ্তাহ শেষে model customize, train আর optimize করেও, একটা পূর্ণ capstone সহ। ২৮ সপ্তাহ শেষে নিজের offer, portfolio আর client পাওয়ার পথ তৈরি।
- **বিশেষ track:** তিনটা track একটা আরেকটার উপর খুব কম নির্ভর করে। যেটা আপনার client-এর কাজে আগে লাগবে সেটা আগে নিতে পারেন, তবে মূল course-এর ২৪ সপ্তাহ (optimization পর্যন্ত) শেষ করার পরে।
- **শিখতে শিখতে দেখানো:** প্রথম সপ্তাহ থেকে প্রতিটা ধাপের ফল দিয়ে content বানাবেন, যাতে course শেষ হওয়ার আগেই লোকে আপনার দক্ষতা চেনে।
- **নীতি:** যেটা জানা দরকার নেই, সেটা এখানে নেই। প্রতিটা ধাপে লেখা আছে কতটুকু জানতে হবে আর কী বাদ।
- **ধরে নেওয়া হয়েছে:** Git আর terminal জানা আছে। Lab-এর code Python-এ (এই ক্ষেত্রের মূল ভাষা)।
- **যন্ত্র:** নিজের PC: Windows 11 (WSL2 সহ), Ryzen 9 9900X, RTX 5070 Ti (16 GB VRAM), 64 GB RAM। সব lab এই এক মেশিনেই হবে।

## ফাইলগুলো

| ফাইল | কাজ |
|---|---|
| `docs/syllabus/ROADMAP.md` | এই ফাইল: লক্ষ্য, শেখার পদ্ধতি, সপ্তাহের পরিকল্পনা আর lesson লেখার নিয়ম |
| `docs/syllabus/steps/` | প্রতি phase-এর একটা ফাইল: প্রতিটা ধাপে কী শিখবেন, কোন visual, কোন lab, কী বাদ |
| `docs/syllabus/LABS.md` | Lab-এর পরিবেশ, folder আর model-এর নিয়ম |
| `docs/syllabus/progress.mjs` | কোন ধাপ লেখা হয়েছে তার একমাত্র হিসাব |
| `tracker.html` | Browser-এ খুললে অগ্রগতি দেখায়। Script দিয়ে তৈরি হয়, হাতে বদলাবেন না |
| `index.html`, `reader.html`, `app/`, `sw.js`, `manifest.webmanifest` | Phone-এর study app। `index.html`, `sw.js` আর manifest script দিয়ে তৈরি হয়, হাতে বদলাবেন না |
| `lessons/` | লেখা lesson-গুলো (HTML), আর `lessons/assets/`-এ তাদের CSS |
| `lab/` | Lab-এর code, যা আপনি Claude Code দিয়ে বানাবেন |
| `scripts/build-tracker.mjs` | হিসাব যাচাই করে `tracker.html` নতুন করে বানায় |

## Phone-এ পড়া

Course-টা phone-এ app-এর মতো install করা যায়: https://masmilondev.github.io/llm-engineering/

- Android-এর Chrome-এ link-টা খুলে "App হিসেবে install করুন" বোতাম চাপুন, অথবা Chrome-এর menu থেকে "Add to Home screen"।
- একবার খোলার পর offline-ও চলে। নতুন lesson push হলে পরের বার online-এ খুললেই চলে আসে।
- "শেখা শেষ" চিহ্ন, থেমে যাওয়া জায়গা আর লেখার আকার শুধু ওই phone-এই জমা থাকে।
- Lab-গুলো PC-তে করতে হবে; app পড়া, visual আর যাচাইয়ের প্রশ্নের জন্য।

## গভীরতার মাপ

| মাপ | মানে | সময় |
|---|---|---|
| **গভীর** | নিজে ব্যাখ্যা করতে, design-এর সিদ্ধান্ত নিতে আর Claude-এর ভুল ধরতে পারতে হবে। পূর্ণ lab আছে। | পড়া ৩০–৪০ মিনিট, lab ৬০–৯০ মিনিট |
| **ধারণা** | জিনিসটা কী, কেন আছে, কখন লাগে জানলেই চলবে। ছোট lab আছে। | পড়া ২০–৩০ মিনিট, lab ১০–১৫ মিনিট |

## শেখার পদ্ধতি

এই course মুখস্থ করার জন্য নয়। আপনি বানিয়ে শেখেন, তাই প্রতিটা ধাপ এই ছয় কাজে সাজানো:

1. **অনুমান:** পড়ার আগে একটা প্রশ্নে নিজে আন্দাজ করুন। ভুল হলেও লাভ, কারণ তখন ঠিক উত্তরটা মনে গেঁথে যায়।
2. **দেখা:** ছবি আর নাড়ানো যায় এমন visual দিয়ে ধারণাটা দেখুন।
3. **করা:** Claude Code দিয়ে আসল model-এ lab চালান। ফল নিজের চোখে দেখুন, তারপর একটা জিনিস বদলে আবার চালান।
4. **বোঝানো:** নিজের ভাষায় Claude-কে বুঝিয়ে বলুন। Claude পরীক্ষকের মতো ফাঁক ধরবে আর ইঙ্গিত দেবে।
5. **জমানো:** শেষে এক পাতার card থাকে ("কখন কী করব")। ওটা মনে রাখতে হবে না, দরকারে খুলে দেখবেন।
6. **দেখানো:** Lab-এর ফল থেকে একটা ছোট post বানান। সপ্তাহে দুটো করে জমলে course শেষ হওয়ার আগেই লোকে আপনার দক্ষতা চিনবে।

সাথে আরও চারটা নিয়ম:

- **ফিরে দেখা:** প্রতিটা lesson শুরু হয় আগের lesson-গুলোর তিনটা প্রশ্ন দিয়ে। পুরনো জিনিস এভাবে নিজে থেকেই ফিরে আসে, আলাদা করে revise করতে হয় না।
- **চেনা উদাহরণ আর আসল use case:** উদাহরণ আসে আপনার চেনা জগৎ থেকে (e-commerce-এর পণ্য, order, customer support, SEO content)। সাথে প্রতিটা lesson-এ থাকে অন্য দুটো industry-তে এই জিনিস কোথায় লাগে।
- **এগোনোর শর্ত:** Lab চলেছে আর বোঝানোর পরীক্ষায় পাস করেছেন, তবেই পরের ধাপ। তাড়াহুড়ো করে এগোলে পরে আটকাবেন।
- **না বুঝলে:** Claude-কে বলুন কোন অংশ পরিষ্কার হয়নি। সে ওই lesson-এ অন্য উদাহরণ আর নতুন ছবি দিয়ে "আরেকভাবে দেখুন" অংশ যোগ করবে।

দিনের ছন্দ (২–৩ ঘণ্টা): ৩০–৪০ মিনিট পড়া আর visual, ৬০–৯০ মিনিট lab, ১৫ মিনিট বোঝানো আর card। সপ্তাহে দুই দিন আরও ২০ মিনিট post-এর জন্য।

Lab-এ আসল model লাগে, তাই API-র সামান্য খরচ আছে। GPU-র lab-গুলো (model চালানো, fine-tuning, serving) আপনার নিজের PC-তেই হবে, ভাড়া লাগবে না। প্রতিটা lab-এ আনুমানিক খরচ লেখা থাকবে।

## Lesson লেখার নিয়ম (for Claude sessions)

When the user asks for the next lesson (or hands you this file):

1. Read `docs/syllabus/progress.mjs`. The next step is the first entry with `status: "pending"`, in array order. Do not skip ahead unless the user names a step.
2. Find that step's entry with `grep -rn "^### <ID>:" docs/syllabus/steps/` and read only that entry and the one before it, so the new lesson builds on the last. Skim the most recent file in `lessons/` to match its structure and components.
3. Write the lesson. A ধারণা step is one page, `lessons/<ID>-<slug>.html`. A গভীর step is two pages that link to each other: `lessons/<ID>-<slug>-1.html` holds sections 1–4 (ideas and visuals) and `lessons/<ID>-<slug>-2.html` holds sections 5–9 (lab and checks). A project guide is one page.
4. In `progress.mjs`, set that entry to `status: "written"` and `file` to the single page, or to part 1 of a two-page step. Change nothing else.
5. Run `node scripts/check-lesson.mjs <your pages>` and `node scripts/build-tracker.mjs`; both must print `OK`. Never edit `tracker.html` by hand. Open each page in a browser and confirm every visual renders and the console is clean. The build also regenerates the phone study app (`index.html`, `manifest.webmanifest`, `sw.js`), which is how a new lesson reaches the reader's phone: commit those files too.
6. Commit the step on its own and push it: `git add -A && git commit -m "Add <ID>: <short title>" && git push`. The user asked for every change to be tracked in git and kept on GitHub (`origin`).
7. Report what was written and which ID is next. One step per request unless the user asks for more.

When several steps are written at once: each step gets its own writer agent that follows `docs/syllabus/WRITER-BRIEF.md`, each group of about four steps gets a reviewer that follows `docs/syllabus/REVIEWER-BRIEF.md`, and `node scripts/land-steps.mjs <IDs> --push` does steps 4 to 6 for the group. `docs/syllabus/TRACKING.md` records where such a job stands. A project guide is linted as a project: its sections are listed in the writer brief.

**Scope**
- Cover exactly the "শিখবেন" (or "বানাবেন") line, at the stated depth. Never teach what is on the "বাদ" line or in "যা এই course-এ নেই", not even as an aside. If one of those is unavoidable, name it in one sentence and move on.
- গভীর: worked examples with real values, failure cases, a decision rule, mistakes that AI-written code makes here, a full lab.
- ধারণা: what, why, when to reach for it. No implementation detail. About half the length, with a short lab (10–15 minutes).
- The reader works through Claude Code. Never ask them to hand-write an algorithm, a training loop or boilerplate: have them brief Claude, read what it wrote, and verify it.
- If the field has changed since this file was written (new model behaviour, renamed tools), teach the current state and add a dated note under "Roadmap-এর পরিবর্তন".

**The reader**
- Learns by building, not by memorizing, and says so. Never ask them to memorize; when a term returns after a gap, re-explain it in a few words.
- Already ships production software with Claude Code. LLM internals are new. Define each term on first use, in plain words and short sentences, with no math notation.
- Examples rotate across three settings, in the Bangladesh context: e-commerce (products, orders, customer support, SEO content), a factory (steel, plastic goods, garments, food) and a small business or workshop. Use Bangla text where natural. A real company's name may stand for a kind of business, never with invented facts about it.
- Wants to build custom AI solutions for companies and start a business on that. Tie each technique to where it earns its keep in real work.
- If they say a part was unclear, add an "আরেকভাবে দেখুন" block to that lesson with a different analogy and a new visual, instead of only answering in chat.

**Format of every lesson**
- Language: Bangla in Bengali script, technical terms in English as the industry uses them.
- Sections in this order (they implement "শেখার পদ্ধতি" above):
  1. এক নজরে: what this is, why it matters to someone who builds with AI, two industries where it is used, time needed, expected lab cost
  2. ফিরে দেখা: three recall questions with hidden answers, from the previous step, a step about a week back, and an older one (fewer while the course is young; none in L01)
  3. One section per concept: a prediction question the reader answers first (অনুমান), an everyday analogy, the visual, a concrete example with real values, then "Claude Code দিয়ে কাজ করার সময় এটা কোথায় লাগে"
  4. সাধারণ ভুল (গভীর only)
  5. Lab: the step's "Lab" line as a guided experiment on a real model, API or dataset, never a simulation. Give the brief to paste into Claude Code, what gets built, a prediction to write down before running, what to observe, one thing to change and rerun, and how to verify Claude's work. The result must be something to look at: a chart, a table or a small page.
  6. বোঝানোর পরীক্ষা: a prompt to paste that turns Claude into an examiner. It lists the step's key points, has the reader explain each in their own words, and gives hints instead of answers.
  7. নিজেকে যাচাই: 4–6 questions with hidden answers
  8. Card: a one-screen "কখন কী করব" decision card (a reference to look up later, not a summary to memorize)
  9. দেখানো: one post idea built from this step's lab result: what to screenshot, the one finding worth sharing, and a first line in Bangla and in English. Then a link to the next step.
- Project guides (P1–P11) use: লক্ষ্য, architecture diagram, ধাপের checklist, "শেষ হয়েছে বুঝবেন যখন" (acceptance checks), Claude-কে দেওয়ার মতো শুরুর prompt, and a case-study outline with a two-minute demo script.

**Real use cases and honest claims**
- An industry use case is described as a pattern. Name a company or quote a number only from a source you opened in this session, and link it. Never invent a case study, a client or a result.
- Content the reader publishes says what they built and learned. Never suggest claiming skills, clients or results they do not have.
- A number in a visual is either measured (say from what) or marked as made up for illustration with a `sim-note`. Never present invented numbers as measurements; the lab is where the reader sees real ones.

**Labs**
- Lab code lives in `lab/<ID>-<slug>/`, written by Claude Code in the reader's own session, not shipped inside the lesson. The lesson gives the brief and the checks.
- Labs default to Python, with Streamlit for anything that needs a UI, unless the reader asks for another stack.
- The labs of Phase 1 each add one tab to a single app, `lab/playground/`.
- State what each lab costs in API calls, and offer the cheapest route that still uses a real model.
- Every lab runs on the reader's own GPU PC: Windows 11 with WSL2, RTX 5070 Ti (16 GB VRAM), Ryzen 9 9900X, 64 GB RAM. `docs/syllabus/LABS.md` holds the lab conventions (shell, Python environment, folders, the playground app, default models): read it before writing a lab.
- Secrets stay in `.env`, which is git-ignored. Never print or commit a key.
- Hardware labs (the physical AI track) list every part with an approximate price, use low voltage only, and never have the reader work on mains wiring. Claude Code writes the firmware; the reader flashes it and checks the readings.

**Visual rule (hard requirement)**
- Every concept gets a visual made for it: an inline SVG diagram, a step-through, or a small interactive widget (slider, toggle, text input). No concept is explained by text alone.
- Visuals use real example values (actual tokens, numbers, prompts) with Bangla labels. The "Visual" line of each entry is the minimum.
- No decorative images and no CDN or network dependency: the page must work offline from `file://`. Show a process with motion built in the page (CSS or inline script). If a video file is ever made, it goes in `media/video/`, which is git-ignored, and the lesson must still teach without it.

**Style and files**
- Link `assets/course.css` (tokens and base type), `assets/lesson.css` (text components: block, reveal, ask, brief), `assets/visuals.css` (diagram components: picker, track, flow, compare, sheet) and, when used, `assets/widgets.css` (interactive and data components: control, btn, hbars, tokens, codeblock, annotated, diff, meter, heat, out, diagram). All live in `lessons/assets/`, with their markup documented in comments. Reuse their components and add only what is missing, keeping each file under 400 lines.
- Put all JavaScript in inline `<script>` tags. The desktop app's preview pane shows a page as a static snapshot: it loads stylesheets from the page's own folder or below, but no external script files and no `../` paths (verified 2026-12-08).
- Every widget shows a meaningful default state before any script runs, and hidden answers use `<details>`, so the page still teaches with scripts off.
- Every page stays under 400 lines; `check-lesson.mjs` enforces it. That is why a গভীর step is two pages.
- One theme: paper, set in `course.css`. The reader asked for paper by default, so do not add dark-mode rules or hard-coded colours; use the tokens. Respect `prefers-reduced-motion`; keyboard focus must be visible.

## সপ্তাহ অনুযায়ী পরিকল্পনা

| সপ্তাহ | ধাপ | সপ্তাহ শেষে যা পারবেন |
|---|---|---|
| ১ | L01–L05 | পরিবেশ তৈরি, প্রথম API call, Claude Code-এর পদ্ধতি, প্রথম post |
| ২ | L06–L09 | নিজের LLM playground-এর প্রথম চার tab: next token, token, embedding, attention |
| ৩ | L10–L13 | Context window, sampling আর hallucination নিজে পরীক্ষা করা; model বাছা |
| ৪ | L14–L16 | নিজের chat, ভালো prompt লেখা, কঠিন কাজ ভাগ করা |
| ৫ | L17–L19, P1 | Code-এ ব্যবহারযোগ্য output, খরচের হিসাব, প্রথম project |
| ৬ | L20–L22 | RAG-এর গঠন, chunking, vector database |
| ৭ | L23–L25 | Retrieval ভালো করা, RAG মাপা আর debug করা |
| ৮ | L26–L27, P2 শুরু | Company-র data pipeline আর database-এর সাথে কাজ |
| ৯ | P2 শেষ | নিজের document-এর উপর চলা RAG app |
| ১০ | L28–L30 | Tool use, agent loop, context সামলানো |
| ১১ | L31–L33 | MCP server বানানো, agent-এ লাগাম দেওয়া, harness-এর গঠন বোঝা |
| ১২ | L34–L36 | Harness সাজানো আর নিজে বানানো, লম্বা কাজ সামলানো |
| ১৩ | P3, L37 | নিজের harness-এ চলা support agent, eval-এর ভিত্তি |
| ১৪ | L38–L40 | Grader, eval pipeline, agent মাপা |
| ১৫ | L41, P4, L42 | Tracing আর eval সহ app, prompt injection বোঝা |
| ১৬ | L43–L45 | নিজের app-এর security review, production architecture, deploy |
| ১৭ | L46–L48 | Customer-এর environment, industry-র use case, নিজে idea বের করা |
| ১৮ | L49–L51 | Discovery, solution design, company-র system-এ জোড়া লাগানো |
| ১৯ | L52–L53, P5 | Handover, client-এর codebase-এ কাজ, একটা পূর্ণ proposal |
| ২০ | L54–L56 | Fine-tune করবেন কি না ঠিক করা, open model আর training বোঝা |
| ২১ | L57–L59 | Dataset বানানো, fine-tune চালানো, ফল মাপা |
| ২২ | L60–L62 | Distillation, বাকি customization, inference-এর খরচ বোঝা |
| ২৩ | L63–L65 | Quantization, নিজে serve করা, খরচ আর latency কমানো |
| ২৪ | P6 | নিজের fine-tune করা model চালু |
| ২৫ | P7 শুরু | Capstone: design থেকে build |
| ২৬ | P7 শেষ | একটা company-র জন্য চালু, বুঝিয়ে দেওয়া custom AI solution |
| ২৭ | L66–L68 | নিজের offer, portfolio আর client পাওয়ার পথ |
| ২৮ | L69, P8 | দাম আর proposal, নিজের business চালুর kit |
| ২৯ | L70–L71 | ছবি বোঝানো আর নিজের detector train করা |
| ৩০ | L72–L73 | কাগজ থেকে তথ্য তোলা, বাংলা কথা লেখায় বদলানো |
| ৩১ | L74–L75 | Voice সহকারী, video থেকে ঘটনা ধরা |
| ৩২ | L76, P9 | কথা আর ছবি দিয়ে মান যাচাইয়ের খাতা |
| ৩৩ | L77–L79 | কারখানা আর ছোট ব্যবসার কাজ বোঝা, use case চেনা |
| ৩৪ | L80–L81 | Local নাকি cloud ঠিক করা, নিজের PC-কে অফিসের AI server বানানো |
| ৩৫ | L82–L83 | Local stack বসানো, client-এর সাথে use case workshop চালানো |
| ৩৬ | L84, P10 | কারখানার data-র সাথে জোড়া, একটা local AI pilot |
| ৩৭ | L85–L86 | Physical AI-র মানচিত্র, ESP32 থেকে data পাঠানো |
| ৩৮ | L87–L88 | Raspberry Pi-তে camera আর model, ESP32-এ ছোট model |
| ৩৯ | L89–L90 | নষ্ট হওয়ার আগে টের পাওয়া, agent-কে যন্ত্রের সাথে জোড়া |
| ৪০ | L91–L92, P11 | মাঠের বাস্তবতা, একটা machine monitor station |

সপ্তাহ ২৯ থেকে ৪০ তিনটা বিশেষ track। মূল course ২৮ সপ্তাহেই শেষ হয়।

## যা এই course-এ নেই

এই পথে এগুলো পড়া বা লেখা হবে না:

- Linear algebra, calculus আর probability-র সূত্র
- Backpropagation-এর অঙ্ক, হাতে training loop লেখা, নিজে GPT বানানো
- RNN/LSTM আর CNN-এর তত্ত্ব, classical ML algorithm (forecasting, recommendation)
- শূন্য থেকে model pretrain করা, scaling law
- Inference engine-এর ভেতরের কাজ, GPU ও CUDA programming
- Kubernetes আর GPU cluster চালানো
- LangChain বা LlamaIndex-এর syntax মুখস্থ করা
- Research paper পড়া
- ছবি, audio বা video তৈরির model নিজে train করা
- Circuit আর PCB design, PLC programming, robot-এর গতির অঙ্ক, বাড়ির বিদ্যুতের লাইনে কাজ
- Company নিবন্ধন, কর আর আইনি পরামর্শ
- বিজ্ঞাপন চালানো আর follower বাড়ানোর কৌশল

## অবস্থা

- [x] Roadmap লেখা (২০২৬-১২-০৮)
- [x] Tracker আর যাচাইয়ের script তৈরি (২০২৬-১২-০৮)
- [ ] ১০৩টা ধাপ লেখা: কোনটা হয়েছে তার হিসাব `progress.mjs`-এ, দেখতে `tracker.html` খুলুন

## Roadmap-এর পরিবর্তন

কোনো ধাপ যোগ, বাদ বা নাম বদলালে এখানে তারিখ সহ এক লাইন লিখুন, আর `steps/`-এর ফাইলে ও `progress.mjs`-এ একই বদল করুন।

- ২০২৬-১২-০৮: পরিধি LLM engineering থেকে AI engineering করা হয়েছে; harness engineering phase আর agent মাপার lesson যোগ হয়েছে (৪৪ থেকে ৪৮ ধাপ)।
- ২০২৬-১২-০৮: পরিধি পুরো AI engineering করা হয়েছে, যাতে forward deployed engineer হিসেবে company-র custom solution বানানো যায়। যোগ হয়েছে: company-র data pipeline আর text-to-SQL, production ও LLMOps phase, forward deployed engineering phase, model customization ও training phase, optimization ও serving phase। Claude Code-এর পদ্ধতি শুরুতে আনা হয়েছে (L04)। ৪৮ ধাপ থেকে ৬৯, ১৭ সপ্তাহ থেকে ২৫। ধাপের বিস্তারিত `STEPS.md`-এ সরানো হয়েছে। তখনো কোনো lesson লেখা হয়নি, তাই ID নতুন করে সাজানো হয়েছে।
- ২০২৬-১২-০৮: শেখার পদ্ধতি যোগ হয়েছে (অনুমান, দেখা, করা, বোঝানো, জমানো, দেখানো) আর প্রতিটা lesson-এ আসল model-এ চালানো Lab। নতুন lesson: personal brand-এর ভিত্তি (L05), industry-র use case (L47), নিজে idea বের করা (L48)। নতুন phase: নিজের brand ও business (L66–L69, P8)। ৬৯ ধাপ থেকে ৭৭, ২৫ সপ্তাহ থেকে ২৮। ধাপের বিস্তারিত phase অনুযায়ী `steps/` folder-এ ভাগ হয়েছে। Git চালু, প্রতিটা ধাপ আলাদা commit।
- ২০২৬-১২-০৯: GPU-র lab-গুলো ভাড়া করা GPU-র বদলে নিজের PC ধরে লেখা হয়েছে (RTX 5070 Ti, 16 GB VRAM)। Lesson-এর CSS দুই ফাইলে ভাগ হয়েছে: `lesson.css` আর `visuals.css`।
- ২০২৬-১২-০৯: সব lab নিজের GPU PC-তে, এক মেশিনে করার সিদ্ধান্ত হয়েছে।
- ২০২৬-১২-০৯: PC-তে Windows 11 আর WSL2 নিশ্চিত হয়েছে। গভীর ধাপ এখন দুই পাতায় (ধারণা, তারপর lab), প্রতিটা পাতা ৪০০ লাইনের নিচে। Lab-এর নিয়ম `LABS.md`-এ, lesson যাচাইয়ের script `check-lesson.mjs`, নতুন component `widgets.css`-এ। প্রতিটা commit এখন GitHub-এ push হয়। Video ফাইল git-এ ওঠে না।
- ২০২৬-১২-০৯: L02–L13 লেখার সময় দুটো জায়গায় এখনকার অবস্থা ধরে পড়ানো হয়েছে। এক, এখনকার Claude model-এ temperature, top-p আর top-k বদলানো যায় না বা সীমিত, তাই L11-এর lab শুধু local model-এ। দুই, "extended thinking" এখন adaptive thinking আর effort setting, L12 আর L13 সেভাবে লেখা।
- ২০২৬-১২-০৯: তিনটা বিশেষ track যোগ হয়েছে, মূল course-এর পরে (সপ্তাহ ২৯–৪০): multimodal (L70–L76, P9), কারখানা আর SME-র জন্য local AI (L77–L84, P10), physical AI আর edge (L85–L92, P11)। আগের ৭৭ ধাপের নম্বর আর সপ্তাহ বদলায়নি। উদাহরণ এখন e-commerce, কারখানা আর ছোট ব্যবসা, তিন জায়গা থেকেই আসবে। Voice agent আর ছবি-audio-video তৈরি আর বাদের তালিকায় নেই।
- ২০২৬-১২-০৯: সব পাতার রং এখন paper-এর মতো, device dark mode-এ থাকলেও। Dark mode-এর নিয়ম সরানো হয়েছে।
- ২০২৬-১২-০৯: Phone-এ install করা যায় এমন study app যোগ হয়েছে, GitHub Pages-এ চলে: তালিকা, পড়ার পাতা, "শেখা শেষ" চিহ্ন, থেমে যাওয়া জায়গা মনে রাখা, offline পড়া। Lesson-এর ফাইল বদলায়নি; app সেগুলোকে একটা frame-এ দেখায়। Build script এখন app-এর অংশও বানায়।
- ২০২৬-১২-১৩: বাকি সব ধাপ লেখার কাজ শুরু। প্রতিটা ধাপের পাতার নাম আগে থেকে `progress.mjs`-এ (`slug`) ঠিক করা হয়েছে। Agent-দের নির্দেশনা `WRITER-BRIEF.md` আর `REVIEWER-BRIEF.md`-এ, অগ্রগতি `TRACKING.md`-এ। নতুন script: `shot.mjs` (phone আর desktop মাপে পাতার ছবি আর error), `land-steps.mjs` (যাচাই করে commit আর push)।
- ২০২৬-১২-১৩: L14–L17 লেখার সময় দেখা গেল ক্ষেত্রটা step file-এর চেয়ে এগিয়ে গেছে, তাই lesson-গুলো এখনকার অবস্থা শেখায়। L14: নতুন model নিজে থেকেই ভাবে আর ভাবনার token `max_tokens`-এর ভেতরে গোনা হয়; history শুধু শেষে যোগ হয়; `stop_reason`-এর মান সাতটা; API নিজে অল্প সময়ের জন্য conversation ধরে রাখতে পারে (message threads, beta), তবু course-এ history নিজের code-এই রাখা শেখানো হয়। L16: আলাদা "extended thinking" switch নয়, adaptive thinking আর `effort`। L17: schema এখন API নিজেই মানায় (structured outputs), তাই নিজের code-এর কাজ হলো নিয়ম যাচাই আর ভুল হলে আবার চেষ্টা।
- ২০২৬-১২-১৩: L20–L23 লেখার সময়ের বদল। L20: এখনকার model-এর context window অনেক বড়, তাই "পুরো document context-এ দিয়ে দেওয়া" (caching সহ) RAG-এর আগে বিবেচনার একটা সোজা পথ হিসেবে শেখানো হয়েছে। L22: lab-এ দুটো নয়, তিনটা embedding model তুলনা হয়। L23: local Chroma-য় নিজস্ব hybrid search নেই, তাই keyword search আলাদা করে বানিয়ে মেলানো হয়।
