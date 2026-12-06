---
learningObjectives:
  - "Reconcile observed table ingestion with billable quantities and workspace cost meters."
  - "Propose source-level savings while preserving retention and detection dependencies."
prerequisites:
  - "A fabricated daily-volume ledger, workspace plans, billing meters, and compliance requirements."
  - "Optional query and cost read access; confirm table schema and plan support before queries."
demoScriptMinutes: 20
exercises:
  - title: "Attribute a diagnostic-category spike"
    durationMinutes: 25
    summary: "Map increased billable bytes to a collection source and draft an approved filter preserving security events."
  - title: "Qualify a monthly forecast"
    durationMinutes: 15
    summary: "Separate observed quantities, billing lag, discounts, and regional pricing assumptions in a savings range."
discussionQuestions:
  - "Why are record count and billed storage size not interchangeable?"
  - "Which alert or compliance dependencies could make a cheaper table plan unsuitable?"
commonPitfalls:
  - "Assuming every table exposes the same billing columns or supports the same queries."
  - "Reducing mandatory retention or quoting unverified universal prices."
slideTalkingPoints:
  - "Attribute the meter before changing collection."
  - "Telemetry savings must preserve operational and compliance outcomes."
---

## Demo sequence

1. Read plan, region, and cost-meter evidence for five minutes.
2. Correlate the daily table increase and source change for five minutes.
3. Identify required security events and retention for five minutes.
4. Present a caveated forecast and comparable-period verification for five minutes.

## Fixture or sandbox

Provide aggregates only, never real log payloads.
For live analysis, verify table schema before using billing-size fields.
Keep collection and retention edits as proposals unless a sandbox change is approved.
Assessment: require a billing-lag caveat and unchanged mandated retention.
