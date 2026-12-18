#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
