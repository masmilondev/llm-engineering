# Lab conventions

Rules for every lab in this course. Lesson writers follow them when writing a lab brief; the reader's Claude Code follows them when building a lab. Read together with `ROADMAP.md`.

## The machine

- One PC for everything: Windows 11 with WSL2 installed, Ryzen 9 9900X, RTX 5070 Ti (16 GB VRAM), 64 GB RAM. The reader confirmed this on 2026-12-09.
- The default shell is PowerShell on Windows. Use WSL2 (Ubuntu) only for a tool that needs Linux, and say so in the lab.
- GPU work must fit 16 GB VRAM. RTX 50-series cards need a PyTorch build for CUDA 12.8 or newer (the `cu128` wheel index or a later one), so every GPU lab starts by checking that `torch.cuda.is_available()` is true and printing the device name.
- The course was planned on a Mac, so the repo reaches the PC by cloning it from GitHub (`origin`). L02 does this.

## Python

- One environment for the whole repo, managed with `uv`: `pyproject.toml` and `uv.lock` at the repo root, commands run with `uv run`. L02 creates it. Later labs add packages with `uv add`.
- Secrets live in `.env` at the repo root, which is git-ignored. `ANTHROPIC_API_KEY` is the only one the first phases need. `.env.example` lists the names without values and is committed.
- Lab code is Python unless the reader asks otherwise. Anything with a UI uses Streamlit.

## Where lab code lives

| Step | Folder | Main artefact |
|---|---|---|
| L01 | `lab/L01-ai-map/` | `index.html` |
| L02 | `lab/L02-first-call/` | `first_call.py` |
| L03 | `lab/L02-first-call/` | the same script, changed once and read as a diff |
| L04 | `lab/L04-two-briefs/` | `vague/` and `clear/`: one small feature built two ways |
| L05 | `content/` | `profile.md`, `log.md` (what, when, where) and `posts/` |
| L06–L13 | `lab/playground/` | one Streamlit app, one tab per step |

Later steps use `lab/<ID>-<slug>/`.

## The playground (L06–L13)

- `lab/playground/app.py` is the entry point: `uv run streamlit run lab/playground/app.py`.
- Each step adds one module under `lab/playground/tabs/` with a `render()` function, and one line in `app.py` that registers the tab. Shared model loading sits in `lab/playground/models.py`, cached so a model loads once.
- Tabs, in order: next token (L06), tokens (L07), embeddings (L08), attention (L09), context (L10), sampling (L11), traps (L12), model comparison (L13).
- L06 creates the app. A lab that adds a tab also has the reader check that the earlier tabs still work.
- Data a tab needs sits in `lab/playground/data/`. Notes and tables the reader writes sit in `lab/playground/notes/`, one file per step (`<ID>-<topic>.md`).
- Tab labels are in English; the first is "Next token". Each lesson's brief names its own tab.
- Charts with Bangla labels are drawn in the browser with Streamlit's own charts, not rendered to image files, so Bangla text does not break.

## Models

- Hosted model: Claude through the `anthropic` Python SDK. Lessons do not hard-code a model ID in prose. The brief tells Claude Code to use a current small, cheap Claude model and to print which one it used. Prices change, so a lesson that shows a price says where to look up today's price.
- Local model for looking inside (next-token probabilities, attention): a small open model loaded with Hugging Face `transformers` on the GPU. Default `Qwen/Qwen2.5-1.5B-Instruct` (open licence, no access request). Any ungated model under about 3B parameters works.
- Local embeddings: `sentence-transformers` with a multilingual model that handles Bangla. Default `BAAI/bge-m3`.
- Token pieces can only be shown with an open tokenizer, such as the local model's. Claude's own token counts come from the API's token-counting endpoint.
- Current Claude models reject or restrict `temperature`, `top_p` and `top_k`, so experiments that change sampling run on the local model (checked against the claude-api skill on 2026-12-09).
- Hosted model IDs are set once in `lab/playground/models.py` and reused by every tab. Prices are typed in by the reader from the pricing page; Claude Code does not write them from memory.
- The local model ships sampling defaults in its generation config (temperature, top-p, top-k, repetition penalty). A lab that studies sampling sets every value itself and shows the defaults it replaced.
- Attention weights come back only when the model is loaded with eager attention; the default fast path returns none.

