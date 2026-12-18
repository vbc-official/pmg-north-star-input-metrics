import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
