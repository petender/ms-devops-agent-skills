---
learningObjectives:
  - "Separate alert firings, resolutions, and notifications using incident correlation."
  - "Design measurable noise tuning with detection guardrails and reversible approval."
prerequisites:
  - "A redacted rule-history fixture, notification counts, telemetry windows, and confirmed incidents."
  - "Optional Azure Monitor read access; tuning requires a separate sandbox owner approval."
demoScriptMinutes: 20
exercises:
  - title: "Find duplicated notification routes"
    durationMinutes: 25
    summary: "Reconcile 120 notifications with 20 firings and draft a routing correction without disabling the critical rule."
  - title: "Evaluate detection guardrails"
    durationMinutes: 15
    summary: "Compare matched windows and reject a threshold change that misses a known incident."
discussionQuestions:
  - "How can missing resolution history distort a noise analysis?"
  - "What evidence is needed before labelling an alert nonactionable?"
commonPitfalls:
  - "Optimizing notification counts while losing incident detection."
  - "Assuming historical replay or dynamic thresholds exist for every rule type."
slideTalkingPoints:
  - "Notifications and incidents are different measurement units."
  - "Noise reduction must preserve detection quality."
---

## Demo sequence

1. Distinguish the three event counts for five minutes.
2. Correlate two confirmed incidents and unresolved cases for five minutes.
3. Identify duplicate routing and define guardrails for five minutes.
4. Compare a hypothetical post-change window and recovery trigger for five minutes.

## Fixture or sandbox

Use sanitized action-group identifiers without contact or webhook data.
A sandbox can inspect configuration and simulate proposal acceptance without sending pages.
Any real alert test needs on-call approval and a clearly labelled test window.
Assessment: require detection-delay evidence and an explicit missed-incident stop condition.
