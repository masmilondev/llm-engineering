#!/usr/bin/env bash
# Downloads the voice models for the listening test onto the Linux side of the GPU PC.
#
# Run inside Ubuntu (WSL):
#   bash /mnt/d/developments/llm-engineering/audio-lessons/test/download-models.sh
# Only some models:   add any of: banglabox svara fish     (default: all three)
# No question asked:  add --yes
# Only show the plan: add --dry-run
#
# It only downloads, from huggingface.co, into ~/voice-test/models. It needs no sudo, installs
# nothing system-wide (one small Python environment inside ~/voice-test) and does not touch
# ~/.motion-harness. Safe to run again: finished files are kept and a broken download continues.

set -euo pipefail

TARGET="${VOICE_TEST_HOME:-$HOME/voice-test}"
MODELS_DIR="$TARGET/models"
VENV="$TARGET/.download-venv"
SPARE_GB=15 # room for the Python packages that the models need afterwards

# Sets REPO, SIZE_GB and NOTE for one model name. Sizes were read from huggingface.co on 2026-12-20.
model_info() {
  case "$1" in
    banglabox) REPO="EMTIAZZ/banglabox-bangladeshi-bangla-tts"; SIZE_GB=4;  NOTE="MIT licence; Bangladeshi accent" ;;
    svara)     REPO="kenpath/svara-tts-v1";                     SIZE_GB=14; NOTE="Apache-2.0 licence; emotion tags" ;;
    snac)      REPO="hubertsiuzdak/snac_24khz";                 SIZE_GB=1;  NOTE="MIT licence; the audio codec svara needs" ;;
    fish)      REPO="fishaudio/s2-pro";                         SIZE_GB=11; NOTE="research and non-commercial use only; laugh tags" ;;
    *) return 1 ;;
  esac
}

fail() {
  echo "ERROR: $*" >&2
  exit 1
}

ASSUME_YES=0
DRY_RUN=0
WANTED=()
for arg in "$@"; do
  case "$arg" in
    --yes) ASSUME_YES=1 ;;
    --dry-run) DRY_RUN=1 ;;
    banglabox | svara | fish) WANTED+=("$arg") ;;
    *) fail "unknown argument '$arg'. Use any of: banglabox svara fish --yes --dry-run" ;;
  esac
done
if [ "${#WANTED[@]}" -eq 0 ]; then WANTED=(banglabox svara fish); fi

# svara cannot make sound without its codec.
MODELS=()
for name in "${WANTED[@]}"; do
  MODELS+=("$name")
  if [ "$name" = "svara" ]; then MODELS+=(snac); fi
done

[ "$(uname -s)" = "Linux" ] || fail "run this inside Ubuntu (WSL), not in PowerShell or on the Mac."
case "$TARGET" in
  /mnt/*) fail "$TARGET is on a Windows drive, where models load very slowly. Use a folder under $HOME." ;;
esac
command -v python3 >/dev/null 2>&1 || fail "python3 was not found."

TOTAL_GB=0
echo "These models will be downloaded from huggingface.co into $MODELS_DIR:"
for name in "${MODELS[@]}"; do
  model_info "$name"
  TOTAL_GB=$((TOTAL_GB + SIZE_GB))
  printf '  %-10s about %2s GB  %s  (%s)\n' "$name" "$SIZE_GB" "$REPO" "$NOTE"
done
FREE_GB=$(df -BG --output=avail "$HOME" | tail -1 | tr -dc '0-9')
echo "Total: about $TOTAL_GB GB. Free on this disk: $FREE_GB GB."
if [ "$FREE_GB" -lt $((TOTAL_GB + SPARE_GB)) ]; then
  fail "not enough free space: $((TOTAL_GB + SPARE_GB)) GB is needed (downloads plus room for packages)."
fi

if [ "$DRY_RUN" -eq 1 ]; then
  echo "Dry run: nothing was downloaded."
  exit 0
fi

if [ "$ASSUME_YES" -ne 1 ]; then
  read -r -p "Start the download? [y/N] " answer
  case "$answer" in
    y | Y | yes | YES) ;;
    *) echo "Nothing was downloaded."; exit 0 ;;
  esac
fi

mkdir -p "$MODELS_DIR"
if [ ! -x "$VENV/bin/python" ]; then
  echo "Preparing a small Python environment for downloading..."
  python3 -m venv "$VENV" || fail "could not create a Python environment (is python3-venv installed?)."
fi
"$VENV/bin/pip" install --quiet --upgrade "huggingface_hub>=0.25" || fail "could not install huggingface_hub."

for name in "${MODELS[@]}"; do
  model_info "$name"
  echo
  echo "== $name: $REPO"
  # The repository name and the folder are passed as arguments, never pasted into the code.
  "$VENV/bin/python" - "$REPO" "$MODELS_DIR/$name" <<'PY' || fail "the download of $name stopped. Run the same command again to continue it."
import sys

from huggingface_hub import snapshot_download

repo_id, local_dir = sys.argv[1], sys.argv[2]
snapshot_download(repo_id=repo_id, local_dir=local_dir)
PY
  echo "   done: $(du -sh "$MODELS_DIR/$name" | cut -f1) in $MODELS_DIR/$name"
done

{
  echo "# Voice models downloaded for the listening test. Written by download-models.sh."
  for name in "${MODELS[@]}"; do
    model_info "$name"
    printf '%s\t%s\t%s\t%s\n' "$name" "$REPO" "$MODELS_DIR/$name" "$(du -sh "$MODELS_DIR/$name" | cut -f1)"
  done
} >"$TARGET/downloaded.tsv"

echo
echo "All done. The list is in $TARGET/downloaded.tsv"
echo "Next: open Claude Code in the course folder and say:"
echo "  audio-lessons/test/BRIEF.md পড়ে সেই অনুযায়ী কাজ করো"
