#!/usr/bin/env python3
"""Python runner and input validator for pmg-north-star-input-metrics."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "272",
  "slug": "pmg-north-star-input-metrics",
  "title": "Defining North Star Metrics and Actionable Team Input Levers",
  "description": "Constructs a coherent North Star Metric (NSM) framework and metric tree that connects long-term customer value delivery to actionable, team-controllable input levers and protective guardrails.",
  "category": "Product Management & Agile",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Product Value Proposition & Business Model",
      "detail": "How customers get recurring value and how the company monetizes (SaaS, usage, marketplace, ad-supported)."
    },
    {
      "field": "Current KPIs & Telemetry",
      "detail": "Existing dashboards, retention cohorts, and core action events currently tracked."
    },
    {
      "field": "Squad Structure",
      "detail": "Product teams (e.g., Acquisition, Activation, Core Workflow, Monetization) that need aligned input goals."
    },
    {
      "field": "Strategic Horizon",
      "detail": "12-month product priorities and key growth bottlenecks."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Select and Validate the North Star Metric",
      "actions": [
        "Test candidate NSMs against 3 criteria: reflects customer value, is a leading indicator of revenue/retention, and is measurable weekly/monthly.",
        "Pick the right archetype: Engagement-based (e.g., Weekly Active Teams completing X), Consumption-based (e.g., API calls/minutes), or Transaction-based (e.g., Completed Orders)."
      ]
    },
    {
      "stepTitle": "Build the Metric Driver Tree",
      "actions": [
        "Decompose the NSM mathematically into Breadth (active accounts), Depth (actions per account), Frequency (sessions/week), and Efficiency (success rate).",
        "Trace each branch down to 1 to 2 actionable Input Metrics owned by specific squads."
      ]
    },
    {
      "stepTitle": "Assign Guardrail Counter-Metrics",
      "actions": [
        "Pair every speed/volume input metric with a quality/trust guardrail (e.g., Pair 'Signup Conversion' with 'Day-14 Retention'; pair 'AI Auto-Actions' with 'Undo/Error Rate').",
        "Define red-line thresholds where an experiment must stop even if the primary metric wins."
      ]
    },
    {
      "stepTitle": "Document Exact Metric Definitions",
      "actions": [
        "Write a Metric Dictionary specifying exact numerator, denominator, inclusion/exclusion filters (bot traffic, internal accounts), and time window.",
        "Validate that SQL/analytics queries exist and reconcile across dashboards."
      ]
    },
    {
      "stepTitle": "Embed into Weekly/Monthly Operating Cadence",
      "actions": [
        "Review the NSM tree in monthly business reviews to spot which input lever stalled.",
        "Re-evaluate the NSM annually to ensure it still fits the product's current stage."
      ]
    }
  ],
  "rules": [
    "NSM Decomposition Pattern: `NSM = Active Value-Receiving Entities * Frequency * Depth`.",
    "Anti-Vanity Rule: Reject cumulative totals ('Total Signups Ever') and shallow activity ('Total Logins') as North Stars; use rolling active value events.",
    "1-to-1 Guardrail Rule: Zero team OKRs or A/B tests may launch without at least one explicit counter-metric.",
    "Controllability Rule: A squad's primary input metric must respond within 2 to 6 weeks of shipping product changes."
  ],
  "pitfalls": [
    "Choosing 'ARR' or 'MRR' as the North Star, which is a lagging financial output that gives teams zero guidance on what to build.",
    "Having 12 'North Star' metrics, which means having no North Star at all.",
    "Optimizing top-of-funnel clicks or notifications without a retention/unsubscribe guardrail.",
    "Using ambiguous definitions ('Active User' defined 3 different ways by Growth, Finance, and Sales)."
  ],
  "checklist": [
    "North Star Metric definition and rationale tying customer value to long-term revenue.",
    "Visual/structured Metric Driver Tree mapping NSM -> Breadth/Depth/Frequency -> Squad Input Levers.",
    "Guardrail Counter-Metric pairing table for each squad.",
    "Metric Dictionary with exact formulas, filters, and data-source owners."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
