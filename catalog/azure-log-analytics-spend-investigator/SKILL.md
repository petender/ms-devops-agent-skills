---
name: azure-log-analytics-spend-investigator
description: "Use this skill when the user asks to explain Azure Log Analytics charges or reduce ingestion and retention spend without losing required telemetry."
---

# Azure Log Analytics Spend Investigator

## When and scope

- Investigate named workspaces and billing periods, not general Azure resource rightsizing.
- Replace manual reconciliation of table volume, collection sources, retention, and cost meters.
- Observed data size, billable ingestion, and invoiced spend are related but different quantities.
- Preserve legal retention, incident detection, audit evidence, and application troubleshooting needs.

## Inputs and access

- Obtain workspace IDs, billing period/timezone, currency, region, and contract context.
- Request workspace/table configuration, DCR/diagnostic settings, query, and cost read access.
- Identify table plans, commitment tiers, retention settings, and dependent alerts/detections.
- Ask compliance and observability owners for minimum retention and required fields/sources.
- Query permissions may differ by table; record inaccessible tables rather than assuming zero ingestion.
- Read only first; aggregate metadata and sizes without displaying sensitive log records.

## Evidence workflow

1. Read actual cost exports or invoices and identify ingestion, retention, search, and other meters.
2. Snapshot pricing tier, table plan, included allowances, region, and effective pricing dates.
3. Collect daily table volume using supported workspace usage/cost evidence.
4. Use `_BilledSize` and `_IsBillable` only after confirming they exist and mean what is required.
5. Do not run a universal cross-table query against unsupported schemas or restricted table plans.
6. For a confirmed supported table, aggregate billable size by day without returning event payloads.
7. Join table changes with DCR streams, diagnostic categories, agents, and application emitters.
8. Investigate duplicate collection, newly enabled categories, verbose sources, and traffic changes.
9. Compare daily quantities with billed meters, allowing for billing delay, allowances, and discounts.
10. Separate retained volume and retention charges from ingestion; table-plan prices differ.
11. Inspect supported transformations and sampling only after mapping required fields and detections.
12. Assess plan changes against query, alert, feature, and retention limitations before proposing them.
13. Forecast from representative observed days with seasonality and uncertainty, not one spike.
14. Present observed cost, attributed quantities, and forecast assumptions as separate measures.

## Approval and verification

- Consult [Azure Monitor Logs cost guidance](https://learn.microsoft.com/azure/azure-monitor/logs/cost-logs).
- Verify current region/contract pricing and table-plan support; do not quote fixed universal rates.
- Approval names exact sources/tables, old/new settings, retention constraints, and detection checks.
- Never silently lower mandatory retention, delete audit evidence, or cap ingestion to hide spend.
- Apply approved collection changes through the source's authoritative configuration.
- Verify required alerts/queries still work and compliance owners accept retained coverage.
- Measure post-change billable quantities and actual meter charges over comparable complete periods.
- Report denied queries, incomplete cost allocation, late billing, and unsupported transformations.
- Do not claim savings solely from fewer records if billable bytes or other meter costs increased.

## Output contract

Return a daily table/source ledger with plan, region, observed volume, billable evidence,
retention, cost meter, dependent detections, attribution confidence, and evidence time.
Add proposals, required approvals, preservation checks, forecasts, and measured after-results.
State pricing assumptions, currency, billing gaps, and the observed-versus-estimated distinction.

## Worked example — hypothetical fixture

- Input: daily billed ingestion rises from 20 to 45 GB after a diagnostic category is added.
- A supported table's size aggregates attribute 22 GB/day to that source; billing has a two-day lag.
- Compliance requires 90-day retention and a security alert depends on specific events.
- Output: propose an approved source filter preserving those events; do not shorten retention.
- Forecast a range using observed rates and the actual regional plan, then verify complete billed days.
- A missing table read remains an unattributed quantity, not a zero-cost finding.
