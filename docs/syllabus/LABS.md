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
