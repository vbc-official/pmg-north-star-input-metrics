# Defining North Star Metrics and Actionable Team Input Levers (Xác định chỉ số North Star và các đòn bẩy đầu vào cho từng đội ngũ)

> **Category / Danh mục:** Product Management & Agile | **Repository:** `vbc-official/pmg-north-star-input-metrics` | **License:** MIT

- **EN:** Constructs a coherent North Star Metric (NSM) framework and metric tree that connects long-term customer value delivery to actionable, team-controllable input levers and protective guardrails.
- **VI:** **Xác định chỉ số North Star và các đòn bẩy đầu vào cho từng đội ngũ** - Xây dựng khung chỉ số North Star (NSM) và cây thước đo kết nối giá trị dài hạn mang lại cho khách hàng với các chỉ số đầu vào đội ngũ kiểm soát được cùng các chỉ số rào chắn bảo vệ.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Defining North Star Metrics and Actionable Team Input Levers** (**Xác định chỉ số North Star và các đòn bẩy đầu vào cho từng đội ngũ**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Teams are optimizing conflicting local metrics or vanity numbers (e.g., raw signups, pageviews) that do not drive retention.
- Defining a company-wide or product-area North Star Metric and quarterly squad KPIs.
- Building a driver tree to diagnose why revenue or retention moved and which lever to pull.
- Preventing Goodhart's Law gaming by pairing growth metrics with quality guardrails.

**Sample Prompts (EN / VI):**
- *"Use `pmg-north-star-input-metrics` to execute Defining North Star Metrics and Actionable Team Input Levers for my current project."*
- *"Áp dụng skill `pmg-north-star-input-metrics` (Xác định chỉ số North Star và các đòn bẩy đầu vào cho từng đội ngũ) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Defining North Star Metrics and Actionable Team Input Levers."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- A true North Star Metric measures customer value delivered, which in turn drives sustainable revenue - never raw revenue alone.
- Break the lagging North Star into 3 to 5 leading Input Metrics that individual product squads can actually move.
- Every primary metric needs a Counter-Metric (guardrail) so teams cannot game volume by destroying quality.
- Keep formulas crisp, unambiguous, and computed consistently from a single source of truth.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Product Value Proposition & Business Model** | How customers get recurring value and how the company monetizes (SaaS, usage, marketplace, ad-supported). |
| **Current KPIs & Telemetry** | Existing dashboards, retention cohorts, and core action events currently tracked. |
| **Squad Structure** | Product teams (e.g., Acquisition, Activation, Core Workflow, Monetization) that need aligned input goals. |
| **Strategic Horizon** | 12-month product priorities and key growth bottlenecks. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Product Value Proposition & Business Model": "<How customers get recurring value and how the co>",
  "Current KPIs & Telemetry": "<Existing dashboards, retention cohorts, and core>",
  "Squad Structure": "<Product teams (e.g., Acquisition, Activation, Co>",
  "Strategic Horizon": "<12-month product priorities and key growth bottl>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Select and Validate the North Star Metric
  - Test candidate NSMs against 3 criteria: reflects customer value, is a leading indicator of revenue/retention, and is measurable weekly/monthly.
  - Pick the right archetype: Engagement-based (e.g., Weekly Active Teams completing X), Consumption-based (e.g., API calls/minutes), or Transaction-based (e.g., Completed Orders).

### Step 2: Build the Metric Driver Tree
  - Decompose the NSM mathematically into Breadth (active accounts), Depth (actions per account), Frequency (sessions/week), and Efficiency (success rate).
  - Trace each branch down to 1 to 2 actionable Input Metrics owned by specific squads.

### Step 3: Assign Guardrail Counter-Metrics
  - Pair every speed/volume input metric with a quality/trust guardrail (e.g., Pair 'Signup Conversion' with 'Day-14 Retention'; pair 'AI Auto-Actions' with 'Undo/Error Rate').
  - Define red-line thresholds where an experiment must stop even if the primary metric wins.

### Step 4: Document Exact Metric Definitions
  - Write a Metric Dictionary specifying exact numerator, denominator, inclusion/exclusion filters (bot traffic, internal accounts), and time window.
  - Validate that SQL/analytics queries exist and reconcile across dashboards.

### Step 5: Embed into Weekly/Monthly Operating Cadence
  - Review the NSM tree in monthly business reviews to spot which input lever stalled.
  - Re-evaluate the NSM annually to ensure it still fits the product's current stage.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- NSM Decomposition Pattern: `NSM = Active Value-Receiving Entities * Frequency * Depth`.
- Anti-Vanity Rule: Reject cumulative totals ('Total Signups Ever') and shallow activity ('Total Logins') as North Stars; use rolling active value events.
- 1-to-1 Guardrail Rule: Zero team OKRs or A/B tests may launch without at least one explicit counter-metric.
- Controllability Rule: A squad's primary input metric must respond within 2 to 6 weeks of shipping product changes.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Choosing 'ARR' or 'MRR' as the North Star, which is a lagging financial output that gives teams zero guidance on what to build.
- [!] Having 12 'North Star' metrics, which means having no North Star at all.
- [!] Optimizing top-of-funnel clicks or notifications without a retention/unsubscribe guardrail.
- [!] Using ambiguous definitions ('Active User' defined 3 different ways by Growth, Finance, and Sales).

### Verification Checklist
- [ ] North Star Metric definition and rationale tying customer value to long-term revenue.
- [ ] Visual/structured Metric Driver Tree mapping NSM -> Breadth/Depth/Frequency -> Squad Input Levers.
- [ ] Guardrail Counter-Metric pairing table for each squad.
- [ ] Metric Dictionary with exact formulas, filters, and data-source owners.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/pmg-north-star-input-metrics.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\pmg-north-star-input-metrics` (Windows) or `~/.gemini/config/plugins/pmg-north-star-input-metrics` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/pmg-north-star-input-metrics/` into `.agents/skills/pmg-north-star-input-metrics` or `.claude/skills/pmg-north-star-input-metrics`.

### Repository Layout / Cấu trúc tệp
```text
pmg-north-star-input-metrics/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/pmg-north-star-input-metrics/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
