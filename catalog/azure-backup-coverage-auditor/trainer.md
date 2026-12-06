---
learningObjectives:
  - "Reconcile workload inventory against protection and recovery-point evidence."
  - "Separate backup coverage, retention compliance, and tested restore readiness."
prerequisites:
  - "A twelve-workload fixture with protected-item, job, and recovery-point exports."
  - "Optional read-only access to an isolated vault and its supported workload inventory."
demoScriptMinutes: 20
exercises:
  - title: "Reconcile the missing workload"
    durationMinutes: 25
    summary: "Produce coverage counts including an unprotected workload, an inaccessible vault, and a stale recovery point."
  - title: "Challenge a green backup dashboard"
    durationMinutes: 15
    summary: "Compare successful job evidence with retention and absent restore-drill evidence."
discussionQuestions:
  - "Can scheduled backup frequency prove the current RPO is met?"
  - "How should inaccessible vaults affect the coverage denominator?"
commonPitfalls:
  - "Starting from protected items and omitting unprotected resources."
  - "Claiming a successful backup proves application recovery."
slideTalkingPoints:
  - "Coverage needs an independent inventory denominator."
  - "Recovery-point evidence and restore proof answer different questions."
---

## Demo sequence

1. Establish workload goals and inventory for five minutes.
2. Join protection records and identify missing/hidden items for five minutes.
3. Compare latest point age and retention with requirements for five minutes.
4. Present coverage counts and separately label restore readiness for five minutes.

## Fixture or sandbox

Use redacted metadata only; no backup payloads are needed.
In a sandbox, inspect existing jobs without creating or deleting recovery points.
Provide a prior-drill fixture to discuss evidence expiry.
Assessment: counts must sum to twelve and the hidden vault must remain unknown.