## Every lab brief

- States the goal, the files to create, and what "done" looks like.
- Asks Claude Code to print or plot something the reader can look at, and to say how to run it.
- Tells Claude Code what it must not invent: the reader's data, prices, results.
- Ends with checks the reader does themself, not checks that Claude reports.

## Hardware for the special tracks (weeks 29 to 40)

- The multimodal track (L70–L76) needs only the PC's GPU and a phone for photos, recordings and video.
- The physical AI track (L85–L92) needs parts the reader buys: an ESP32 development board, a few sensors (temperature, vibration, current, distance), a small relay or lamp, and a Raspberry Pi with a camera. Every hardware lab lists its parts with an approximate local price, which the reader checks before buying.
- Low voltage only. No lab has the reader work on mains wiring; anything on mains power is a job for a qualified electrician, and the lesson says so.
- Claude Code writes the firmware; the reader flashes it and checks the readings against something they can observe.

## Folders for later steps (L14 onward)

- Default: a step's lab lives in `lab/<ID>-<short-name>/`. The lesson's brief names the folder and its main file.
- Projects live in `projects/`: `P1-extractor/`, `P2-doc-chat/`, `P3-support-agent/`, `P5-proposal/`, `P6-finetune-serve/`, `P7-capstone/`, `P9-voice-photo-log/`, `P10-local-pilot/`, `P11-machine-monitor/`. P4 adds an `evals/` folder inside the P2 and P3 projects. P8 lives in `business/`. A project guide lists the earlier lab files it reuses. Each project keeps its plan in its own `docs/` folder, `projects/<name>/docs/PLAN.md`, so the project can later move to a repository of its own.
- Workspaces that several steps extend, so their lessons must agree on names:

| Workspace | Steps | What it holds |
|---|---|---|
| `lab/rag/` | L20–L26, reused by P2 | see "The RAG workspace" below |
| `lab/L29-agent-loop/` | L29, reused by L30, L32, L33, L35 | `agent.py`, the reader's own small agent loop, and `tools.py` |
| `lab/finetune/` | L57–L59, reused by L60, L63, P6 | `data/` (train, validation, test), `train.py`, `adapters/`, `eval.py` |
| `lab/local-box/` | L81–L82, reused by P10 | the office AI server: serving config, the chat UI, the local RAG and its user roles |
| `lab/station/` | L86, L88–L90, L92, reused by P11 | `firmware/` for the ESP32, `collector.py` on the PC, `data/` with the readings |
| `business/` | L66–L69, P8 | `positioning.md`, `case-studies/`, `outreach.md`, `pricing.md`, `proposal.md` |
| `content/` | the "দেখানো" section of every step | `log.md` and `posts/`, started in L05 |

- A lab that needs a database uses SQLite in a file, unless the step is about something else.
- A lab that costs money says roughly how much before the reader runs it.

## Lab files of the written steps (L14 onward)

Later steps and projects reuse these, so their briefs name them exactly. Each lab reads the small hosted model ID from `lab/playground/models.py` (L06 creates the file, L07 puts the ID in it). A lab outside the playground reads the ID from that file without importing the heavy local-model libraries; if the file or the ID is missing, Claude Code asks the reader and never guesses an ID.

