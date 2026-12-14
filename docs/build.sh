#!/usr/bin/env bash
# Renders the HTML sources in src/ to PDFs using headless Chrome.
# Usage: bash build.sh            (builds both)
#        bash build.sh client     (builds one)
set -e
cd "$(dirname "$0")"
CHROME="/c/Program Files/Google/Chrome/Application/chrome.exe"
ROOT="$(cd . && pwd -W 2>/dev/null || pwd)"

render() {
  local src="$1" out="$2"
  "$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
    --run-all-compositor-stages-before-draw --virtual-time-budget=20000 \
    --allow-file-access-from-files \
    --print-to-pdf="$ROOT/$out" "file:///$ROOT/src/$src" 2>/dev/null
  echo "built $out"
}

case "${1:-all}" in
  client) render client-plan.html "ToothMart-Platform-Plan.pdf" ;;
  tech)   render technical-design.html "ToothMart-Technical-Architecture.pdf" ;;
  all)
    render client-plan.html "ToothMart-Platform-Plan.pdf"
    render technical-design.html "ToothMart-Technical-Architecture.pdf" ;;
esac
