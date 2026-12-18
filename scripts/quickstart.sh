#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="272"
SKILL_SLUG="pmg-north-star-input-metrics"
REPO_URL="https://github.com/vbc-official/pmg-north-star-input-metrics.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Product Value Proposition & Business Model" "How customers get recurring value and how the company monetizes (SaaS, usage, marketplace, ad-supported)."
  printf '  - %s: %s\n' "Current KPIs & Telemetry" "Existing dashboards, retention cohorts, and core action events currently tracked."
  printf '  - %s: %s\n' "Squad Structure" "Product teams (e.g., Acquisition, Activation, Core Workflow, Monetization) that need aligned input goals."
  printf '  - %s: %s\n' "Strategic Horizon" "12-month product priorities and key growth bottlenecks."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] North Star Metric definition and rationale tying customer value to long-term revenue."
  printf '%s\n' "2. [ ] Visual/structured Metric Driver Tree mapping NSM -> Breadth/Depth/Frequency -> Squad Input Levers."
  printf '%s\n' "3. [ ] Guardrail Counter-Metric pairing table for each squad."
  printf '%s\n' "4. [ ] Metric Dictionary with exact formulas, filters, and data-source owners."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