| Step | Folder | Files |
|---|---|---|
| L14 | `lab/L14-chat/` | `chat.py` (terminal chat that keeps its own history and streams), `system.txt`, `last_session.md`, `notes.md` |
| L15 | `lab/L15-prompt-steps/` | `prompts/v0.md` to `v5.md`, `inputs.json`, `criteria.json`, `run.py`, `view.py`, `results.json`, `scores.json`, `notes.md` |
| L16 | `lab/L16-chains/` | `chain.py` (one prompt against a three-step chain), `effort_test.py`, `view.py` |
| L17 | `lab/L17-structured/` | `data/texts.jsonl`, `schema_v1.py`, `schema_v2.py`, `extract.py`, `run.py`, `test_rules.py`, `view.py`, `notes.md` |
| L18 | `lab/L18-production/` | `rules.md`, `inputs.jsonl`, `client.py`, `measure.py`, `fake_api.py`, `retry_demo.py`, `view.py`, `runs/`, `report.md` |
| L19 | `lab/L19-image-pdf/` | `inputs/` (the reader's own files, git-ignored), `file_blocks.py` (a path becomes an image or document block), `ask_file.py`, `results.md` |
| P1 | `projects/P1-extractor/` | `SPEC.md`, `docs/PLAN.md`, `data/files/` (the reader's own inputs, git-ignored), `schemas/`, `classify.py`, `extract.py`, `client.py`, `file_blocks.py`, `check.py`, `cost.py`, `prices.json`, `records.jsonl`, `review.jsonl`, `runs/`, `report.md`, `case-study.md` |
| L27 | `lab/L27-text-to-sql/` | `build_db.py`, `data/company.db`, `data/csv/`, `data/handover.md`, `guard.py` (`open_readonly`, `check_sql`, `run_limited`), `test_guard.py`, `prompts/sql.md`, `prompts/answer.md`, `ask.py` (importable `ask(question, schema)`), `run.py`, `runs/` (git-ignored), `notes.md`; the full list is in `notes/L27.md` |
| L28 | `lab/L28-tools/` | `make_data.py`, `data.db`, `tools.py` (with `run_tool`), `defs_clear.json`, `defs_vague.json`, `questions.json`, `ask.py`, `compare.py`, `results.md`, `notes.md` |

## The RAG workspace (`lab/rag/`), step by step

Each lab adds to what the earlier ones left. A brief names these exactly and never recreates an earlier file.

- **Conventions:** `source` is the original file name with its extension. A chunk's `id` is `source#position`. Notes the reader writes go in `notes/`: `L20-with-without.md`, `L21-chunking.md`, `L22-compare.md`, `L22-models.md`, `L23-compare.md`, `L23-search.md`, `L25-report.md`, `L25-measure.md`.
- **L20:** `data/` holds five short `.md` or `.txt` files. `minimal.py` reads those, each file as one chunk.
- **L21:** `data/raw/` holds the original files. `chunking.py` (commands `parse`, `chunk`) writes `parsed/<name>.md`, `parsed/report.md` and `chunks/chunks.jsonl` (id, text, source, page, section, position, tokens, strategy, size, overlap). `chunk_view.py` is the viewer. `chunk_questions.jsonl` has `question`, `answer_text`, `source`.
- **L22:** `index.py` (commands `sources`, `build`, `ask`, `compare`) exposes `search(question, k, where, model)` and `DEFAULT_MODEL`. `store/` holds one Chroma collection per embedding model. `doc_meta.json` maps a source to `doc_type` and `year`. `index_questions.jsonl` has the fields of `chunk_questions.jsonl` plus `kind`.
- **L23:** `search.py` (commands `tokens`, `ask`, `compare`) exposes `retrieve(question, k, candidates, where, rerank)`. It may add `all_records(model)` to `index.py`. `search_view.py` is the viewer. Six more lines go into `index_questions.jsonl`, with the kinds `exact` and `mixed`.
- **L24:** `answer.py` has an importable `answer()`. Also `prompts/`, `followup_questions.jsonl`, `answer_questions.jsonl`, `test_answer_checks.py`, and `runs/answers.jsonl` (one line per question: the question, the queries sent to search, the chunks with their text, the answer, `found`, the citation checks).
- **L25:** `evalset.draft.jsonl` becomes `evalset.jsonl`. `measure.py` imports `search.retrieve` and `answer.answer` and writes `runs/eval-<name>.jsonl`. Grader prompts are `prompts/grade_faithful.md` and `prompts/grade_relevant.md`.
- **L26:** `sync.py` (commands `plan`, `run --force`, `status`, `find`), `access.py`, `users.json`, `sync_state.db`, `archive/`, the `audience` field in `doc_meta.json`, and `answer(..., where=None)`. It makes three small changes to `index.py`, `chunking.py` and `answer.py`. Notes: `notes/L26-sync-log.md`.
- **Kept out of git:** `data/raw/`, `parsed/`, `chunks/`, `store/`, `runs/`, `archive/`, `sync_state.db`.
