---
learningObjectives:
  - "Design an isolated service-supported restore with explicit target approval."
  - "Measure recovery through usable application validation and preserve evidence before cleanup."
prerequisites:
  - "A fabricated recovery-point and milestone fixture with owner acceptance tests."
  - "Optional approved disposable restore sandbox, budget, target permissions, and data-handling controls."
demoScriptMinutes: 25
exercises:
  - title: "Measure application recovery"
    durationMinutes: 30
    summary: "Calculate RPO and RTO from recovery-point and application-ready timestamps, not only restore job duration."
  - title: "Approve exact drill cleanup"
    durationMinutes: 15
    summary: "Separate drill-created IDs from shared dependencies and preserve evidence before proposing target deletion."
discussionQuestions:
  - "Which restored background jobs could cause production side effects?"
  - "What makes a completed restore unusable for the application?"
commonPitfalls:
  - "Restoring into production or assuming every service supports alternate-location restore."
  - "Deleting shared dependencies or evidence during broad cleanup."
slideTalkingPoints:
  - "Usable recovery is the acceptance milestone."
  - "Isolation and exact resource ownership are drill prerequisites."
---

## Demo sequence

1. Establish the failure clock and recovery goals for five minutes.
2. Validate the supported restore path and isolated target for five minutes.
3. Walk through job and application milestones for five minutes.
4. Compute the measured outcome and discuss a failed validation for five minutes.
5. Preserve the record and approve exact cleanup for five minutes.

## Fixture or sandbox

A timestamp fixture avoids a lengthy live restore and confidential data exposure.
Live drills require a disposable target and service-specific approved instructions.
Do not shorten the exercise by binding restored resources to production.
Assessment: learners must include application readiness and an exact-ID cleanup gate.
